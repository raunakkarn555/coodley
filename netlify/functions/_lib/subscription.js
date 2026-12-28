// Coodley — subscription state ("Orbit plan"). Server-only writes (firebase-admin).
// Free users: progress tracker lives in localStorage.
// Orbit plan (paid, monthly recharge): progress tracker + lesson progress sync to the cloud.
import { Timestamp } from 'firebase-admin/firestore';
import { adminDb } from './firebaseAdmin.js';
import { planConfig } from './cashfree.js';

export function isSubscriptionActive(sub) {
  if (!sub || sub.status !== 'active' || !sub.expiresAt) return false;
  const ms = typeof sub.expiresAt.toMillis === 'function' ? sub.expiresAt.toMillis() : Date.parse(sub.expiresAt);
  return Number.isFinite(ms) && ms > Date.now();
}

export const STAFF_CLOUD_ROLES = ['admin', 'owner'];

/** A free grant made from the admin panel (users/{uid}.cloudGrant). Separate from the paid subscription. */
export function isGrantActive(grant) {
  if (!grant) return false;
  if (grant.permanent === true) return true;
  return isSubscriptionActive({ status: 'active', expiresAt: grant.expiresAt });
}

/** Orbit features: admins and owners always; everyone else by paid plan or grant. */
export async function hasCloudAccess(uid, role) {
  if (STAFF_CLOUD_ROLES.includes(role)) return true;
  const snap = await adminDb.collection('users').doc(uid).get();
  const d = snap.exists ? snap.data() : {};
  return STAFF_CLOUD_ROLES.includes(d.role) || isSubscriptionActive(d.subscription) || isGrantActive(d.cloudGrant);
}

export async function getUserSubscription(uid) {
  const snap = await adminDb.collection('users').doc(uid).get();
  return snap.exists ? snap.data().subscription || null : null;
}

/**
 * Idempotently marks an order PAID and extends the user's plan by N days
 * (stacking on top of any remaining time). Safe to call from BOTH the
 * webhook and the return-URL verify — the second call is a no-op.
 */
export async function activateFromOrder(orderId, paidAmount) {
  const { days, price } = planConfig();
  const orderRef = adminDb.collection('orders').doc(orderId);
  const orderSnap0 = await orderRef.get();
  if (!orderSnap0.exists) return { activated: false, reason: 'unknown-order' };
  const uid = orderSnap0.data().uid;
  const userRef = adminDb.collection('users').doc(uid);

  return adminDb.runTransaction(async (tx) => {
    const [orderSnap, userSnap] = await Promise.all([tx.get(orderRef), tx.get(userRef)]);
    const order = orderSnap.data();
    if (order.status === 'PAID') return { activated: false, reason: 'already-paid', uid };
    if (Number(paidAmount) < Number(order.amount || price)) return { activated: false, reason: 'amount-mismatch', uid };

    // Donations: record the payment, but never grant a plan.
    if (order.plan === 'donation') {
      tx.update(orderRef, { status: 'PAID', paidAt: new Date().toISOString() });
      return { activated: false, donation: true, uid };
    }

    // Ebooks: record the payment and put the ebook in the buyer's library. No plan change.
    if (order.plan === 'ebook') {
      const now = new Date().toISOString();
      tx.update(orderRef, { status: 'PAID', paidAt: now });
      tx.set(adminDb.collection('ebookPurchases').doc(`${uid}_${order.ebookId}`), {
        uid,
        ebookId: order.ebookId,
        orderId,
        amount: Number(order.amount) || 0,
        source: 'paid',
        createdAt: now,
      });
      return { activated: false, ebook: true, ebookId: order.ebookId, uid };
    }

    const existing = userSnap.exists ? userSnap.data().subscription : null;
    const currentEnd = isSubscriptionActive(existing) ? existing.expiresAt.toMillis() : Date.now();
    const newEnd = new Date(currentEnd + (order.days || days) * 24 * 60 * 60 * 1000);
    const now = new Date().toISOString();

    tx.update(orderRef, { status: 'PAID', paidAt: now });
    tx.set(
      userRef,
      {
        subscription: {
          status: 'active',
          plan: 'cloud',
          expiresAt: Timestamp.fromDate(newEnd),
          expiresAtISO: newEnd.toISOString(),
          lastOrderId: orderId,
          updatedAt: now,
        },
      },
      { merge: true },
    );
    return { activated: true, uid, expiresAt: newEnd.toISOString() };
  });
}
