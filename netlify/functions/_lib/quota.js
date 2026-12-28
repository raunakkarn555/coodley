// Coodley — per-user DAILY quota for the Free plan. Orbit plan = unlimited.
//
// Cheap on the Spark quota: an Orbit member costs ONE read (their subscription,
// to know they are exempt) and ZERO writes. A Free user costs one
// read + one write (a single usage doc per user per day, incremented in a
// transaction) — never a query. Limits live in src/config/plans.js.
import { FieldValue } from 'firebase-admin/firestore';
import { adminDb } from './firebaseAdmin.js';
import { hasCloudAccess } from './subscription.js';
import { FREE_DAILY_LIMITS, QUOTA_LABELS } from '../../../src/config/plans.js';
import { json } from './response.js';

export class QuotaError extends Error {
  constructor(feature, limit) {
    super(`Today’s free plan limit is used up: ${QUOTA_LABELS[feature] || feature} (${limit}/day). Get the Orbit plan for unlimited use.`);
    this.feature = feature;
    this.limit = limit;
  }
}

/** YYYY-MM-DD in India time, so "daily" resets at midnight IST for every user. */
export function todayKey(now = Date.now()) {
  return new Date(now + 5.5 * 3600 * 1000).toISOString().slice(0, 10);
}

/** Seconds until the next IST midnight (for Retry-After). */
export function secondsUntilReset(now = Date.now()) {
  const ist = now + 5.5 * 3600 * 1000;
  const next = Math.floor(ist / 86400000 + 1) * 86400000;
  return Math.max(1, Math.round((next - ist) / 1000));
}

export async function isCloudUser(uid) {
  return hasCloudAccess(uid);
}

/**
 * Counts one use of `feature` for `uid`. Throws QuotaError when a FREE user
 * is over today's limit. Orbit members are never counted or blocked.
 * @returns {{ unlimited: boolean, used?: number, limit?: number }}
 */
export async function consumeQuota(uid, feature, { cloud } = {}) {
  const limit = FREE_DAILY_LIMITS[feature];
  if (limit == null) return { unlimited: true };
  const isCloud = cloud ?? (await isCloudUser(uid));
  if (isCloud) return { unlimited: true };

  const ref = adminDb.collection('usage').doc(`${uid}_${todayKey()}`);
  const used = await adminDb.runTransaction(async (tx) => {
    const snap = await tx.get(ref);
    const count = snap.exists ? snap.data()[feature] || 0 : 0;
    if (count >= limit) return -1;
    tx.set(ref, { uid, day: todayKey(), [feature]: FieldValue.increment(1), expiresAt: Date.now() + 2 * 86400000 }, { merge: true });
    return count + 1;
  });
  if (used < 0) throw new QuotaError(feature, limit);
  return { unlimited: false, used, limit };
}

/** Today's usage for the Billing page meters. */
export async function getUsage(uid) {
  const cloud = await isCloudUser(uid);
  const snap = cloud ? null : await adminDb.collection('usage').doc(`${uid}_${todayKey()}`).get();
  const data = snap?.exists ? snap.data() : {};
  return {
    cloud,
    resetsInSeconds: secondsUntilReset(),
    items: Object.keys(FREE_DAILY_LIMITS).map((feature) => ({
      feature,
      label: QUOTA_LABELS[feature],
      used: cloud ? null : data[feature] || 0,
      limit: cloud ? null : FREE_DAILY_LIMITS[feature],
    })),
  };
}

/** 429 response that the UI recognises (quotaExceeded → shows the "get Orbit plan" prompt). */
export function quotaResponse(event, err) {
  return json(
    429,
    { ok: false, error: err.message, quotaExceeded: true, feature: err.feature, limit: err.limit },
    event,
    { 'Retry-After': String(secondsUntilReset()) },
  );
}
