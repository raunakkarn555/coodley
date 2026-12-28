// Course certificates with a unique ID that anyone can verify.
//   GET  ?id=CD-XXXX-XXXX-XXXX → public: the certificate record (no uid, no email)
//   GET  ?course=<slug>        → signed in: your certificate for that course, or null
//   POST { course, name, done, total } → signed in + Orbit access: issues it once (same ID afterwards)
// The completion itself comes from the learner's own tracker ticks (self-reported).
import { randomBytes } from 'node:crypto';
import { adminDb } from './_lib/firebaseAdmin.js';
import { requireUser, AuthError } from './_lib/auth.js';
import { parseBody, z, ValidationError } from './_lib/validate.js';
import { rateLimit, RateLimitError } from './_lib/rateLimit.js';
import { handlePreflight } from './_lib/cors.js';
import { hasCloudAccess } from './_lib/subscription.js';
import { badRequest, forbidden, json, methodNotAllowed, ok, tooManyRequests, unauthorized, unprocessable } from './_lib/response.js';
import { guard } from './_lib/guard.js';
import { COURSES } from '../../src/config/courses.js';
import { CERT_ID, ID_ALPHABET } from '../../src/lib/certificateId.js';

const schema = z.object({
  course: z.string().min(1).max(60),
  name: z.string().trim().min(2).max(40),
  done: z.number().int().min(1).max(20000),
  total: z.number().int().min(1).max(20000),
});

export function newCertificateId() {
  const chars = [...randomBytes(12)].map((b) => ID_ALPHABET[b % ID_ALPHABET.length]).join('');
  return `CD-${chars.slice(0, 4)}-${chars.slice(4, 8)}-${chars.slice(8)}`;
}

const publicView = (id, d) => ({ id, name: d.name, course: d.course, courseTitle: d.courseTitle, done: d.done, total: d.total, issuedAt: d.issuedAt });

async function handlerImpl(event) {
  const preflight = handlePreflight(event);
  if (preflight) return preflight;
  if (!['GET', 'POST'].includes(event.httpMethod)) return methodNotAllowed(event, ['GET', 'POST', 'OPTIONS']);
  try {
    await rateLimit(event, 'certificate', { limit: 30, windowSeconds: 60 });
  } catch (err) {
    if (err instanceof RateLimitError) return tooManyRequests(event, undefined, err.retryAfterSeconds);
    throw err;
  }

  const id = event.queryStringParameters?.id;
  if (event.httpMethod === 'GET' && id !== undefined) {
    const code = String(id).trim().toUpperCase();
    if (!CERT_ID.test(code)) return ok({ certificate: null }, event);
    const snap = await adminDb.collection('certificates').doc(code).get();
    if (!snap.exists) return ok({ certificate: null }, event);
    // A certificate never changes once issued, so Netlify's CDN can answer repeat
    // visits (shared links, QR scans) for an hour without running this Function.
    return json(200, { ok: true, data: { certificate: publicView(code, snap.data()) } }, event, {
      'Cache-Control': 'public, max-age=0, must-revalidate',
      'Netlify-CDN-Cache-Control': 'public, durable, s-maxage=3600',
      'Netlify-Vary': 'query=id',
    });
  }

  let user;
  try {
    user = await requireUser(event);
  } catch (err) {
    if (err instanceof AuthError) return unauthorized(event, err.message);
    throw err;
  }

  let body = null;
  if (event.httpMethod === 'POST') {
    try {
      body = parseBody(event, schema);
    } catch (err) {
      if (err instanceof ValidationError) return unprocessable(event, 'Enter a name of 2 to 40 characters.', err.issues);
      throw err;
    }
  }
  const slug = body ? body.course : event.queryStringParameters?.course;
  const course = COURSES.find((c) => c.slug === slug);
  if (!course) return badRequest('Unknown course.', event);

  const ownerRef = adminDb.collection('certificateOwners').doc(`${user.uid}_${course.slug}`);
  if (!body) {
    const owner = await ownerRef.get();
    if (!owner.exists) return ok({ certificate: null }, event);
    const cid = owner.data().certificateId;
    const snap = await adminDb.collection('certificates').doc(cid).get();
    return ok({ certificate: snap.exists ? publicView(cid, snap.data()) : null }, event);
  }

  if (!(await hasCloudAccess(user.uid, user.role))) return forbidden(event, 'Certificates need the Orbit plan.');
  if (body.done !== body.total) return forbidden(event, 'Complete every topic of the course first.');

  const certificate = await adminDb.runTransaction(async (tx) => {
    const owner = await tx.get(ownerRef);
    if (owner.exists) {
      const cid = owner.data().certificateId;
      const snap = await tx.get(adminDb.collection('certificates').doc(cid));
      if (snap.exists) return publicView(cid, snap.data());
    }
    const cid = newCertificateId();
    const data = { uid: user.uid, name: body.name, course: course.slug, courseTitle: course.title, done: body.done, total: body.total, issuedAt: new Date().toISOString() };
    tx.create(adminDb.collection('certificates').doc(cid), data);
    tx.set(ownerRef, { uid: user.uid, certificateId: cid });
    return publicView(cid, data);
  });
  return ok({ certificate }, event);
}

export const handler = guard(handlerImpl, 'certificate');
