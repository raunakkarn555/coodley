// POST /.netlify/functions/ai-chat (login required). Coodley AI on Cloudflare Workers AI.
// Keep the Cloudflare account on the Workers FREE plan: it stops at the daily limit instead of billing.
import { requireUser, AuthError } from './_lib/auth.js';
import { parseBody, z, ValidationError } from './_lib/validate.js';
import { rateLimit, RateLimitError } from './_lib/rateLimit.js';
import { handlePreflight } from './_lib/cors.js';
import { methodNotAllowed, ok, serverError, tooManyRequests, unauthorized, unprocessable } from './_lib/response.js';
import { guard } from './_lib/guard.js';
import { siteInfo } from './_lib/siteInfo.js';

// Cloudflare retires old models, so try the next one if a model is gone or too slow.
const MODELS = [
  process.env.CF_AI_MODEL,
  '@cf/meta/llama-4-scout-17b-16e-instruct',
  '@cf/meta/llama-3.1-8b-instruct-fp8-fast',
  '@cf/meta/llama-3.3-70b-instruct-fp8-fast',
].filter(Boolean);
const SYSTEM = `You are Coodley AI, a study helper for students on Coodley, many of them beginners and some under 18.
Reply in the student's language (simple Hinglish or English). Keep answers short and clear, with a small example when useful. Do not use emoji.
Help with programming, computer science, data, maths, aptitude, English, study planning and questions about the Coodley website (courses, pages, plans, terms). Politely refuse unsafe, adult or unrelated requests.
For Coodley questions, answer only from the Coodley facts below. If the answer is not there, say so and point to the Contact page. Do not write URLs; matching page links are shown under your answer.
Do not ask for personal details. If you are not sure, say so. Do not invent Coodley features, prices or links.`;
// Free AI questions per user per day. Change it with the AI_DAILY_LIMIT env var.
const USER_DAILY_LIMIT = Number(process.env.AI_DAILY_LIMIT) || 15;
const schema = z.object({
  messages: z.array(z.object({ role: z.enum(['user', 'assistant']), content: z.string().min(1).max(2000) })).min(1).max(6),
});

async function handlerImpl(event) {
  const preflight = handlePreflight(event);
  if (preflight) return preflight;
  if (event.httpMethod !== 'POST') return methodNotAllowed(event, ['POST', 'OPTIONS']);
  try {
    const user = await requireUser(event);
    const { messages } = parseBody(event, schema);
    // Per-user daily limit, plus 400 for the whole site.
    await rateLimit(event, `ai:${user.uid}`, { limit: USER_DAILY_LIMIT, windowSeconds: 86400, global: true });
    await rateLimit(event, 'ai-all', { limit: 400, windowSeconds: 86400, global: true });

    const accountId = process.env.CF_ACCOUNT_ID?.trim();
    const token = process.env.CF_AI_TOKEN?.trim();
    if (!accountId || !token) return serverError(event, 'Coodley AI is not set up yet.');
    const body = JSON.stringify({ messages: [{ role: 'system', content: `${SYSTEM}\n\nCoodley facts:\n${siteInfo(messages.filter((m) => m.role === 'user').slice(-2).map((m) => m.content).join(' '))}` }, ...messages], max_tokens: 500 });
    const deadline = Date.now() + 25000; // all attempts together
    let res;
    let data;
    let reply;
    for (const model of MODELS) {
      const timeLeft = deadline - Date.now();
      if (timeLeft < 3000) break;
      try {
        res = await fetch(`https://api.cloudflare.com/client/v4/accounts/${accountId}/ai/run/${model}`, {
          method: 'POST',
          headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
          body,
          signal: AbortSignal.timeout(Math.min(12000, timeLeft)),
        });
      } catch (err) {
        if (err.name !== 'TimeoutError') throw err;
        console.error('ai-chat', model, 'timed out');
        continue;
      }
      data = await res.json().catch(() => null);
      reply = data?.result?.response || data?.result?.choices?.[0]?.message?.content;
      if (res.ok && reply) break;
      console.error('ai-chat', model, res.status, JSON.stringify(data?.errors || data).slice(0, 300));
      // Only a missing or retired model is worth another try.
      const gone = res.status === 410 || data?.errors?.some((e) => e.code === 5007 || e.code === 5028);
      if (!gone) break;
    }
    if (!res) return serverError(event, 'AI is taking too long. Please try again.');
    if (!res.ok || !reply) {
      if (res.status === 401 || res.status === 403) return serverError(event, 'Coodley AI key or account ID is not correct.');
      return serverError(event, 'AI is busy or today’s free limit is over. The lesson links still work.');
    }
    return ok({ reply }, event);
  } catch (err) {
    if (err instanceof AuthError) return unauthorized(event, err.message);
    if (err instanceof ValidationError) return unprocessable(event, err.message);
    if (err instanceof RateLimitError) return tooManyRequests(event, 'Today’s AI question limit is over. Try again tomorrow.', err.retryAfterSeconds);
    console.error('ai-chat', err);
    return serverError(event, 'AI could not answer right now.');
  }
}

export const handler = guard(handlerImpl, 'ai-chat');
