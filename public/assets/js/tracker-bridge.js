/* Coodley — Progress Tracker bridge (same-origin script, CSP-safe).
 *
 *  1. LOGIN REQUIRED: the tracker only opens for a signed-in account. The Firebase
 *     session is read from the browser's own Firebase Auth storage (IndexedDB) and the
 *     ID token is refreshed through Google's secure-token endpoint — no SDK needed here.
 *  2. FREE plan  → tracker data stays in localStorage (exactly as before).
 *  3. CLOUD plan → the same localStorage data is also synced to the cloud through
 *     /.netlify/functions/tracker-sync, so it follows the user across devices. When
 *     the plan lapses, sync pauses (local copy keeps working) until they recharge.
 */
(function () {
  'use strict';
  // Icon markup (SVG sprite inlined in the tracker page; see emoji-icons.js)
  function ic(n) { return '<svg class="ico" aria-hidden="true"><use href="#i-' + n + '"/></svg>'; }
  var STORE = 'devpath-v3';
  var SYNC_KEY = 'coodley-tracker-synced-at';
  var HASH_KEY = 'coodley-tracker-synced-hash'; // fingerprint of the last data that reached the cloud
  var FN = '/.netlify/functions/tracker-sync';
  var cloud = false;
  var sessionUser = null;
  var pushTimer = null;
  var inited = false;

  // Hide the page until we know the visitor is signed in (no flash of tracker content).
  var hide = document.createElement('style');
  hide.id = 'cb-hide';
  hide.textContent = 'body{visibility:hidden!important}';
  document.documentElement.appendChild(hide);

  function el(tag, css, html) {
    var n = document.createElement(tag);
    if (css) n.style.cssText = css;
    if (html) n.innerHTML = html;
    return n;
  }

  var overlay = null;
  function showOverlay(html) {
    if (overlay) overlay.remove();
    overlay = el(
      'div',
      'position:fixed;inset:0;z-index:2147483647;visibility:visible;display:flex;align-items:center;justify-content:center;background:#07090f;color:#e8edf5;font-family:DM Sans,system-ui,sans-serif;padding:20px;text-align:center',
      '<div style="max-width:440px;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.12);border-radius:18px;padding:32px 26px">' + html + '</div>'
    );
    document.documentElement.appendChild(overlay);
  }
  function hideOverlay() {
    if (overlay) overlay.remove();
    overlay = null;
    var h = document.getElementById('cb-hide');
    if (h) h.remove();
  }
  var BTN = 'display:inline-block;margin:6px;padding:11px 20px;border-radius:10px;font-weight:600;text-decoration:none;cursor:pointer;border:1px solid #3de8b0;font-size:.95rem;font-family:inherit;';
  var BTN_P = BTN + 'background:#3de8b0;color:#07090f;';
  var BTN_G = BTN + 'background:transparent;color:#3de8b0;';

  function loginWall() {
    showOverlay(
      '<div style="font-size:2rem;margin-bottom:8px">' + ic('lock') + '</div>' +
        '<h2 style="font-size:1.25rem;margin:0 0 8px">Log in to use the Progress Tracker</h2>' +
        '<p style="color:#8899b0;font-size:.9rem;margin:0 0 18px">Coodley is free — you only need a free account. On the free plan your tracker is saved in this browser; the Orbit plan syncs it on every device.</p>' +
        '<a href="/login" style="' + BTN_P + '">Log in</a><a href="/signup" style="' + BTN_G + '">Create a free account</a>'
    );
  }

  // ── Firebase session (read from Firebase Auth's own IndexedDB) ──
  function readStoredUser() {
    return new Promise(function (resolve) {
      try {
        var req = indexedDB.open('firebaseLocalStorageDb');
        req.onerror = function () { resolve(null); };
        req.onsuccess = function () {
          var db = req.result;
          if (!db.objectStoreNames.contains('firebaseLocalStorage')) { db.close(); return resolve(null); }
          var all = db.transaction('firebaseLocalStorage', 'readonly').objectStore('firebaseLocalStorage').getAll();
          all.onerror = function () { db.close(); resolve(null); };
          all.onsuccess = function () {
            db.close();
            var rows = all.result || [];
            for (var i = 0; i < rows.length; i++) {
              if (rows[i] && /^firebase:authUser:/.test(rows[i].fbase_key || '') && rows[i].value && rows[i].value.stsTokenManager) return resolve(rows[i].value);
            }
            resolve(null);
          };
        };
      } catch (e) { resolve(null); }
    });
  }

  function getToken(user) {
    var t = user.stsTokenManager;
    if (t.accessToken && t.expirationTime && Number(t.expirationTime) - Date.now() > 60000) return Promise.resolve(t.accessToken);
    return fetch('https://securetoken.googleapis.com/v1/token?key=' + encodeURIComponent(user.apiKey), {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: 'grant_type=refresh_token&refresh_token=' + encodeURIComponent(t.refreshToken),
    })
      .then(function (r) { return r.ok ? r.json() : Promise.reject(new Error('refresh failed')); })
      .then(function (d) {
        t.accessToken = d.id_token;
        t.expirationTime = Date.now() + Number(d.expires_in || 3600) * 1000;
        return d.id_token;
      });
  }

  function call(method, body, keepalive) {
    return getToken(sessionUser).then(function (token) {
      return fetch(FN, {
        method: method,
        keepalive: !!keepalive,
        headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token },
        body: body ? JSON.stringify(body) : undefined,
      });
    }).then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { return { status: r.status, body: j }; }); });
  }

  // ── Navbar: the static navbar always ships "Log in / Sign up". When a session exists, swap them
  //    for Dashboard + Log out (same idea as the React navbar's account menu). ──
  // Lets the Coodley AI box on this page call the API as the signed-in user.
  window.coodleyToken = function () {
    return sessionUser ? getToken(sessionUser) : Promise.reject(new Error('Please log in again to ask Coodley AI.'));
  };

  function logout() {
    try {
      var req = indexedDB.open('firebaseLocalStorageDb');
      req.onerror = function () { location.href = '/'; };
      req.onsuccess = function () {
        var db = req.result;
        if (!db.objectStoreNames.contains('firebaseLocalStorage')) { db.close(); location.href = '/'; return; }
        var tx = db.transaction('firebaseLocalStorage', 'readwrite');
        var store = tx.objectStore('firebaseLocalStorage');
        var cur = store.openCursor();
        cur.onsuccess = function () {
          var c = cur.result;
          if (c) { if (/^firebase:authUser:/.test(String(c.key))) c.delete(); c.continue(); }
        };
        tx.oncomplete = function () { db.close(); location.href = '/'; };
        tx.onerror = function () { db.close(); location.href = '/'; };
      };
    } catch (e) { location.href = '/'; }
  }
  function swapNav() {
    var html =
      '<a href="/dashboard" class="btn-nav-ghost nav-login">Dashboard</a>' +
      '<button type="button" class="btn-nav nav-signup cb-logout" style="cursor:pointer">Log out</button>';
    ['.nav-auth', '.mobile-auth'].forEach(function (sel) {
      var box = document.querySelector(sel);
      if (!box) return;
      box.innerHTML = html;
      var b = box.querySelector('.cb-logout');
      if (b) b.addEventListener('click', logout);
    });
    // Footer "Log in" / "Create Account" links: logged-in users get Dashboard instead.
    document.querySelectorAll('footer a[href="/login"], footer a[href="/signup"]').forEach(function (a) {
      if (a.getAttribute('href') === '/signup') {
        // Same as the React footer: signed-in users see "Log out" here.
        var out = document.createElement('button');
        out.type = 'button';
        out.className = 'footer-link-btn';
        out.innerHTML = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>Log out';
        out.addEventListener('click', logout);
        a.replaceWith(out);
        return;
      }
      a.setAttribute('href', '/dashboard');
      a.innerHTML = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="7" height="9"/><rect x="14" y="3" width="7" height="5"/><rect x="14" y="12" width="7" height="9"/><rect x="3" y="16" width="7" height="5"/></svg>Dashboard';
    });
  }

  // ── Account profile (name + avatar) ──
  // The tracker shows the SAME name and avatar as the Coodley account (Dashboard -> Profile).
  // Instant value comes from the stored Firebase session; /me (Firestore users/{uid}) then
  // refines it, because that is where a changed name or avatar is saved first.
  function setAccountProfile(p) {
    if (!p) return;
    var cur = window.__coodleyProfile || {};
    window.__coodleyProfile = {
      name: (p.displayName || p.name || cur.name || '').trim(),
      photoURL: p.photoURL !== undefined && p.photoURL !== null ? p.photoURL : (cur.photoURL || null),
      email: p.email || cur.email || '',
    };
    if (typeof window.applyAccountProfile === 'function') {
      try { window.applyAccountProfile(); } catch (e) { /* tracker not ready yet — it applies on init */ }
    }
  }
  function fetchAccountProfile() {
    return getToken(sessionUser)
      .then(function (token) { return fetch('/.netlify/functions/me', { headers: { Authorization: 'Bearer ' + token } }); })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (j) {
        var p = j && (j.data || j.user || j);
        if (p && (p.displayName || p.photoURL || p.email)) setAccountProfile(p);
      })
      .catch(function () { /* keep the session values */ });
  }

  // ── Status pill ──
  var pill = null;
  function setPill(html, href) {
    if (!pill) {
      pill = el('a', 'position:fixed;left:14px;bottom:14px;z-index:99999;padding:8px 14px;border-radius:999px;background:#111827;color:#e8edf5;border:1px solid rgba(61,232,176,.4);font:600 .78rem DM Sans,system-ui,sans-serif;text-decoration:none;box-shadow:0 6px 20px rgba(0,0,0,.4)');
      pill.id = 'cb-pill';
      document.body.appendChild(pill);
    }
    pill.innerHTML = html;
    pill.href = href || '/dashboard';
  }
  function showStatus(extra) {
    if (cloud) setPill(ic('cloud') + ' Orbit sync on' + (extra ? ' · ' + extra : ''), '/dashboard/billing');
    else setPill(ic('save') + ' Free plan · saved in this browser · <u>Get Orbit sync</u>', '/dashboard/billing');
  }

  // ── Orbit sync ──
  function localRaw() { return localStorage.getItem(STORE); }
  function fingerprint(str) {
    var h = 5381;
    for (var i = 0; i < str.length; i++) h = ((h * 33) ^ str.charCodeAt(i)) >>> 0;
    return str.length + ':' + h;
  }
  function push(leaving) {
    if (!cloud) return;
    clearTimeout(pushTimer);
    pushTimer = null;
    var raw = localRaw() || '{}';
    showStatus('saving…');
    // Browsers only allow small "keepalive" requests (about 64 KB).
    call('PUT', { data: raw }, leaving && raw.length < 30000).then(function (res) {
      if (res.status === 402) { cloud = false; showStatus(); setPill(ic('alert') + ' Orbit plan ended · saved locally · <u>Recharge</u>', '/dashboard/billing'); return; }
      if (res.status === 200 && res.body && res.body.data) {
        localStorage.setItem(SYNC_KEY, res.body.data.updatedAt);
        localStorage.setItem(HASH_KEY, fingerprint(raw));
        showStatus('saved');
      } else retryLater(problem(res));
    }).catch(function () { retryLater('offline'); });
  }
  function problem(res) {
    return (res.body && res.body.error) || 'server error ' + res.status;
  }
  function retryLater(why) {
    showStatus('not saved yet, will retry');
    if (pill) pill.title = why;
    console.warn('Tracker sync failed:', why);
    clearTimeout(pushTimer);
    pushTimer = setTimeout(push, 30000);
  }
  function schedulePush() {
    if (!cloud) return;
    clearTimeout(pushTimer);
    pushTimer = setTimeout(push, 2000);
  }
  // Closing or switching the tab: send anything still waiting.
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'hidden' && pushTimer) push(true);
  });
  window.addEventListener('online', function () { if (pushTimer) push(); });

  // Watch every save the tracker makes to its own key.
  var origSet = Storage.prototype.setItem;
  var origRemove = Storage.prototype.removeItem;
  Storage.prototype.setItem = function (k, v) {
    var r = origSet.apply(this, arguments);
    if (this === window.localStorage && k === STORE && inited) schedulePush();
    return r;
  };
  Storage.prototype.removeItem = function (k) {
    var r = origRemove.apply(this, arguments);
    if (this === window.localStorage && k === STORE && inited) schedulePush();
    return r;
  };

  function takeCloud(cloudData) {
    origSet.call(localStorage, STORE, cloudData.data);
    origSet.call(localStorage, SYNC_KEY, cloudData.updatedAt);
    origSet.call(localStorage, HASH_KEY, fingerprint(cloudData.data));
    location.reload();
  }

  function reconcile(cloudData) {
    var local = localRaw();
    var hasLocal = !!local && local !== '{}';
    var synced = localStorage.getItem(SYNC_KEY);

    if (!cloudData || !cloudData.data) { // first time on cloud → upload what's here
      inited = true;
      if (hasLocal) push(); else showStatus();
      return;
    }
    if (!hasLocal) return takeCloud(cloudData); // fresh browser → restore from cloud
    var savedHash = localStorage.getItem(HASH_KEY);
    var changedHere = !savedHash || savedHash !== fingerprint(local);
    if (synced === cloudData.updatedAt) { // cloud unchanged since this browser last synced
      inited = true;
      if (savedHash && changedHere) push(); else showStatus();
      return;
    }
    if (local === cloudData.data || !changedHere) { // only the cloud moved on (another device)
      if (local !== cloudData.data) return takeCloud(cloudData);
      origSet.call(localStorage, SYNC_KEY, cloudData.updatedAt);
      origSet.call(localStorage, HASH_KEY, fingerprint(local));
      inited = true;
      showStatus();
      return;
    }

    // Both sides have data and they differ → let the user choose (never silently overwrite).
    var when = cloudData.updatedAt ? new Date(cloudData.updatedAt).toLocaleString('en-IN') : 'earlier';
    showOverlay(
      '<div style="font-size:2rem;margin-bottom:8px">' + ic('cloud') + '</div>' +
        '<h2 style="font-size:1.2rem;margin:0 0 8px">Cloud data found</h2>' +
        '<p style="color:#8899b0;font-size:.9rem;margin:0 0 18px">Your Orbit account has tracker data (last saved: ' + when + '), and this browser has different data. Which one do you want to keep?</p>' +
        '<button id="cb-use-cloud" style="' + BTN_P + '">Use cloud data</button>' +
        '<button id="cb-use-local" style="' + BTN_G + '">Keep this browser\'s data (upload)</button>'
    );
    document.getElementById('cb-use-cloud').onclick = function () { takeCloud(cloudData); };
    document.getElementById('cb-use-local').onclick = function () {
      hideOverlay(); inited = true; push();
    };
  }

  function start() {
    readStoredUser().then(function (user) {
      if (!user) return loginWall();
      swapNav();
      setAccountProfile({ displayName: user.displayName, photoURL: user.photoURL, email: user.email });
      sessionUser = user;
      return getToken(user).then(function () {
        fetchAccountProfile();
        return call('GET');
      }).then(function (res) {
        if (res.status === 401) return loginWall();
        hideOverlay();
        if (res.status === 200 && res.body && res.body.data && res.body.data.cloud) {
          cloud = true;
          reconcile(res.body.data); // may show its own chooser overlay
        } else {
          inited = true;
          showStatus();
          // 402 = no Orbit plan (normal for free users). Anything else is a real fault: say so.
          if (res.status !== 402 && res.status !== 200) {
            setPill(ic('alert') + ' Cloud sync unavailable · saved in this browser', '/contact/');
            pill.title = problem(res);
            console.warn('Tracker sync unavailable:', problem(res));
          }
        }
      });
    }).catch(function () {
      // Offline / token refresh failed: if there is a stored session, let them use the local tracker.
      readStoredUser().then(function (u) { if (u) { hideOverlay(); inited = true; swapNav(); setAccountProfile({ displayName: u.displayName, photoURL: u.photoURL, email: u.email }); showStatus(); } else loginWall(); });
    });
  }

  if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
  showOverlay('<p style="margin:0;color:#8899b0">Checking your login…</p>');
})();
