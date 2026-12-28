/* =====================================================================
   DAFRETA PORTFOLIO — app script
   Everything runs after DOMContentLoaded so the page source can be
   captured untouched (used by the admin "Publish" export).
   ===================================================================== */
(function () {
  'use strict';

  /* ------------------------------------------------------------------
     CONFIG — edit these
     ------------------------------------------------------------------ */
  var CONFIG = {
    email: 'Df.dafreta@gmail.com',      // ← your email (contact form + link)
    apiUrl: 'portfolio-api.php',        // optional PHP file for instant publishing
    adminUser: 'david',
    // sha256("dafreta|<user>|<password>") — run dafretaHash('user','pass') in the console to make a new one
    adminHash: '27cb2f59e362f2e061e3af4391df422ec6bbec08862edc6079b2d4e06b55853d'
  };

  /* ------------------------------------------------------------------
     Utilities
     ------------------------------------------------------------------ */
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var clamp = function (v, a, b) { return Math.min(b, Math.max(a, v)); };
  var root = document.documentElement;
  var mqMobile = window.matchMedia('(max-width: 820px)');
  var isMobile = function () { return mqMobile.matches; };
  var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var ICONS = {"check": "<path d=\"M20 6 9 17l-5-5\"/>", "arrowRight": "<path d=\"M5 12h14\"/><path d=\"m12 5 7 7-7 7\"/>", "arrowUp": "<path d=\"m5 12 7-7 7 7\"/><path d=\"M12 19V5\"/>", "arrowDown": "<path d=\"M12 5v14\"/><path d=\"m19 12-7 7-7-7\"/>", "chevronLeft": "<path d=\"m15 18-6-6 6-6\"/>", "chevronRight": "<path d=\"m9 18 6-6-6-6\"/>", "x": "<path d=\"M18 6 6 18\"/><path d=\"m6 6 12 12\"/>", "plus": "<path d=\"M12 5v14\"/><path d=\"M5 12h14\"/>", "upload": "<path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\"/><path d=\"m17 8-5-5-5 5\"/><path d=\"M12 3v12\"/>", "download": "<path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\"/><path d=\"m7 10 5 5 5-5\"/><path d=\"M12 15V3\"/>", "lock": "<rect x=\"3\" y=\"11\" width=\"18\" height=\"11\" rx=\"2\"/><path d=\"M7 11V7a5 5 0 0 1 10 0v4\"/>", "logout": "<path d=\"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4\"/><path d=\"m16 17 5-5-5-5\"/><path d=\"M21 12H9\"/>", "external": "<path d=\"M15 3h6v6\"/><path d=\"M10 14 21 3\"/><path d=\"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6\"/>", "edit": "<path d=\"M12 20h9\"/><path d=\"M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z\"/>", "trash": "<path d=\"M3 6h18\"/><path d=\"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6\"/><path d=\"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2\"/>", "undo": "<path d=\"M3 7v6h6\"/><path d=\"M21 17a9 9 0 0 0-15-6.7L3 13\"/>", "home": "<path d=\"m3 10 9-7 9 7v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z\"/><path d=\"M9 22V12h6v10\"/>", "sparkle": "<path d=\"M12 3l1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2Z\"/>", "briefcase": "<rect x=\"2\" y=\"7\" width=\"20\" height=\"14\" rx=\"2\"/><path d=\"M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16\"/>", "tag": "<path d=\"M20.59 13.41 13.42 20.58a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82Z\"/><circle cx=\"7\" cy=\"7\" r=\"1.5\"/>", "mail": "<rect x=\"2\" y=\"4\" width=\"20\" height=\"16\" rx=\"2\"/><path d=\"m22 7-10 6L2 7\"/>", "monitor": "<rect x=\"2\" y=\"3\" width=\"20\" height=\"14\" rx=\"2\"/><path d=\"M8 21h8\"/><path d=\"M12 17v4\"/>", "tablet": "<rect x=\"4\" y=\"2\" width=\"16\" height=\"20\" rx=\"2\"/><path d=\"M12 18h.01\"/>", "phone": "<rect x=\"7\" y=\"2\" width=\"10\" height=\"20\" rx=\"2\"/><path d=\"M11 18h2\"/>", "mouse": "<rect x=\"6\" y=\"3\" width=\"12\" height=\"18\" rx=\"6\"/><path d=\"M12 7v4\"/>", "slides": "<rect x=\"2\" y=\"4\" width=\"20\" height=\"13\" rx=\"2\"/><path d=\"M8 21h8\"/><path d=\"M12 17v4\"/><path d=\"m10 8 4 2.5-4 2.5Z\"/>", "layers": "<path d=\"m12 2 10 5-10 5L2 7Z\"/><path d=\"m2 17 10 5 10-5\"/><path d=\"m2 12 10 5 10-5\"/>", "target": "<circle cx=\"12\" cy=\"12\" r=\"10\"/><circle cx=\"12\" cy=\"12\" r=\"6\"/><circle cx=\"12\" cy=\"12\" r=\"2\"/>", "tool": "<path d=\"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94Z\"/>", "rocket": "<path d=\"M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09Z\"/><path d=\"m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2Z\"/><path d=\"M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0\"/><path d=\"M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5\"/>", "globe": "<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M2 12h20\"/><path d=\"M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10Z\"/>", "code": "<path d=\"m16 18 6-6-6-6\"/><path d=\"m8 6-6 6 6 6\"/>", "cpu": "<rect x=\"4\" y=\"4\" width=\"16\" height=\"16\" rx=\"2\"/><rect x=\"9\" y=\"9\" width=\"6\" height=\"6\"/><path d=\"M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3\"/>", "chart": "<path d=\"M3 3v18h18\"/><path d=\"m19 9-5 5-4-4-3 3\"/>", "zap": "<path d=\"M13 2 3 14h9l-1 8 10-12h-9l1-8Z\"/>", "refresh": "<path d=\"M3 12a9 9 0 0 1 15-6.7L21 8\"/><path d=\"M21 3v5h-5\"/><path d=\"M21 12a9 9 0 0 1-15 6.7L3 16\"/><path d=\"M8 16H3v5\"/>", "send": "<path d=\"m22 2-7 20-4-9-9-4Z\"/><path d=\"M22 2 11 13\"/>", "calendar": "<rect x=\"3\" y=\"4\" width=\"18\" height=\"18\" rx=\"2\"/><path d=\"M16 2v4M8 2v4M3 10h18\"/>", "image": "<rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\"/><circle cx=\"9\" cy=\"9\" r=\"2\"/><path d=\"m21 15-3.1-3.1a2 2 0 0 0-2.8 0L6 21\"/>", "fileCode": "<path d=\"M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5Z\"/><path d=\"M14 2v6h6\"/><path d=\"m10 13-2 2 2 2\"/><path d=\"m14 17 2-2-2-2\"/>", "clock": "<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M12 6v6l4 2\"/>"};
  var icon = function (n) { return '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">' + (ICONS[n] || '') + '</svg>'; };
  var esc = function (s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };
  var clone = function (v) { return JSON.parse(JSON.stringify(v)); };
  var debounce = function (fn, ms) { var t; return function () { var a = arguments, c = this; clearTimeout(t); t = setTimeout(function () { fn.apply(c, a); }, ms); }; };
  var pad2 = function (n) { return (n < 10 ? '0' : '') + n; };
  var ss = {
    get: function (k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { sessionStorage.setItem(k, v); } catch (e) {} },
    del: function (k) { try { sessionStorage.removeItem(k); } catch (e) {} }
  };
  var ease = {
    outExpo: function (t) { return t === 1 ? 1 : 1 - Math.pow(2, -10 * t); },
    inOutCubic: function (t) { return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; },
    outCubic: function (t) { return 1 - Math.pow(1 - t, 3); }
  };
  function tween(dur, fn, easing, done) {
    var start = performance.now(), e = easing || ease.outCubic;
    (function step(now) {
      var t = clamp((now - start) / dur, 0, 1);
      fn(e(t));
      if (t < 1) requestAnimationFrame(step); else if (done) done();
    })(start);
  }

  /* Compact SHA-256 (works on http/file:// where crypto.subtle is unavailable) */
  function sha256(str) {
    var s = unescape(encodeURIComponent(str));
    var K = [], H = [], p = 0, n, i, j;
    var isPrime = function (x) { for (var d = 2; d * d <= x; d++) if (x % d === 0) return false; return true; };
    for (n = 2; p < 64; n++) if (isPrime(n)) { if (p < 8) H[p] = (Math.pow(n, 1 / 2) * 4294967296) | 0; K[p++] = (Math.pow(n, 1 / 3) * 4294967296) | 0; }
    var words = [], len = s.length;
    for (i = 0; i < len; i++) words[i >> 2] |= s.charCodeAt(i) << ((3 - (i & 3)) * 8);
    words[len >> 2] |= 0x80 << ((3 - (len & 3)) * 8);
    words[(((len + 8) >> 6) << 4) + 15] = len * 8;
    var hash = H.slice(), W = [];
    for (j = 0; j < words.length; j += 16) {
      var old = hash.slice();
      for (i = 0; i < 64; i++) {
        if (i < 16) W[i] = words[j + i] | 0;
        else {
          var w15 = W[i - 15], w2 = W[i - 2];
          var s0 = ((w15 >>> 7) | (w15 << 25)) ^ ((w15 >>> 18) | (w15 << 14)) ^ (w15 >>> 3);
          var s1 = ((w2 >>> 17) | (w2 << 15)) ^ ((w2 >>> 19) | (w2 << 13)) ^ (w2 >>> 10);
          W[i] = (W[i - 16] + s0 + W[i - 7] + s1) | 0;
        }
        var a = hash[0], e = hash[4];
        var S1 = ((e >>> 6) | (e << 26)) ^ ((e >>> 11) | (e << 21)) ^ ((e >>> 25) | (e << 7));
        var ch = (e & hash[5]) ^ (~e & hash[6]);
        var t1 = (hash[7] + S1 + ch + K[i] + W[i]) | 0;
        var S0 = ((a >>> 2) | (a << 30)) ^ ((a >>> 13) | (a << 19)) ^ ((a >>> 22) | (a << 10));
        var maj = (a & hash[1]) ^ (a & hash[2]) ^ (hash[1] & hash[2]);
        var t2 = (S0 + maj) | 0;
        hash = [(t1 + t2) | 0].concat(hash);
        hash[4] = (hash[4] + t1) | 0;
        hash.length = 8;
      }
      for (i = 0; i < 8; i++) hash[i] = (hash[i] + old[i]) | 0;
    }
    return hash.map(function (h) { return ('00000000' + (h >>> 0).toString(16)).slice(-8); }).join('');
  }
  window.dafretaHash = function (u, p) { return sha256('dafreta|' + String(u).trim().toLowerCase() + '|' + p); };

  /* ------------------------------------------------------------------
     Toasts
     ------------------------------------------------------------------ */
  function toast(msg, type, ms) {
    var host = $('#toasts'); if (!host) return;
    var t = document.createElement('div');
    t.className = 'toast' + (type === 'err' ? ' err' : '');
    t.innerHTML = icon(type === 'err' ? 'x' : 'check') + '<span>' + esc(msg) + '</span>';
    host.appendChild(t);
    setTimeout(function () { t.classList.add('out'); setTimeout(function () { t.remove(); }, 400); }, ms || 3200);
  }

  /* ------------------------------------------------------------------
     Sheets (dialogs on desktop, bottom sheets on mobile)
     ------------------------------------------------------------------ */
  var Sheet = {
    stack: [],
    open: function (el) {
      if (!el || this.stack.indexOf(el) > -1) return;
      el.hidden = false;
      void el.offsetHeight;
      el.classList.add('open');
      this.stack.push(el);
      document.body.classList.add('has-modal');
      var f = $('input:not([type=hidden]):not([type=file]), textarea', el);
      if (f && !isMobile()) setTimeout(function () { f.focus(); }, 300);
    },
    close: function (el) {
      el = el || this.stack[this.stack.length - 1];
      if (!el) return;
      var i = this.stack.indexOf(el); if (i > -1) this.stack.splice(i, 1);
      var panel = $('.sheet-panel', el);
      if (panel) panel.style.removeProperty('--drag');
      el.classList.remove('open');
      setTimeout(function () { if (!el.classList.contains('open')) el.hidden = true; }, 480);
      if (!this.stack.length && !Viewer.isOpen) document.body.classList.remove('has-modal');
      if (el.id === 'editorSheet') Editor.onClose();
    },
    isOpen: function () { return this.stack.length > 0; },
    init: function () {
      var self = this;
      document.addEventListener('click', function (e) {
        var c = e.target.closest('[data-close]');
        if (c) { var sh = c.closest('.sheet'); if (sh) self.close(sh); }
      });
      // drag-to-dismiss on mobile
      $$('.sheet').forEach(function (sh) {
        var panel = $('.sheet-panel', sh), handle = $('.sheet-handle', sh);
        if (!panel || !handle) return;
        var y0 = null, dy = 0;
        var start = function (e) {
          if (!isMobile()) return;
          if (e.target !== handle && panel.scrollTop > 0) return;
          if (e.target.closest('input,textarea,select,button,iframe,.hscroll')) return;
          y0 = e.touches ? e.touches[0].clientY : e.clientY; dy = 0;
          panel.classList.add('dragging');
        };
        var move = function (e) {
          if (y0 == null) return;
          var y = e.touches ? e.touches[0].clientY : e.clientY;
          dy = Math.max(0, y - y0);
          panel.style.setProperty('--drag', dy + 'px');
        };
        var end = function () {
          if (y0 == null) return;
          y0 = null; panel.classList.remove('dragging');
          if (dy > 110) self.close(sh); else panel.style.setProperty('--drag', '0px');
        };
        panel.addEventListener('touchstart', start, { passive: true });
        panel.addEventListener('touchmove', move, { passive: true });
        panel.addEventListener('touchend', end);
        panel.addEventListener('touchcancel', end);
      });
    }
  };

  /* ------------------------------------------------------------------
     Storage: IndexedDB key/value (admin drafts in static mode)
     ------------------------------------------------------------------ */
  var IDB = (function () {
    var dbp = null;
    function open() {
      if (dbp) return dbp;
      dbp = new Promise(function (res, rej) {
        try {
          var r = indexedDB.open('dafreta-portfolio', 1);
          r.onupgradeneeded = function () { r.result.createObjectStore('kv'); };
          r.onsuccess = function () { res(r.result); };
          r.onerror = function () { rej(r.error); };
        } catch (e) { rej(e); }
      });
      return dbp;
    }
    function tx(mode, fn) {
      return open().then(function (db) {
        return new Promise(function (res, rej) {
          var t = db.transaction('kv', mode), req = fn(t.objectStore('kv'));
          t.oncomplete = function () { res(req && req.result); };
          t.onerror = t.onabort = function () { rej(t.error); };
        });
      });
    }
    return {
      get: function (k) { return tx('readonly', function (s) { return s.get(k); }); },
      set: function (k, v) { return tx('readwrite', function (s) { return s.put(v, k); }); },
      del: function (k) { return tx('readwrite', function (s) { return s.delete(k); }); }
    };
  })();

  function fetchJSON(url, opts, timeout) {
    var ctrl = window.AbortController ? new AbortController() : null;
    var timer = ctrl ? setTimeout(function () { ctrl.abort(); }, timeout || 8000) : null;
    opts = opts || {};
    if (ctrl) opts.signal = ctrl.signal;
    opts.credentials = 'same-origin';
    opts.cache = 'no-store';
    return fetch(url, opts).then(function (r) {
      clearTimeout(timer);
      var ct = r.headers.get('content-type') || '';
      if (ct.indexOf('json') === -1) throw new Error('not json');
      return r.json();
    });
  }

  /* ------------------------------------------------------------------
     Project store — "static" (file + browser drafts) or "server" (PHP)
     ------------------------------------------------------------------ */
  var Store = {
    mode: 'static', published: [], working: null, isAdmin: false, csrf: null,
    get list() { return (this.isAdmin && this.working) ? this.working : this.published; },
    byId: function (id) { return this.list.filter(function (p) { return p.id === id; })[0]; },
    init: function () {
      var self = this, el = $('#projects-data');
      try { self.published = JSON.parse((el && el.textContent.trim()) || '[]'); } catch (e) { self.published = []; }
      var tryServer = /^https?:$/.test(location.protocol)
        ? fetchJSON(CONFIG.apiUrl + '?action=list', {}, 3500).then(function (r) {
            if (r && r.ok) {
              self.mode = 'server';
              if (Array.isArray(r.projects)) self.published = r.projects;
              self.isAdmin = !!r.admin; self.csrf = r.csrf || null;
            }
          }).catch(function () {})
        : Promise.resolve();
      return tryServer.then(function () {
        if (self.mode === 'static' && ss.get('dafreta_admin') === '1') {
          self.isAdmin = true;
          return self.loadDrafts();
        }
      });
    },
    loadDrafts: function () {
      var self = this;
      return IDB.get('working').then(function (w) {
        self.working = Array.isArray(w) ? w : clone(self.published);
      }).catch(function () { self.working = clone(self.published); });
    },
    isDraft: function (p) {
      if (this.mode !== 'static' || !this.isAdmin) return false;
      var pub = this.published.filter(function (x) { return x.id === p.id; })[0];
      return !pub || pub.updatedAt !== p.updatedAt;
    },
    pendingCount: function () {
      if (this.mode !== 'static' || !this.working) return 0;
      var pubMap = {}, n = 0, self = this;
      this.published.forEach(function (p) { pubMap[p.id] = p.updatedAt; });
      this.working.forEach(function (p) { if (pubMap[p.id] !== p.updatedAt) n++; delete pubMap[p.id]; });
      n += Object.keys(pubMap).length;
      return n;
    },
    commit: function (list) {
      var self = this;
      if (this.mode === 'server') {
        return api('save', { projects: list }).then(function (r) {
          if (!r.ok) throw new Error(r.error || 'Save failed');
          self.published = list;
        });
      }
      this.working = list;
      return IDB.set('working', list).catch(function () {
        toast('Browser storage is unavailable — changes last until you close this tab', 'err', 5000);
      });
    },
    discard: function () {
      this.working = clone(this.published);
      return IDB.del('working').catch(function () {});
    }
  };

  function api(action, body) {
    return fetchJSON(CONFIG.apiUrl + '?action=' + action, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-CSRF-Token': Store.csrf || '' },
      body: JSON.stringify(body || {})
    }, 60000).catch(function (e) { return { ok: false, error: 'Could not reach the server (' + e.message + ')' }; });
  }

  /* ------------------------------------------------------------------
     HTML helpers — optimize on upload, prepare for iframes
     ------------------------------------------------------------------ */
  var HEAD_RE = /<head(\s[^>]*)?>/i;
  function optimizeHtml(raw) {
    var h = String(raw || '').replace(/^﻿/, '').trim(), notes = [];
    if (!h) return { html: '', notes: notes };
    if (!/<html[\s>]/i.test(h) && !/<body[\s>]/i.test(h)) {
      h = '<!DOCTYPE html>\n<html lang="en">\n<head>\n<title>Untitled</title>\n</head>\n<body>\n' + h + '\n</body>\n</html>';
      notes.push('Wrapped snippet in a full document');
    }
    if (!/^<!doctype/i.test(h)) { h = '<!DOCTYPE html>\n' + h; notes.push('Added doctype'); }
    if (!HEAD_RE.test(h)) {
      if (/<html[^>]*>/i.test(h)) h = h.replace(/<html[^>]*>/i, function (m) { return m + '\n<head></head>'; });
      else h = h.replace(/<!doctype[^>]*>/i, function (m) { return m + '\n<head></head>'; });
    }
    if (!/<meta[^>]+charset/i.test(h)) { h = h.replace(HEAD_RE, function (m) { return m + '\n<meta charset="UTF-8">'; }); notes.push('Added UTF-8 charset'); }
    if (!/<meta[^>]+name\s*=\s*["']?viewport/i.test(h)) { h = h.replace(HEAD_RE, function (m) { return m + '\n<meta name="viewport" content="width=device-width, initial-scale=1.0">'; }); notes.push('Added mobile viewport'); }
    return { html: h, notes: notes };
  }

  var TECH_RULES = [
    ['GSAP', /gsap|greensock|TweenMax/i], ['Three.js', /three(\.module)?(\.min)?\.js|new THREE\./i], ['Tailwind', /tailwind/i],
    ['Bootstrap', /bootstrap(\.min)?\.(css|js)/i], ['React', /react(-dom)?(\.production)?(\.min)?\.js|ReactDOM/i],
    ['Vue', /vue(\.global)?(\.prod)?(\.min)?\.js|createApp\(/i], ['Alpine.js', /alpinejs|x-data=/i], ['jQuery', /jquery/i],
    ['Swiper', /swiper/i], ['AOS', /aos(\.min)?\.(css|js)|data-aos=/i], ['Lenis', /lenis/i], ['Chart.js', /chart(\.umd)?(\.min)?\.js|new Chart\(/i],
    ['Lottie', /lottie/i], ['Font Awesome', /font-?awesome/i]
  ];
  function analyzeHtml(h) {
    var out = { title: '', desc: '', tech: [], imgs: 0, kb: 0, tag: 'Landing Page' };
    try {
      var doc = new DOMParser().parseFromString(h, 'text/html');
      var t = doc.querySelector('title');
      out.title = t ? t.textContent.trim() : '';
      if (/^untitled$/i.test(out.title)) out.title = '';
      if (!out.title) { var h1 = doc.querySelector('h1,h2'); if (h1) out.title = h1.textContent.replace(/\s+/g, ' ').trim().slice(0, 60); }
      var md = doc.querySelector('meta[name="description" i]');
      var desc = md ? md.getAttribute('content') : '';
      if (!desc) {
        var ps = doc.querySelectorAll('p');
        for (var i = 0; i < ps.length; i++) { var tx = ps[i].textContent.replace(/\s+/g, ' ').trim(); if (tx.length > 40) { desc = tx; break; } }
      }
      out.desc = (desc || '').replace(/\s+/g, ' ').trim();
      if (out.desc.length > 170) out.desc = out.desc.slice(0, 167).replace(/\s+\S*$/, '') + '…';
      out.imgs = doc.images.length;
    } catch (e) {}
    var tech = ['HTML5', 'CSS3'];
    if (/<script/i.test(h)) tech.push('JavaScript');
    TECH_RULES.forEach(function (r) { if (r[1].test(h) && tech.length < 6) tech.push(r[0]); });
    out.tech = tech;
    out.kb = new Blob([h]).size / 1024;
    var hay = (out.title + ' ' + h.slice(0, 20000)).toLowerCase();
    if (/add to cart|checkout|shop now|add-to-cart|\bcart\b/.test(hay)) out.tag = 'E-Commerce Storefront';
    else if (/dashboard|analytics|admin panel/.test(hay)) out.tag = 'Web Application';
    else if (/portfolio/.test(hay)) out.tag = 'Portfolio';
    else if (/<nav[\s>]/.test(hay) && (hay.match(/<section/g) || []).length > 4) out.tag = 'Business Website';
    return out;
  }

  var FRAME_INJECT = '<script>(function(){var d=document;if(d.__noSteal)return;d.__noSteal=1;function no(e){e.preventDefault();e.stopPropagation();return false}d.addEventListener("contextmenu",no,true);d.addEventListener("dragstart",function(e){var t=e.target;if(t&&t.nodeType===1&&!t.closest("[draggable=true]"))no(e)},true);d.addEventListener("selectstart",function(e){var t=e.target;t=t&&t.nodeType===3?t.parentNode:t;if(!(t&&t.closest&&t.closest("input,textarea,select,[contenteditable],[contenteditable=true],.copyable")))no(e)},true);d.addEventListener("keydown",function(e){var k=(e.key||"").toLowerCase(),c=e.ctrlKey||e.metaKey;if(k==="f12"||(c&&e.shiftKey&&(k==="i"||k==="j"||k==="c"))||(c&&(k==="u"||k==="s"))||(e.metaKey&&e.altKey&&(k==="i"||k==="j"||k==="u")))no(e)},true);var s=d.createElement("style");s.textContent="html,body{-webkit-touch-callout:none;-webkit-user-select:none;user-select:none}input,textarea,select,[contenteditable],.copyable{-webkit-user-select:text;user-select:text}img,svg,canvas,video,picture,a{-webkit-user-drag:none}";(d.head||d.documentElement).appendChild(s);})();<\/script><script>(function(){window.addEventListener("click",function(e){if(e.defaultPrevented)return;var a=e.target&&e.target.closest?e.target.closest("a[href]"):null;if(!a)return;var h=a.getAttribute("href")||"";if(h.charAt(0)==="#"){e.preventDefault();var id=decodeURIComponent(h.slice(1));var el=id?document.getElementById(id):null;if(el)el.scrollIntoView({behavior:"smooth"});else window.scrollTo({top:0,behavior:"smooth"});}else if(/^(https?:|mailto:|tel:)/i.test(h)){e.preventDefault();window.open(a.href,"_blank","noopener");}else if(!/^javascript:/i.test(h)){e.preventDefault();}});})();<\/script>';
  var THUMB_INJECT = '<script>(function(){var d=document;if(d.__noSteal)return;d.__noSteal=1;function no(e){e.preventDefault();e.stopPropagation();return false}d.addEventListener("contextmenu",no,true);d.addEventListener("dragstart",function(e){var t=e.target;if(t&&t.nodeType===1&&!t.closest("[draggable=true]"))no(e)},true);d.addEventListener("selectstart",function(e){var t=e.target;t=t&&t.nodeType===3?t.parentNode:t;if(!(t&&t.closest&&t.closest("input,textarea,select,[contenteditable],[contenteditable=true],.copyable")))no(e)},true);d.addEventListener("keydown",function(e){var k=(e.key||"").toLowerCase(),c=e.ctrlKey||e.metaKey;if(k==="f12"||(c&&e.shiftKey&&(k==="i"||k==="j"||k==="c"))||(c&&(k==="u"||k==="s"))||(e.metaKey&&e.altKey&&(k==="i"||k==="j"||k==="u")))no(e)},true);var s=d.createElement("style");s.textContent="html,body{-webkit-touch-callout:none;-webkit-user-select:none;user-select:none}input,textarea,select,[contenteditable],.copyable{-webkit-user-select:text;user-select:text}img,svg,canvas,video,picture,a{-webkit-user-drag:none}";(d.head||d.documentElement).appendChild(s);})();<\/script><style>html,body{scrollbar-width:none!important}html::-webkit-scrollbar,body::-webkit-scrollbar{display:none!important}html{scroll-behavior:auto!important}</style>' +
    '<script>(function(){var on=false,dir=1,y=0,last=0,pause=900;function step(t){var dt=Math.min(50,t-(last||t));last=t;if(on){var max=Math.max(0,(document.scrollingElement||document.documentElement).scrollHeight-innerHeight);if(pause>0)pause-=dt;else{y+=dir*dt*.11;if(y>=max){y=max;dir=-1;pause=1400}else if(y<=0){y=0;dir=1;pause=1400}}window.scrollTo(0,y)}requestAnimationFrame(step)}requestAnimationFrame(step);addEventListener("message",function(e){var d=e.data||{};if(d.dz!=="scroll")return;on=!!d.on;if(!on&&d.reset){y=0;dir=1;pause=900;window.scrollTo(0,0)}})})();<\/script>';
  var PF_ASSETS = new URL('pf-assets/', document.baseURI).href;
  function prepareHtml(html, thumb) {
    var h = optimizeHtml(html).html.split('pf-assets/').join(PF_ASSETS), inj = thumb ? THUMB_INJECT : FRAME_INJECT;
    if (HEAD_RE.test(h)) return h.replace(HEAD_RE, function (m) { return m + inj; });
    return inj + h;
  }
  var safeJSON = function (v) { return JSON.stringify(v).replace(/</g, '\\u003c').replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029'); };
  var newId = function () { return 'p_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7); };
  var techList = function (s) { return String(s || '').split(/\s*[,/·|]\s*/).filter(Boolean); };

  /* ------------------------------------------------------------------
     Sections + modes (scroll / slides)
     ------------------------------------------------------------------ */
  var SECTIONS = [], IDS = [], mode = 'none', cur = 0, animating = false, heroInView = true;
  var edgeAt = 0, edgeDir = 0, wheelCool = 0;
  var TAB_MAP = { hero: 'hero', about: 'hero', skills: 'skills', work: 'work', apps: 'apps', design: 'design', process: 'design', contact: 'contact' };
  var visibleSet = {};

  function indexInView() {
    var y = innerHeight * 0.4, idx = 0;
    SECTIONS.forEach(function (s, i) { var r = s.getBoundingClientRect(); if (r.top <= y && r.bottom > y) idx = i; });
    return idx;
  }
  function modalOpen() { return Sheet.isOpen() || Viewer.isOpen || Lightbox.isOpen || Box3D.full; }
  function atEdge(sec, dir) {
    if (!sec) return true;
    return dir > 0 ? sec.scrollTop + sec.clientHeight >= sec.scrollHeight - 2 : sec.scrollTop <= 1;
  }
  function sectionActive(id) {
    if (mode === 'slides') return IDS[cur] === id;
    return !!visibleSet[id];
  }

  function setMode(m, opts) {
    opts = opts || {};
    var prev = mode, body = document.body;
    if (m === prev) return;
    if (m === 'slides') {
      var target = opts.target != null ? opts.target : (prev === 'scroll' ? indexInView() : 1);
      mode = 'slides';
      body.dataset.mode = 'slides';
      body.classList.remove('is-locked');
      root.classList.remove('smooth');
      window.scrollTo(0, 0);
      SECTIONS.forEach(function (s) { s.classList.remove('is-current', 'is-leaving'); s.scrollTop = 0; });
      edgeAt = 0; edgeDir = 0; wheelCool = 0;
      if (prev === 'none') {
        cur = 0; SECTIONS[0].classList.add('is-current');
        updateDeckUI();
        setTimeout(function () { goTo(target); }, 60);
      } else {
        cur = target; SECTIONS[cur].classList.add('is-current');
        onSlideEnter(SECTIONS[cur], null);
        updateDeckUI();
      }
      showSwipeHint();
    } else {
      var id = prev === 'slides' ? IDS[cur] : (opts.target != null ? IDS[opts.target] : 'about');
      mode = 'scroll';
      body.dataset.mode = 'scroll';
      body.classList.remove('is-locked', 'deck-end');
      animating = false;
      SECTIONS.forEach(function (s) {
        s.scrollTop = 0;
        var inner = $('.slide-inner', s);
        [s, inner].forEach(function (el) { if (el && el.getAnimations) el.getAnimations().forEach(function (a) { a.cancel(); }); });
        s.classList.remove('is-current', 'is-leaving');
      });
      Enter.arm();
      setTimeout(function () { Enter.check(); }, 90);
      if (prev === 'slides') {
        Reveal.showAll();
        Meters.set(true);
        Hook.set(1); Steps.locked = false; Steps.set(IDS.indexOf(id) > IDS.indexOf('process') ? Steps.n : 0);
        root.classList.remove('smooth');
        var sec = document.getElementById(id);
        window.scrollTo(0, id === 'hero' ? 0 : sec.offsetTop);
        setTimeout(function () { root.classList.add('smooth'); }, 50);
        Thumbs.refresh();
      } else {
        root.classList.add('smooth');
        var s2 = document.getElementById(id);
        window.scrollTo({ top: s2.offsetTop, behavior: reduced ? 'auto' : 'smooth' });
      }
    }
    updateModeSwitch();
    Nav.sync();
    requestAnimationFrame(function () { Nav.sync(); Tabs.layout(); });
  }

  function navigateTo(id) {
    var i = IDS.indexOf(id); if (i < 0) return;
    if (mode === 'none') { if (id === 'hero') return; setMode('scroll', { target: i }); return; }
    if (mode === 'slides') { goTo(i, true); return; }
    var sec = SECTIONS[i];
    window.scrollTo({ top: id === 'hero' ? 0 : sec.offsetTop, behavior: reduced ? 'auto' : 'smooth' });
  }

  function goTo(idx, force) {
    if (mode !== 'slides' || animating) return;
    if (!force && IDS[cur] === 'process' && idx === cur + 1 && Steps.el && !reduced && Steps.k < Steps.n) { Steps.advance(); return; }
    idx = clamp(idx, 0, SECTIONS.length - 1);
    if (idx === cur) return;
    var from = SECTIONS[cur], to = SECTIONS[idx], dir = idx > cur ? 1 : -1, prevSec = from;
    cur = idx;
    to.scrollTop = 0;
    edgeDir = -1; edgeAt = performance.now();
    wheelCool = performance.now() + (isMobile() ? 750 : 950) + 520;   // entrance anim + reveal settle
    updateDeckUI();
    onSlideEnter(to, prevSec);
    Nav.sync();
    if (reduced || !to.animate) {
      from.classList.remove('is-current'); to.classList.add('is-current');
      return;
    }
    animating = true;
    from.classList.add('is-leaving'); from.classList.remove('is-current'); to.classList.add('is-current');
    var inner = $('.slide-inner', to), horiz = isMobile();
    var dur = horiz ? 750 : 950, EIO = 'cubic-bezier(.87,0,.13,1)', EOUT = 'cubic-bezier(.16,1,.3,1)';
    var anims = [];
    if (horiz) {
      anims.push(to.animate([{ clipPath: dir > 0 ? 'inset(0% 0% 0% 100%)' : 'inset(0% 100% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)' }], { duration: dur, easing: EIO, fill: 'both' }));
      anims.push(from.animate([{ transform: 'translateX(0) scale(1)', opacity: 1 }, { transform: 'translateX(' + (-18 * dir) + '%) scale(.94)', opacity: .3 }], { duration: dur, easing: EIO, fill: 'both' }));
      if (inner) anims.push(inner.animate([{ transform: 'translateX(' + (60 * dir) + 'px)' }, { transform: 'none' }], { duration: 1000, delay: 180, easing: EOUT, fill: 'both' }));
    } else {
      anims.push(to.animate([{ clipPath: dir > 0 ? 'inset(100% 0% 0% 0%)' : 'inset(0% 0% 100% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)' }], { duration: dur, easing: EIO, fill: 'both' }));
      anims.push(from.animate([{ transform: 'translateY(0) scale(1)', opacity: 1 }, { transform: 'translateY(' + (-10 * dir) + '%) scale(.92)', opacity: .25 }], { duration: dur, easing: EIO, fill: 'both' }));
      if (inner) anims.push(inner.animate([{ transform: 'translateY(' + (110 * dir) + 'px)' }, { transform: 'none' }], { duration: 1200, delay: 220, easing: EOUT, fill: 'both' }));
    }
    var settle = function () {
      from.classList.remove('is-leaving');
      anims[0].cancel(); anims[1].cancel();
      animating = false;
    };
    Promise.all([anims[0].finished, anims[1].finished]).then(settle, settle);
    if (anims[2]) anims[2].finished.then(function () { anims[2].cancel(); }, function () {});
  }

  function onSlideEnter(sec, prevSec) {
    var id = sec.id, pid = prevSec ? prevSec.id : null;
    if (pid === 'skills') { Meters.set(false); }
    if (pid === 'work') Thumbs.unmountAll();
    Reveal.replay(sec);
    if (id === 'process') Steps.enterSlide(pid);
    setTimeout(function () {
      if (mode !== 'slides' || IDS[cur] !== id) return;
      if (id === 'about') { Hook.set(0); tween(1400, function (p) { Hook.set(p); }, ease.inOutCubic); }
      if (id === 'skills') Meters.set(true);

      if (id === 'work') Thumbs.mountAll();
      if (id === 'design') Design.layoutInk();
    }, 380);
  }

  function updateModeSwitch() {
    $$('[data-mode-btn]').forEach(function (b) { b.classList.toggle('on', b.dataset.modeBtn === mode); });
    var on = $('.mode-switch button.on'), ink = $('.ms-ink');
    if (on && ink) { ink.style.left = on.offsetLeft + 'px'; ink.style.width = on.offsetWidth + 'px'; ink.style.opacity = 1; }
    else if (ink) ink.style.opacity = 0;
  }

  /* deck UI */
  function buildDeckUI() {
    var rail = $('#deckRail'), stories = $('#deckStories');
    rail.innerHTML = SECTIONS.map(function (s, i) {
      return '<button type="button" data-slide="' + i + '" aria-label="Go to ' + esc(s.dataset.label) + '"><i></i><span>' + esc(s.dataset.label) + '</span></button>';
    }).join('');
    stories.innerHTML = SECTIONS.map(function () { return '<i></i>'; }).join('');
    $('#deckTotal').textContent = pad2(SECTIONS.length);
    rail.addEventListener('click', function (e) { var b = e.target.closest('[data-slide]'); if (b) goTo(+b.dataset.slide, true); });
    $('#deckPrev').addEventListener('click', function () { goTo(cur - 1); });
    $('#deckNext').addEventListener('click', function () { goTo(cur + 1); });
  }
  function updateDeckUI() {
    var n = SECTIONS.length;
    $('#deckProgress').style.width = (cur / (n - 1) * 100) + '%';
    $('#deckNum').textContent = pad2(cur + 1);
    $('#deckLabel').textContent = SECTIONS[cur].dataset.label;
    $$('#deckRail button').forEach(function (b, i) { b.classList.toggle('on', i === cur); });
    $$('#deckStories i').forEach(function (s, i) { s.classList.toggle('done', i < cur); s.classList.toggle('on', i === cur); });
    $('#deckPrev').disabled = cur === 0;
    $('#deckNext').disabled = cur === n - 1;
    updateDeckEnd();
  }
  /* on the last slide, once the footer is in view, the counter and arrows fade out so the footer is the true bottom */
  function updateDeckEnd() {
    var s = SECTIONS[cur], last = cur === SECTIONS.length - 1;
    var end = mode === 'slides' && last && s && (s.scrollHeight - s.clientHeight - s.scrollTop) < 160;
    document.body.classList.toggle('deck-end', !!end);
  }
  function showSwipeHint() {
    if (!isMobile() || ss.get('dafreta_swiped')) return;
    var h = $('#deckSwipeHint');
    setTimeout(function () { if (mode === 'slides') h.classList.add('show'); }, 1200);
    setTimeout(function () { h.classList.remove('show'); }, 5200);
  }

  function initDeckInput() {
    var lastWheel = 0, acc = 0;
    /* Track when the current slide's inner scroll reaches an edge. Wheel input that is still
       arriving from the same flick right after that moment is absorbed; a deliberate push past
       the edge (continuous or a fresh notch) then moves to the next slide exactly once. */
    SECTIONS.forEach(function (s) {
      s.addEventListener('scroll', function () {
        if (mode !== 'slides') { if (s.scrollTop) s.scrollTop = 0; return; }   // never leave a slide offset in scroll mode
        if (s !== SECTIONS[cur]) return;
        var d = s.scrollTop + s.clientHeight >= s.scrollHeight - 2 ? 1 : (s.scrollTop <= 1 ? -1 : 0);
        if (d !== edgeDir) { edgeDir = d; if (d) edgeAt = performance.now(); }
        updateDeckEnd();
      }, { passive: true });
    });
    window.addEventListener('wheel', function (e) {
      if (mode !== 'slides' || modalOpen()) return;
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      var now = performance.now(), dir = e.deltaY > 0 ? 1 : -1, sec = SECTIONS[cur];
      if (e.target && e.target.closest && e.target.closest('.sheet,.viewer,.lb,.box-full')) return;
      if (animating) { if (e.cancelable) e.preventDefault(); acc = 0; return; }   // no stray scrolling while slides move
      if (now >= wheelCool && Steps.slideWheel(e, now, dir)) { acc = 0; return; }
      if (now < wheelCool) { if (e.cancelable) e.preventDefault(); acc = 0; return; }   // landing: no scrolling into a still-settling slide
      if (now - lastWheel > 450) acc = 0;
      lastWheel = now;
      if (!atEdge(sec, dir)) { acc = 0; return; }
      var scrollable = sec.scrollHeight - sec.clientHeight > 4;
      if (scrollable && edgeDir === dir && now - edgeAt < 320) { acc = 0; return; }
      acc += Math.min(Math.abs(e.deltaY), 120);
      if (acc >= 60) {
        acc = 0;
        var target = clamp(cur + dir, 0, SECTIONS.length - 1);
        if (target === cur) return;
        goTo(target);
      }
    }, { passive: false });

    var ts = null;
    window.addEventListener('touchstart', function (e) {
      if (modalOpen() || e.touches.length > 1) { ts = null; return; }
      var t = e.touches[0], sec = SECTIONS[cur], tgt = e.target && e.target.closest ? e.target : document.body;
      ts = {
        x: t.clientX, y: t.clientY,
        up: atEdge(sec, -1), down: atEdge(sec, 1),
        inH: !!tgt.closest('.hscroll,.filters,.sphere,.sheet,.viewer,.lb,.tester,.box-canvas,.store-band,.apps.flyers')
      };
    }, { passive: true });
    window.addEventListener('touchend', function (e) {
      if (!ts) return;
      var t = e.changedTouches[0], dx = t.clientX - ts.x, dy = t.clientY - ts.y, s = ts; ts = null;
      if (mode === 'none') return;
      if (mode !== 'slides' || animating || modalOpen()) return;
      if (isMobile()) {
        if (s.inH) return;
        if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.4) {
          ss.set('dafreta_swiped', '1'); $('#deckSwipeHint').classList.remove('show');
          goTo(cur + (dx < 0 ? 1 : -1));
        }
      } else if (Math.abs(dy) > 60 && Math.abs(dy) > Math.abs(dx) * 1.4) {
        var dir = dy < 0 ? 1 : -1, sec = SECTIONS[cur];
        if ((dir > 0 && s.down && atEdge(sec, 1)) || (dir < 0 && s.up && atEdge(sec, -1))) goTo(cur + dir);
      }
    }, { passive: true });

    document.addEventListener('keydown', function (e) {
      if (e.target.closest && e.target.closest('input,textarea,select,[contenteditable]')) return;
      if (Box3D.full) { if (e.key === 'Escape') Box3D.closeFull(); return; }
      if (Lightbox.isOpen) { Lightbox.onKey(e); return; }
      if (Viewer.isOpen) { Viewer.onKey(e); return; }
      if (Sheet.isOpen()) { if (e.key === 'Escape') Sheet.close(); return; }
      if (mode === 'none') {
        var onControl = e.target.closest && e.target.closest('button,a');
        if (['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Home', 'End'].indexOf(e.key) > -1 || (e.key === ' ' && !onControl)) e.preventDefault();
        return;
      }
      if (mode !== 'slides') return;
      var sec = SECTIONS[cur], k = e.key;
      var next = k === 'PageDown' || k === 'ArrowRight' || ((k === 'ArrowDown' || (k === ' ' && !e.shiftKey)) && atEdge(sec, 1));
      var prev = k === 'PageUp' || k === 'ArrowLeft' || ((k === 'ArrowUp' || (k === ' ' && e.shiftKey)) && atEdge(sec, -1));
      if (next) { e.preventDefault(); goTo(cur + 1); }
      else if (prev) { e.preventDefault(); goTo(cur - 1); }
      else if (k === 'ArrowDown' || k === 'ArrowUp' || k === ' ') { e.preventDefault(); sec.scrollBy({ top: (k === 'ArrowUp' || e.shiftKey ? -1 : 1) * 160, behavior: 'smooth' }); }
      else if (k === 'Home') { e.preventDefault(); goTo(0); }
      else if (k === 'End') { e.preventDefault(); goTo(SECTIONS.length - 1); }
    });
  }

  /* ------------------------------------------------------------------
     Nav sync (active section, light/dark theme, tab bar)
     ------------------------------------------------------------------ */
  var Nav = {
    sync: function () {
      if (!SECTIONS.length) return;
      var activeIdx, themeIdx;
      if (mode === 'slides') { activeIdx = themeIdx = cur; }
      else {
        activeIdx = indexInView();
        var probe = isMobile() ? 30 : 40; themeIdx = 0;
        SECTIONS.forEach(function (s, i) { var r = s.getBoundingClientRect(); if (r.top <= probe && r.bottom > probe) themeIdx = i; });
      }
      var aSec = SECTIONS[activeIdx], tSec = SECTIONS[themeIdx];
      document.body.dataset.navTheme = tSec.dataset.theme || 'dark';
      var aid = aSec.id;
      var links = $$('#topnavLinks a'), ink = $('#navInk'), on = null;
      links.forEach(function (a) { var m = a.dataset.goto === aid; a.classList.toggle('on', m); if (m) on = a; });
      if (on) { ink.style.left = on.offsetLeft + 'px'; ink.style.width = on.offsetWidth + 'px'; ink.style.opacity = 1; }
      else ink.style.opacity = 0;
      Tabs.set(TAB_MAP[aid] || 'hero');
      $('#appbarIdx').textContent = pad2(activeIdx + 1);
      $('#appbarTitle').textContent = aSec.dataset.label;
    }
  };
  var Tabs = {
    current: 'hero',
    set: function (id) { this.current = id; this.layout(); },
    layout: function () {
      var btns = $$('#tabbar [data-tab]'), ink = $('#tabInk'), self = this, b = null;
      btns.forEach(function (x) { var m = x.dataset.tab === self.current; x.classList.toggle('on', m); if (m) b = x; });
      if (b && ink) { ink.style.width = b.offsetWidth + 'px'; ink.style.transform = 'translateX(' + (b.offsetLeft - 6) + 'px)'; }
    },
    init: function () {
      $('#tabbar').addEventListener('click', function (e) {
        var b = e.target.closest('[data-tab]'); if (!b) return;
        if (navigator.vibrate) try { navigator.vibrate(8); } catch (x) {}
        navigateTo(b.dataset.tab);
      });
    }
  };

  /* ------------------------------------------------------------------
     Reveal-on-scroll, split headings, hook words, timeline, meters
     ------------------------------------------------------------------ */
  var REVEAL_SEL = '[data-reveal],[data-reveal-group],[data-split]';
  function splitInto(el, cls) {
    el.classList.add('is-split');
    var i = 0;
    (function walk(node, inGrad) {
      Array.prototype.slice.call(node.childNodes).forEach(function (n) {
        if (n.nodeType === 3) {
          var frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(function (pt) {
            if (!pt) return;
            if (/^\s+$/.test(pt)) { frag.appendChild(document.createTextNode(pt)); return; }
            if (cls === 'hw') {
              var w = document.createElement('span');
              w.className = 'hw' + (inGrad ? ' g' : '');
              w.textContent = pt; frag.appendChild(w);
            } else {
              var o = document.createElement('span'), inner = document.createElement('span');
              o.className = 'sw'; inner.className = 'swi' + (inGrad ? ' g' : '');
              inner.style.setProperty('--i', i++); inner.textContent = pt;
              o.appendChild(inner); frag.appendChild(o);
            }
          });
          n.parentNode.replaceChild(frag, n);
        } else if (n.nodeType === 1) walk(n, inGrad || n.classList.contains('grad'));
      });
    })(el, false);
  }
  var Reveal = {
    init: function () {
      var self = this;
      root.classList.add('anim');
      $$('[data-split]').forEach(function (el) { splitInto(el, 'sw'); });
      $$('[data-reveal-group]').forEach(this.stagger);
      this.io = new IntersectionObserver(function (es) {
        es.forEach(function (en) { if (en.isIntersecting && mode !== 'slides') en.target.classList.add('in'); });
      }, { rootMargin: '0px 0px -10% 0px', threshold: 0.01 });
      $$(REVEAL_SEL).forEach(function (el) { self.io.observe(el); });
    },
    stagger: function (g) { Array.prototype.slice.call(g.children).forEach(function (c, i) { c.style.setProperty('--d', Math.min(i, 8) * 90 + 'ms'); }); },
    replay: function (sec) {
      var els = $$(REVEAL_SEL, sec);
      els.forEach(function (e) { e.classList.remove('in'); });
      void sec.offsetWidth;
      setTimeout(function () { els.forEach(function (e) { e.classList.add('in'); }); }, 260);
    },
    showAll: function () { $$(REVEAL_SEL).forEach(function (e) { e.classList.add('in'); }); }
  };

  var Hook = {
    el: null, words: [], last: -1,
    init: function () { this.el = $('#hook'); if (!this.el) return; splitInto(this.el, 'hw'); this.words = $$('.hw', this.el); },
    set: function (p) {
      var n = Math.round(p * this.words.length);
      if (n === this.last) return; this.last = n;
      this.words.forEach(function (w, i) { w.classList.toggle('lit', i < n); });
    },
    fromScroll: function () {
      if (!this.el) return;
      var r = this.el.getBoundingClientRect(), vh = innerHeight;
      this.set(clamp((vh * 0.88 - r.top) / (vh * 0.42), 0, 1));
    }
  };

  var Timeline = {
    el: null, steps: [],
    init: function () { this.el = $('#timeline'); this.steps = $$('.tl-step', this.el); },
    set: function (p) {
      if (!this.el) return;
      this.el.style.setProperty('--tl', p.toFixed(4));
      var n = this.steps.length;
      this.steps.forEach(function (s, i) { s.classList.toggle('on', p >= (i / (n - 1)) - 0.02); });
    },
    fromScroll: function () {
      if (!this.el) return;
      var r = this.el.getBoundingClientRect(), vh = innerHeight;
      var p = isMobile() ? (vh * 0.7 - r.top) / r.height : (vh * 0.82 - r.top) / (vh * 0.4);
      this.set(clamp(p, 0, 1));
    }
  };


  /* My Process: the section holds while each scroll reveals the next step (1 → 5) */
  var Steps = {
    k: 0, n: 0, locked: false, cool: 0, last: 0, lastStep: 0, acc: 0, fresh: true,
    init: function () {
      this.el = $('#timeline'); this.sec = $('#process'); if (!this.el) return;
      this.steps = $$('.tl-step', this.el); this.n = this.steps.length;
      this.sec.classList.add('steps-ready');
      this.set(reduced ? this.n : 0);
      var self = this;
      window.addEventListener('wheel', function (e) { self.onWheel(e); }, { passive: false });
      window.addEventListener('scroll', function () { self.onScroll(); }, { passive: true });
      window.addEventListener('keydown', function (e) { self.onKey(e); }, true);
      var ty = null;
      window.addEventListener('touchstart', function (e) { ty = e.touches.length === 1 ? e.touches[0].clientY : null; }, { passive: true });
      window.addEventListener('touchmove', function (e) { if (self.locked && mode === 'scroll' && e.cancelable) e.preventDefault(); }, { passive: false });
      window.addEventListener('touchend', function (e) {
        if (ty === null || mode !== 'scroll' || !self.locked) return;
        var dy = ty - e.changedTouches[0].clientY; ty = null;
        if (dy > 40) self.advance(); else if (dy < -40) self.release();
      }, { passive: true });
    },
    set: function (k, pop) {
      if (!this.el) return;
      k = clamp(k, 0, this.n); this.k = k;
      this.el.style.setProperty('--tl', k <= 1 ? 0 : ((k - 1) / (this.n - 1)).toFixed(4));
      this.steps.forEach(function (s, i) {
        var on = i < k;
        if (on && pop && !s.classList.contains('on')) { s.classList.remove('pop'); void s.offsetWidth; s.classList.add('pop'); }
        s.classList.toggle('on', on);
      });
      this.sec.classList.toggle('steps-done', k >= this.n);
    },
    advance: function () {
      var now = performance.now();
      if (this.k < this.n) { this.set(this.k + 1, true); this.lastStep = now; this.cool = now + 420; }
      else this.release();
    },
    release: function () { this.locked = false; },
    live: function () { return !reduced && this.el && this.k < this.n && !modalOpen(); },
    /* where the heading + timeline block should sit while held */
    target: function () {
      var head = $('.sec-head', this.sec), hint = $('.tl-hint', this.sec) || this.el;
      var top = head.getBoundingClientRect().top, bottom = hint.getBoundingClientRect().bottom;
      var mob = isMobile(), insetT = mob ? 78 : 96, insetB = mob ? 96 : 28, avail = innerHeight - insetT - insetB, bh = bottom - top;
      var want = insetT + Math.max(0, (avail - bh) / 2);
      return { top: top, delta: top - want };
    },
    hold: function () {
      var t = this.target();
      this.locked = true;
      if (Math.abs(t.delta) > 2) window.scrollTo({ top: window.scrollY + t.delta, behavior: reduced ? 'auto' : 'smooth' });
    },
    /* a gesture = a burst of wheel input; each new gesture (or ~1s of steady spinning) moves one step */
    gesture: function (now, dy) {
      if (now - this.last > 260) { this.fresh = true; this.acc = 0; }
      this.last = now;
      if (now < this.cool) return false;
      if (!this.fresh && now - this.lastStep < 950) return false;
      this.acc += Math.min(Math.abs(dy), 120);
      if (this.acc < 40) return false;
      this.acc = 0; this.fresh = false;
      return true;
    },
    onWheel: function (e) {
      if (mode !== 'scroll' || !this.el || reduced || modalOpen()) return;
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      var now = performance.now(), down = e.deltaY > 0;
      if (this.locked) {
        if (!down) { this.release(); return; }
        if (this.k >= this.n) {
          // finished: let the page go once this gesture has ended
          if (now - this.last > 260 || now - this.lastStep > 900) { this.release(); return; }
          this.last = now; if (e.cancelable) e.preventDefault(); return;
        }
        if (e.cancelable) e.preventDefault();
        if (this.gesture(now, e.deltaY)) this.advance();
        return;
      }
      if (!down || this.k >= this.n) return;
      var r = this.sec.getBoundingClientRect(), t = this.target();
      if (t.delta <= 140 && r.bottom > innerHeight * 0.35) {
        if (e.cancelable) e.preventDefault();
        this.hold(); this.fresh = false; this.last = now; this.acc = 0;
        if (this.k === 0) this.advance();
      }
    },
    onScroll: function () {
      if (mode !== 'scroll' || !this.el || reduced) return;
      var r = this.sec.getBoundingClientRect(), y = window.scrollY, down = y > (this.y || 0); this.y = y;
      if (this.locked) {
        // momentum or a stray scroll moved the held section: settle it back into place
        var tt = this.target();
        if (Math.abs(tt.delta) > 30) { clearTimeout(this.reT); var self = this; this.reT = setTimeout(function () { if (self.locked) self.hold(); }, 120); }
        return;
      }
      if (!this.locked) {
        if (r.top > innerHeight && this.k > 0) this.set(0);                 // above the section again: replay next time
        else if (r.bottom < innerHeight * 0.25 && this.k < this.n) this.set(this.n);   // already past it
        else if (down && this.k < this.n && r.bottom > innerHeight * 0.35 && this.target().delta < -12) {
          this.hold(); this.last = performance.now(); this.fresh = false;     // scrollbar / keyboard / flick overshoot
          if (this.k === 0) this.advance();
        }
      }
    },
    onKey: function (e) {
      if (mode !== 'scroll' || !this.locked) return;
      if (e.target.closest && e.target.closest('input,textarea,select,[contenteditable]')) return;
      var k = e.key;
      if (k === 'ArrowDown' || k === 'PageDown' || (k === ' ' && !e.shiftKey)) { e.preventDefault(); e.stopPropagation(); if (performance.now() >= this.cool) this.advance(); }
      else if (k === 'ArrowUp' || k === 'PageUp') this.release();
    },
    /* slides mode */
    enterSlide: function (pid) {
      var from = pid ? IDS.indexOf(pid) : -1, me = IDS.indexOf('process');
      this.locked = false;
      this.set(reduced || from > me ? this.n : 0);
    },
    slideWheel: function (e, now, dir) {
      if (!this.el || reduced || IDS[cur] !== 'process' || dir < 0) return false;
      var justDone = this.k >= this.n && now - this.lastStep < 800;
      if (this.k >= this.n && !justDone) return false;
      if (e.cancelable) e.preventDefault();
      if (this.k < this.n && this.gesture(now, e.deltaY)) this.advance();
      else if (justDone) this.last = now;
      return true;
    }
  };

  var Meters = {
    on: false,
    set: function (on) {
      if (on === this.on) return; this.on = on;
      $('#skills').classList.toggle('meters-on', on);
      $$('#skills [data-count]').forEach(function (b) {
        var target = +b.dataset.count;
        if (!on) { b.textContent = '0%'; return; }
        if (reduced) { b.textContent = target + '%'; return; }
        tween(1400, function (p) { b.textContent = Math.round(target * p) + '%'; }, ease.outCubic);
      });
    }
  };

  /* ------------------------------------------------------------------
     Pointer effects: 3D tilt cards, magnetic buttons, cursor ring
     ------------------------------------------------------------------ */
  var Tilt = {
    bind: function (el) {
      if (!finePointer || reduced || el._tilt) return; el._tilt = true;
      var max = el.offsetWidth > 420 ? 4 : 7;
      el.addEventListener('pointermove', function (e) {
        var r = el.getBoundingClientRect(), px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
        el.classList.add('is-tilting');
        el.style.setProperty('--ry', ((px - .5) * max * 2).toFixed(2) + 'deg');
        el.style.setProperty('--rx', ((.5 - py) * max * 1.6).toFixed(2) + 'deg');
        el.style.setProperty('--mx', (px * 100).toFixed(1) + '%');
        el.style.setProperty('--my', (py * 100).toFixed(1) + '%');
      });
      el.addEventListener('pointerleave', function () {
        el.classList.remove('is-tilting');
        el.style.setProperty('--rx', '0deg'); el.style.setProperty('--ry', '0deg');
      });
    }
  };
  function initMagnetic() {
    if (!finePointer || reduced) return;
    $$('.magnetic').forEach(function (el) {
      el.addEventListener('pointermove', function (e) {
        var r = el.getBoundingClientRect();
        el.style.translate = ((e.clientX - r.left - r.width / 2) * .22).toFixed(1) + 'px ' + ((e.clientY - r.top - r.height / 2) * .32).toFixed(1) + 'px';
      });
      el.addEventListener('pointerleave', function () { el.style.translate = '0px 0px'; });
    });
  }
  function initCursor() {
    if (!finePointer || reduced) return;
    var c = $('#cursor'), ring = $('.cursor-ring', c);
    document.body.classList.add('has-cursor');
    var mx = -100, my = -100, x = -100, y = -100;
    window.addEventListener('pointermove', function (e) { mx = e.clientX; my = e.clientY; c.classList.remove('is-hidden'); c.classList.toggle('is-away', !(e.target && e.target.closest && e.target.closest('#hero'))); }, { passive: true });
    document.addEventListener('pointerleave', function () { c.classList.add('is-hidden'); });
    document.addEventListener('mouseover', function (e) {
      var t = e.target.closest && e.target.closest('a,button,[data-cursor],.work-card,input,select,textarea,label,.sphere,[data-open]');
      c.classList.toggle('is-hover', !!t);
    });
    (function loop() {
      x += (mx - x) * .2; y += (my - y) * .2;
      ring.style.transform = 'translate3d(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px,0)';
      c.classList.toggle('is-hidden', Viewer.isOpen);
      requestAnimationFrame(loop);
    })();
  }

  /* ------------------------------------------------------------------
     Horizontal scroller dots (mobile carousels)
     ------------------------------------------------------------------ */
  function initHScrollDots() {
    $$('.hscroll-dots[data-for]').forEach(function (dots) {
      var track = document.getElementById(dots.dataset.for); if (!track) return;
      var kids = Array.prototype.slice.call(track.children);
      dots.innerHTML = kids.map(function () { return '<i></i>'; }).join('');
      var ds = $$('i', dots);
      var upd = function () {
        var best = 0, bd = 1e9, sl = track.scrollLeft;
        kids.forEach(function (k, i) { var d = Math.abs(k.offsetLeft - track.offsetLeft - sl - 18); if (d < bd) { bd = d; best = i; } });
        ds.forEach(function (d, i) { d.classList.toggle('on', i === best); });
      };
      track.addEventListener('scroll', function () { requestAnimationFrame(upd); }, { passive: true });
      upd();
    });
  }

  /* ------------------------------------------------------------------
     3D tag sphere (skills)
     ------------------------------------------------------------------ */
  var Sphere = {
    words: ['WordPress', 'Elementor', 'WooCommerce', 'Shopify', 'Kajabi', 'HTML5', 'CSS3', 'JavaScript', 'PHP', 'AJAX', 'JSON', 'WebGL', 'Zapier', 'Make.com', 'Kit', 'GTM', 'GA4', 'Meta Pixel', 'Technical SEO', 'WebP', 'UI / UX', 'ARIA', 'Photoshop', 'Canva'],
    init: function () {
      var el = $('#sphere'); if (!el) return;
      this.el = el;
      var n = this.words.length, self = this;
      this.pts = this.words.map(function (w, i) {
        var y = 1 - (i / (n - 1)) * 2, r = Math.sqrt(1 - y * y), th = Math.PI * (3 - Math.sqrt(5)) * i;
        var s = document.createElement('span');
        s.textContent = w; if (i % 4 === 1) s.className = 'hot';
        el.appendChild(s);
        return { x: Math.cos(th) * r, y: y, z: Math.sin(th) * r, el: s };
      });
      this.vx = 0.004; this.vy = 0.0015; this.tx = 0.004; this.ty = 0.0015;
      var dragging = false, lx = 0, ly = 0;
      el.addEventListener('pointerdown', function (e) { dragging = true; lx = e.clientX; ly = e.clientY; try { el.setPointerCapture(e.pointerId); } catch (x) {} });
      el.addEventListener('pointermove', function (e) {
        if (dragging) {
          self.vx = (e.clientX - lx) * 0.004; self.vy = (e.clientY - ly) * 0.004; lx = e.clientX; ly = e.clientY;
        } else if (finePointer) {
          var r = el.getBoundingClientRect();
          self.tx = ((e.clientX - r.left) / r.width - .5) * 0.02; self.ty = ((e.clientY - r.top) / r.height - .5) * 0.02;
        }
      });
      var stop = function () { dragging = false; };
      el.addEventListener('pointerup', stop); el.addEventListener('pointercancel', stop);
      el.addEventListener('pointerleave', function () { self.tx = 0.004; self.ty = 0.0015; });
      this.layout(); window.addEventListener('resize', debounce(function () { self.layout(); }, 150));
      this.render();
      var loop = function () {
        if (sectionActive('skills') && !document.hidden) { self.step(); self.render(); }
        requestAnimationFrame(loop);
      };
      requestAnimationFrame(loop);
    },
    layout: function () { this.R = Math.min(this.el.clientWidth, this.el.clientHeight) * (isMobile() ? 0.42 : 0.38); },
    step: function () {
      this.vx += (this.tx - this.vx) * 0.04; this.vy += (this.ty - this.vy) * 0.04;
      var ay = reduced ? 0 : this.vx, ax = reduced ? 0 : this.vy;
      var cy = Math.cos(ay), sy = Math.sin(ay), cx = Math.cos(ax), sx = Math.sin(ax);
      this.pts.forEach(function (p) {
        var x = p.x * cy + p.z * sy, z = -p.x * sy + p.z * cy;
        var y = p.y * cx - z * sx; z = p.y * sx + z * cx;
        p.x = x; p.y = y; p.z = z;
      });
    },
    render: function () {
      var R = this.R;
      this.pts.forEach(function (p) {
        var depth = (p.z + 1) / 2, sc = 0.55 + depth * 0.6;
        p.el.style.transform = 'translate(-50%,-50%) translate3d(' + (p.x * R).toFixed(1) + 'px,' + (p.y * R).toFixed(1) + 'px,0) scale(' + sc.toFixed(3) + ')';
        p.el.style.opacity = (0.18 + depth * 0.82).toFixed(2);
        p.el.style.zIndex = Math.round(depth * 100);
        p.el.style.filter = depth < .35 ? 'blur(' + ((0.35 - depth) * 4).toFixed(1) + 'px)' : 'none';
      });
    }
  };

  /* ------------------------------------------------------------------
     HERO — hand-written WebGL: morphing iridescent orb, wireframe shell,
     orbit rings with satellites, twinkling particle field. No libraries.
     ------------------------------------------------------------------ */
  var NOISE_GLSL = [
    'vec3 mod289(vec3 x){return x-floor(x*(1.0/289.0))*289.0;}',
    'vec4 mod289(vec4 x){return x-floor(x*(1.0/289.0))*289.0;}',
    'vec4 permute(vec4 x){return mod289(((x*34.0)+1.0)*x);}',
    'vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-0.85373472095314*r;}',
    'float snoise(vec3 v){',
    ' const vec2 C=vec2(1.0/6.0,1.0/3.0); const vec4 D=vec4(0.0,0.5,1.0,2.0);',
    ' vec3 i=floor(v+dot(v,C.yyy)); vec3 x0=v-i+dot(i,C.xxx);',
    ' vec3 g=step(x0.yzx,x0.xyz); vec3 l=1.0-g; vec3 i1=min(g.xyz,l.zxy); vec3 i2=max(g.xyz,l.zxy);',
    ' vec3 x1=x0-i1+C.xxx; vec3 x2=x0-i2+C.yyy; vec3 x3=x0-D.yyy;',
    ' i=mod289(i);',
    ' vec4 p=permute(permute(permute(i.z+vec4(0.0,i1.z,i2.z,1.0))+i.y+vec4(0.0,i1.y,i2.y,1.0))+i.x+vec4(0.0,i1.x,i2.x,1.0));',
    ' float n_=0.142857142857; vec3 ns=n_*D.wyz-D.xzx;',
    ' vec4 j=p-49.0*floor(p*ns.z*ns.z); vec4 x_=floor(j*ns.z); vec4 y_=floor(j-7.0*x_);',
    ' vec4 x=x_*ns.x+ns.yyyy; vec4 y=y_*ns.x+ns.yyyy; vec4 h=1.0-abs(x)-abs(y);',
    ' vec4 b0=vec4(x.xy,y.xy); vec4 b1=vec4(x.zw,y.zw);',
    ' vec4 s0=floor(b0)*2.0+1.0; vec4 s1=floor(b1)*2.0+1.0; vec4 sh=-step(h,vec4(0.0));',
    ' vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy; vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;',
    ' vec3 p0=vec3(a0.xy,h.x); vec3 p1=vec3(a0.zw,h.y); vec3 p2=vec3(a1.xy,h.z); vec3 p3=vec3(a1.zw,h.w);',
    ' vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));',
    ' p0*=norm.x; p1*=norm.y; p2*=norm.z; p3*=norm.w;',
    ' vec4 m=max(0.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.0); m=m*m;',
    ' return 42.0*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));',
    '}'
  ].join('\n');

  var ORB_VS = [
    'attribute vec3 aDir;',
    'uniform mat4 uProj; uniform mat4 uView; uniform mat4 uModel;',
    'uniform float uTime; uniform float uAmp; uniform float uFreq;',
    'varying vec3 vN; varying vec3 vPos; varying float vNoise;',
    NOISE_GLSL,
    'float disp(vec3 d, out float n1){',
    ' n1=snoise(d*uFreq+vec3(uTime*0.22,uTime*0.15,uTime*0.11));',
    ' float n2=snoise(d*uFreq*2.4-vec3(uTime*0.25))*0.32;',
    ' return (n1+n2)*uAmp;',
    '}',
    'vec3 P(vec3 d){ float n; return d*(1.75+disp(d,n)); }',
    'void main(){',
    ' vec3 d=normalize(aDir);',
    ' float n; vec3 p=d*(1.75+disp(d,n));',
    ' vec3 up=abs(d.y)<0.99?vec3(0.0,1.0,0.0):vec3(1.0,0.0,0.0);',
    ' vec3 tg=normalize(cross(d,up)); vec3 bt=cross(d,tg);',
    ' vec3 p1=P(normalize(d+tg*0.015)); vec3 p2=P(normalize(d+bt*0.015));',
    ' vec3 nrm=normalize(cross(p1-p,p2-p));',
    ' if(dot(nrm,d)<0.0) nrm=-nrm;',
    ' mat4 mv=uView*uModel;',
    ' vec4 q=mv*vec4(p,1.0);',
    ' vPos=q.xyz; vN=normalize((mv*vec4(nrm,0.0)).xyz); vNoise=n;',
    ' gl_Position=uProj*q;',
    '}'
  ].join('\n');

  var ORB_FS = [
    '#ifdef GL_FRAGMENT_PRECISION_HIGH',
    'precision highp float;',
    '#else',
    'precision mediump float;',
    '#endif',
    'uniform float uTime; uniform vec3 uC1; uniform vec3 uC2; uniform vec3 uC3; uniform vec3 uDeep;',
    'varying vec3 vN; varying vec3 vPos; varying float vNoise;',
    'void main(){',
    ' vec3 N=normalize(vN); vec3 V=normalize(-vPos);',
    ' float fres=pow(1.0-clamp(dot(N,V),0.0,1.0),2.2);',
    ' float t=smoothstep(-0.65,0.9,vNoise);',
    ' vec3 col=mix(uDeep,uC1,t);',
    ' col=mix(col,uC2,smoothstep(0.25,1.0,fres)*0.85);',
    ' float bands=sin(vNoise*10.0+uTime*0.7)*0.5+0.5;',
    ' col+=uC3*pow(bands,10.0)*0.22;',
    ' col+=uC3*pow(fres,3.5)*0.9;',
    ' vec3 L=normalize(vec3(-0.5,0.7,0.6));',
    ' col+=vec3(0.06,0.07,0.16)*max(dot(N,L),0.0);',
    ' float spec=pow(max(dot(reflect(-L,N),V),0.0),28.0);',
    ' col+=vec3(0.75,0.8,1.0)*spec*0.6;',
    ' gl_FragColor=vec4(col,1.0);',
    '}'
  ].join('\n');

  var LINE_VS = 'attribute vec3 aPos; uniform mat4 uProj; uniform mat4 uView; uniform mat4 uModel; void main(){ gl_Position=uProj*uView*uModel*vec4(aPos,1.0); }';
  var LINE_FS = 'precision mediump float; uniform vec3 uColor; uniform float uAlpha; void main(){ gl_FragColor=vec4(uColor,uAlpha); }';
  var PT_VS = [
    'attribute vec3 aPos; attribute vec3 aCol; attribute float aSize;',
    'uniform mat4 uProj; uniform mat4 uView; uniform mat4 uModel; uniform float uPx; uniform float uTime;',
    'varying vec3 vCol; varying float vTw;',
    'void main(){',
    ' vec4 mv=uView*uModel*vec4(aPos,1.0);',
    ' gl_Position=uProj*mv;',
    ' vTw=0.6+0.4*sin(uTime*1.6+aPos.x*3.1+aPos.y*1.7+aPos.z*2.3);',
    ' gl_PointSize=max(1.0,aSize*uPx/-mv.z);',
    ' vCol=aCol;',
    '}'
  ].join('\n');
  var PT_FS = 'precision mediump float; varying vec3 vCol; varying float vTw; uniform float uAlpha; void main(){ vec2 c=gl_PointCoord-0.5; float a=smoothstep(0.5,0.0,length(c)); gl_FragColor=vec4(vCol,a*a*uAlpha*vTw); }';

  /* tiny column-major mat4 helpers */
  var M4 = {
    id: function () { var m = new Float32Array(16); m[0] = m[5] = m[10] = m[15] = 1; return m; },
    mul: function () {
      var out = arguments[0];
      for (var n = 1; n < arguments.length; n++) {
        var a = out, b = arguments[n], o = new Float32Array(16);
        for (var c = 0; c < 4; c++) for (var r = 0; r < 4; r++) {
          o[c * 4 + r] = a[r] * b[c * 4] + a[4 + r] * b[c * 4 + 1] + a[8 + r] * b[c * 4 + 2] + a[12 + r] * b[c * 4 + 3];
        }
        out = o;
      }
      return out;
    },
    persp: function (fovy, asp, n, f) { var t = 1 / Math.tan(fovy / 2), m = new Float32Array(16); m[0] = t / asp; m[5] = t; m[10] = (f + n) / (n - f); m[11] = -1; m[14] = 2 * f * n / (n - f); return m; },
    t: function (x, y, z) { var m = M4.id(); m[12] = x; m[13] = y; m[14] = z; return m; },
    s: function (s) { var m = M4.id(); m[0] = m[5] = m[10] = s; return m; },
    rx: function (a) { var c = Math.cos(a), s = Math.sin(a), m = M4.id(); m[5] = c; m[6] = s; m[9] = -s; m[10] = c; return m; },
    ry: function (a) { var c = Math.cos(a), s = Math.sin(a), m = M4.id(); m[0] = c; m[2] = -s; m[8] = s; m[10] = c; return m; },
    rz: function (a) { var c = Math.cos(a), s = Math.sin(a), m = M4.id(); m[0] = c; m[1] = s; m[4] = -s; m[5] = c; return m; }
  };

  function icosphere(level) {
    var t = (1 + Math.sqrt(5)) / 2, v = [], f;
    var nrm = function (p) { var l = Math.hypot(p[0], p[1], p[2]); return [p[0] / l, p[1] / l, p[2] / l]; };
    [[-1, t, 0], [1, t, 0], [-1, -t, 0], [1, -t, 0], [0, -1, t], [0, 1, t], [0, -1, -t], [0, 1, -t], [t, 0, -1], [t, 0, 1], [-t, 0, -1], [-t, 0, 1]].forEach(function (p) { v.push(nrm(p)); });
    f = [[0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11], [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8], [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9], [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1]];
    for (var l = 0; l < level; l++) {
      var cache = new Map(), nf = [];
      var mid = function (a, b) {
        var k = a < b ? a * 100000 + b : b * 100000 + a;
        var hit = cache.get(k); if (hit !== undefined) return hit;
        v.push(nrm([(v[a][0] + v[b][0]) / 2, (v[a][1] + v[b][1]) / 2, (v[a][2] + v[b][2]) / 2]));
        cache.set(k, v.length - 1); return v.length - 1;
      };
      for (var i = 0; i < f.length; i++) {
        var tri = f[i], a = mid(tri[0], tri[1]), b = mid(tri[1], tri[2]), c = mid(tri[2], tri[0]);
        nf.push([tri[0], a, c], [tri[1], b, a], [tri[2], c, b], [a, b, c]);
      }
      f = nf;
    }
    return { v: v, f: f };
  }

  var Hero3D = {
    ok: false, intro: 0, scrollP: 0,
    init: function () {
      var host = $('#heroCanvas'), self = this, mob = isMobile();
      var canvas = document.createElement('canvas');
      var gl = null;
      try { gl = canvas.getContext('webgl', { antialias: !mob, alpha: true, premultipliedAlpha: true, powerPreference: 'high-performance' }) || canvas.getContext('experimental-webgl'); } catch (e) {}
      if (!gl) { root.classList.add('no-webgl'); return; }

      var compile = function (type, src) {
        var s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s);
        if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
        return s;
      };
      var program = function (vs, fs) {
        var p = gl.createProgram();
        gl.attachShader(p, compile(gl.VERTEX_SHADER, vs)); gl.attachShader(p, compile(gl.FRAGMENT_SHADER, fs));
        gl.linkProgram(p);
        if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
        var u = {}, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS);
        for (var i = 0; i < n; i++) { var info = gl.getActiveUniform(p, i); u[info.name] = gl.getUniformLocation(p, info.name); }
        return { p: p, u: u, a: function (name) { return gl.getAttribLocation(p, name); } };
      };
      var buffer = function (data, target) {
        var b = gl.createBuffer(); gl.bindBuffer(target || gl.ARRAY_BUFFER, b);
        gl.bufferData(target || gl.ARRAY_BUFFER, data, gl.STATIC_DRAW); return b;
      };

      var orbP, lineP, ptP;
      try { orbP = program(ORB_VS, ORB_FS); lineP = program(LINE_VS, LINE_FS); ptP = program(PT_VS, PT_FS); }
      catch (e) { if (window.console) console.warn('Hero WebGL disabled:', e.message); root.classList.add('no-webgl'); return; }
      host.appendChild(canvas);

      // orb geometry
      var sph = icosphere(mob ? 5 : 6);
      var dirs = new Float32Array(sph.v.length * 3), idx = new Uint16Array(sph.f.length * 3);
      sph.v.forEach(function (p, i) { dirs[i * 3] = p[0]; dirs[i * 3 + 1] = p[1]; dirs[i * 3 + 2] = p[2]; });
      sph.f.forEach(function (t, i) { idx[i * 3] = t[0]; idx[i * 3 + 1] = t[1]; idx[i * 3 + 2] = t[2]; });
      var orbBuf = buffer(dirs), orbIdx = buffer(idx, gl.ELEMENT_ARRAY_BUFFER), orbCount = idx.length;

      // wireframe shell (edges of a level-1 icosphere)
      var sh = icosphere(1), seen = {}, edges = [];
      sh.f.forEach(function (t) {
        [[t[0], t[1]], [t[1], t[2]], [t[2], t[0]]].forEach(function (e) {
          var k = Math.min(e[0], e[1]) + '_' + Math.max(e[0], e[1]); if (seen[k]) return; seen[k] = 1;
          edges.push(sh.v[e[0]][0] * 2.55, sh.v[e[0]][1] * 2.55, sh.v[e[0]][2] * 2.55, sh.v[e[1]][0] * 2.55, sh.v[e[1]][1] * 2.55, sh.v[e[1]][2] * 2.55);
        });
      });
      var shellBuf = buffer(new Float32Array(edges)), shellCount = edges.length / 3;

      // rings
      var circle = function (r, n) { var a = new Float32Array(n * 3); for (var i = 0; i < n; i++) { var th = i / n * Math.PI * 2; a[i * 3] = Math.cos(th) * r; a[i * 3 + 1] = Math.sin(th) * r; } return a; };
      var ring1 = buffer(circle(3.0, 240)), ring2 = buffer(circle(3.5, 240));

      // particles
      var N = mob ? 650 : 1700, pts = new Float32Array(N * 3), cols = new Float32Array(N * 3), sizes = new Float32Array(N);
      var palette = [[0.506, 0.549, 0.973], [0.133, 0.827, 0.933], [1, 1, 1]];
      for (var i = 0; i < N; i++) {
        var rr = 4 + Math.pow(Math.random(), 0.7) * 14, th = Math.random() * Math.PI * 2, ph = Math.acos(2 * Math.random() - 1);
        pts[i * 3] = rr * Math.sin(ph) * Math.cos(th);
        pts[i * 3 + 1] = rr * Math.sin(ph) * Math.sin(th) * 0.62;
        pts[i * 3 + 2] = rr * Math.cos(ph) - 5;
        var k = Math.random(), c = palette[k < 0.55 ? 0 : k < 0.85 ? 1 : 2];
        cols[i * 3] = c[0]; cols[i * 3 + 1] = c[1]; cols[i * 3 + 2] = c[2];
        sizes[i] = 0.05 + Math.random() * 0.07;
      }
      var ptBuf = buffer(pts), colBuf = buffer(cols), sizeBuf = buffer(sizes);
      var satPos = buffer(new Float32Array([0, 0, 0])), satCol1 = buffer(new Float32Array([0.78, 0.82, 1])), satCol2 = buffer(new Float32Array([0.4, 0.91, 0.98])), satSize = buffer(new Float32Array([0.42]));

      var attr = function (prog, name, buf, size) {
        var loc = prog.a(name); if (loc < 0) return -1;
        gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.enableVertexAttribArray(loc);
        gl.vertexAttribPointer(loc, size, gl.FLOAT, false, 0, 0); return loc;
      };
      var off = function () { for (var i = 0; i < arguments.length; i++) if (arguments[i] >= 0) gl.disableVertexAttribArray(arguments[i]); };

      var proj = M4.id(), view = M4.t(0, 0, -10), fov = 38 * Math.PI / 180, pxScale = 1;
      var base = { x: 0, y: 0, s: 1 };
      var resize = function () {
        var w = host.clientWidth, h = host.clientHeight, dpr = Math.min(window.devicePixelRatio || 1, mob ? 1.5 : 2);
        if (!w || !h) return;
        canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
        canvas.style.width = w + 'px'; canvas.style.height = h + 'px';
        gl.viewport(0, 0, canvas.width, canvas.height);
        proj = M4.persp(fov, w / h, 0.1, 100);
        pxScale = canvas.height / (2 * Math.tan(fov / 2));
        var vH = 2 * Math.tan(fov / 2) * 10, vW = vH * w / h;
        if (w <= 820) { base.x = 0; base.y = vH * 0.19; base.s = clamp(vW / 4.6, 0.5, 0.9); }
        else if (w <= 1100) { base.x = vW * 0.24; base.y = 0.2; base.s = 0.82; }
        else { base.x = vW * Math.min(0.235, 451 / w); base.y = 0.15; base.s = clamp(vW / 11, 0.85, 1.12); }
      };
      resize();
      window.addEventListener('resize', debounce(resize, 120));

      var mouse = { x: 0, y: 0, tx: 0, ty: 0, lx: 0, ly: 0 }, boost = 0, lost = false;
      window.addEventListener('pointermove', function (e) {
        mouse.tx = (e.clientX / innerWidth) * 2 - 1; mouse.ty = (e.clientY / innerHeight) * 2 - 1;
      }, { passive: true });
      $('#hero').addEventListener('pointerdown', function () { boost = Math.min(1, boost + 0.6); });
      canvas.addEventListener('webglcontextlost', function (e) { e.preventDefault(); lost = true; root.classList.add('no-webgl'); canvas.remove(); });

      var C = { c1: [0.31, 0.275, 0.898], c2: [0.024, 0.714, 0.831], c3: [0.647, 0.706, 0.988], deep: [0.04, 0.06, 0.18] };
      gl.clearColor(0, 0, 0, 0);
      this.ok = true;
      var t0 = performance.now();

      var frame = function () {
        if (lost) return;
        requestAnimationFrame(frame);
        var visible = !document.hidden && (mode === 'slides' ? cur === 0 : heroInView);
        if (!visible) return;
        var t = reduced ? 8 : (performance.now() - t0) / 1000;
        mouse.x += (mouse.tx - mouse.x) * 0.05; mouse.y += (mouse.ty - mouse.y) * 0.05;
        var speed = Math.hypot(mouse.tx - mouse.lx, mouse.ty - mouse.ly); mouse.lx = mouse.tx; mouse.ly = mouse.ty;
        boost = Math.max(boost * 0.95, Math.min(0.6, speed * 4));
        var sc = Math.max(0.0001, base.s * self.intro * (1 - self.scrollP * 0.3));
        var group = M4.mul(
          M4.t(base.x + mouse.x * 0.25, base.y - mouse.y * 0.15 + Math.sin(t * 0.6) * 0.07 + self.scrollP * 1.6, 0),
          M4.rz(Math.sin(t * 0.2) * 0.05), M4.s(sc));

        gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);

        // orb
        gl.enable(gl.DEPTH_TEST); gl.depthMask(true); gl.disable(gl.BLEND);
        gl.useProgram(orbP.p);
        gl.uniformMatrix4fv(orbP.u.uProj, false, proj); gl.uniformMatrix4fv(orbP.u.uView, false, view);
        gl.uniformMatrix4fv(orbP.u.uModel, false, M4.mul(group, M4.rx(t * 0.07 + mouse.y * 0.35), M4.ry(t * 0.12 + mouse.x * 0.5)));
        gl.uniform1f(orbP.u.uTime, t); gl.uniform1f(orbP.u.uAmp, 0.22 + boost * 0.4 + (1 - Math.min(1, self.intro)) * 0.9); gl.uniform1f(orbP.u.uFreq, 1.0);
        gl.uniform3fv(orbP.u.uC1, C.c1); gl.uniform3fv(orbP.u.uC2, C.c2); gl.uniform3fv(orbP.u.uC3, C.c3); gl.uniform3fv(orbP.u.uDeep, C.deep);
        var la = attr(orbP, 'aDir', orbBuf, 3);
        gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, orbIdx);
        gl.drawElements(gl.TRIANGLES, orbCount, gl.UNSIGNED_SHORT, 0);
        off(la);

        // shell + rings (alpha lines)
        gl.enable(gl.BLEND); gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.depthMask(false);
        gl.useProgram(lineP.p);
        gl.uniformMatrix4fv(lineP.u.uProj, false, proj); gl.uniformMatrix4fv(lineP.u.uView, false, view);
        gl.uniformMatrix4fv(lineP.u.uModel, false, M4.mul(group, M4.ry(-t * 0.05 + mouse.x * 0.2), M4.rz(t * 0.03)));
        gl.uniform3fv(lineP.u.uColor, [0.506, 0.549, 0.973]); gl.uniform1f(lineP.u.uAlpha, 0.16);
        la = attr(lineP, 'aPos', shellBuf, 3); gl.drawArrays(gl.LINES, 0, shellCount); off(la);
        var r1m = M4.mul(group, M4.rx(1.25), M4.ry(0.25), M4.rz(t * 0.16));
        var r2m = M4.mul(group, M4.rx(1.9), M4.ry(-0.5), M4.rz(0.3 - t * 0.11));
        gl.uniformMatrix4fv(lineP.u.uModel, false, r1m); gl.uniform3fv(lineP.u.uColor, [0.388, 0.4, 0.945]); gl.uniform1f(lineP.u.uAlpha, 0.7);
        la = attr(lineP, 'aPos', ring1, 3); gl.drawArrays(gl.LINE_LOOP, 0, 240); off(la);
        gl.uniformMatrix4fv(lineP.u.uModel, false, r2m); gl.uniform3fv(lineP.u.uColor, [0.133, 0.827, 0.933]); gl.uniform1f(lineP.u.uAlpha, 0.38);
        la = attr(lineP, 'aPos', ring2, 3); gl.drawArrays(gl.LINE_LOOP, 0, 240); off(la);

        // particles + satellites (additive)
        gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE, gl.ONE, gl.ONE);
        gl.useProgram(ptP.p);
        gl.uniformMatrix4fv(ptP.u.uProj, false, proj); gl.uniformMatrix4fv(ptP.u.uView, false, view);
        gl.uniform1f(ptP.u.uPx, pxScale); gl.uniform1f(ptP.u.uTime, t); gl.uniform1f(ptP.u.uAlpha, 0.9);
        gl.uniformMatrix4fv(ptP.u.uModel, false, M4.mul(M4.rx(mouse.y * 0.05), M4.ry(t * 0.018 + mouse.x * 0.08)));
        var a1 = attr(ptP, 'aPos', ptBuf, 3), a2 = attr(ptP, 'aCol', colBuf, 3), a3 = attr(ptP, 'aSize', sizeBuf, 1);
        gl.drawArrays(gl.POINTS, 0, N); off(a1, a2, a3);
        gl.uniform1f(ptP.u.uAlpha, 1.0);
        [[r1m, 3.0, 0.5, 0, satCol1], [r2m, 3.5, -0.35, 2, satCol2]].forEach(function (s) {
          var ang = t * s[2] + s[3];
          gl.uniformMatrix4fv(ptP.u.uModel, false, M4.mul(s[0], M4.t(Math.cos(ang) * s[1], Math.sin(ang) * s[1], 0)));
          var b1 = attr(ptP, 'aPos', satPos, 3), b2 = attr(ptP, 'aCol', s[4], 3), b3 = attr(ptP, 'aSize', satSize, 1);
          gl.drawArrays(gl.POINTS, 0, 1); off(b1, b2, b3);
        });
        gl.depthMask(true);
      };
      requestAnimationFrame(frame);
    },
    playIntro: function () {
      var self = this;
      if (reduced) { this.intro = 1; return; }
      tween(2200, function (p) { self.intro = p; }, function (t) {
        var c1 = 1.4, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
      });
    }
  };

  /* ------------------------------------------------------------------
     Hero copy: preloader, intro, typed code, marquee
     ------------------------------------------------------------------ */
  var CODE = [
    ['c', '// david.config.js'], ['n'],
    ['k', 'const '], ['v', 'david'], ['p', ' = {'], ['n'],
    ['p', '  role: '], ['s', '"Web Designer & Developer"'], ['p', ','], ['n'],
    ['p', '  builds: ['], ['s', '"WordPress"'], ['p', ', '], ['s', '"Shopify"'], ['p', ', '], ['s', '"Kajabi"'], ['p', '],'], ['n'],
    ['p', '  codes: ['], ['s', '"HTML"'], ['p', ', '], ['s', '"CSS"'], ['p', ', '], ['s', '"JS"'], ['p', ', '], ['s', '"PHP"'], ['p', '],'], ['n'],
    ['p', '  ships: '], ['s', '"fast · responsive · clean"'], ['p', ','], ['n'],
    ['p', '  available: '], ['b', 'true'], ['p', ','], ['c', ' // part-time'], ['n'],
    ['p', '};'], ['n'], ['n'],
    ['f', 'hire'], ['p', '('], ['v', 'david'], ['p', ');']
  ];
  function typeCode() {
    var host = $('#codeTyped'); if (!host || getComputedStyle($('.hero-side')).display === 'none') { return; }
    host.innerHTML = '';
    if (reduced) {
      host.innerHTML = CODE.map(function (t) { return t[0] === 'n' ? '\n' : '<span class="t-' + t[0] + '">' + esc(t[1]) + '</span>'; }).join('');
      return;
    }
    var ti = 0, ci = 0, span = null, last = performance.now(), budget = 0;
    (function step() {
      var now = performance.now();
      budget += (now - last) / 24; last = now;          // ~42 chars/sec, independent of timer lag
      while (budget >= 1 && ti < CODE.length) {
        var tok = CODE[ti];
        if (tok[0] === 'n') { host.appendChild(document.createTextNode('\n')); ti++; span = null; budget -= 3; continue; }
        if (!span) { span = document.createElement('span'); span.className = 't-' + tok[0]; host.appendChild(span); }
        span.textContent += tok[1].charAt(ci++); budget -= 1;
        if (ci >= tok[1].length) { ti++; ci = 0; span = null; }
      }
      if (ti < CODE.length) setTimeout(step, 16 + Math.random() * 30);
    })();
  }
  function buildMarquee() {
    var items = ['WordPress', 'Elementor Pro', 'WooCommerce', 'Shopify', 'Kajabi', 'HTML5', 'CSS3', 'JavaScript', 'PHP', 'AJAX', 'WebGL', 'Web & Mobile Apps', 'Zapier', 'Make.com', 'Kit', 'GTM', 'GA4', 'Meta Pixel', 'Technical SEO', 'WebP Optimization', 'Brand Identity', 'Packaging Design', 'Print & Invitations', 'Video Editing'];
    var html = items.map(function (t) { return '<span>' + esc(t) + '</span>'; }).join('');
    var mq = $('#heroMarquee'); if (mq) mq.innerHTML = html + html;
  }
  function runPreloader() {
    /* Intro: each name flickers through typefaces, then exits; ends on a heavy "DaFreTa" and lifts away */
    return new Promise(function (resolve) {
      var el = $('#intro'), word = $('#introWord');
      if (!el) return resolve();
      var FACES = [
        ["'Playfair Display',Georgia,serif", 800, 'italic'], ["'Great Vibes','Snell Roundhand',cursive", 400, 'normal'],
        ["'Bebas Neue',Impact,sans-serif", 400, 'normal'], ["'DM Serif Display',Georgia,serif", 400, 'italic'],
        ["'Dancing Script','Brush Script MT',cursive", 700, 'normal'], ["'Space Grotesk',system-ui,sans-serif", 700, 'normal'],
        ["'Major Mono Display','Courier New',monospace", 400, 'normal'], ["'Pinyon Script','Snell Roundhand',cursive", 400, 'normal'],
        ["'Syne',system-ui,sans-serif", 800, 'normal'], ["'Instrument Serif','Times New Roman',serif", 400, 'italic']
      ];
      var WORDS = [['David', '#141a3d'], ['Frederick', '#2a1340'], ['Profeta', '#0c2d33'], ['DaFreTa', '#070a18']];
      var TICK = 85, PER = 8;              /* a new typeface every 85ms, a new word every 8 typefaces */
      var finished = false, timers = [];
      var later = function (fn, ms) { timers.push(setTimeout(fn, ms)); };
      var face = function (f) { word.style.fontFamily = f[0]; word.style.fontWeight = f[1]; word.style.fontStyle = f[2]; };
      function finish() {
        if (finished) return; finished = true;
        timers.forEach(clearTimeout);
        el.classList.add('leave');
        setTimeout(function () { el.remove(); }, 950);
        setTimeout(resolve, 280);
      }
      el.addEventListener('click', finish);
      window.addEventListener('keydown', function k(e) { if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') { window.removeEventListener('keydown', k); finish(); } });
      function land() {
        word.style.fontFamily = word.style.fontWeight = word.style.fontStyle = '';
        word.textContent = 'DaFreTa'; word.classList.remove('roll'); word.classList.add('final');
        el.classList.add('is-final'); el.style.backgroundColor = WORDS[3][1];
      }
      if (reduced) { word.className = 'intro-word in'; land(); return later(finish, 900); }
      /* one unbroken stream: the typeface never stops changing, the words roll straight into each other */
      var total = WORDS.length * PER - 2, EV = [];
      for (var k = 0; k < total; k++) (function (k) {
        EV.push([k * TICK, function () {
          var w = Math.floor(k / PER);
          if (k % PER === 0) {
            word.textContent = WORDS[w][0]; el.style.backgroundColor = WORDS[w][1];
            if (k) { word.classList.remove('roll'); void word.offsetWidth; word.classList.add('roll'); }
          }
          face(FACES[k % FACES.length]);
          if (!k) { void word.offsetWidth; word.classList.add('in'); }
        }]);
      })(k);
      EV.push([total * TICK, land]);
      EV.push([total * TICK + 1300, finish]);
      function run() {
        var start = performance.now(), j = 0;
        (function frame(now) {
          if (finished) return;
          var t = now - start;
          while (j < EV.length && EV[j][0] <= t) { EV[j][1](); j++; }
          if (j < EV.length) requestAnimationFrame(frame);
        })(start);
      }
      var fontsReady = document.fonts && document.fonts.load
        ? Promise.all(FACES.map(function (f) { return document.fonts.load(f[2] + ' ' + f[1] + ' 64px ' + f[0], 'DavidFrederickProfetaDaFreTa').catch(function () {}); }))
        : Promise.resolve();
      Promise.race([fontsReady, new Promise(function (r) { setTimeout(r, 900); })]).then(function () { later(run, 60); });
    });
  }
  function heroIntro() {
    var hero = $('#hero');
    $$('.hero-in', hero).forEach(function (el, i) { el.style.setProperty('--d', (250 + i * 110) + 'ms'); });
    hero.classList.add('intro-done');
    Hero3D.playIntro();
    setTimeout(typeCode, 900);
  }

  /* ------------------------------------------------------------------
     Standard-scroll section entrances — each section plays a full, timed
     entrance when it comes into view (never scrubbed or left half-done)
     ------------------------------------------------------------------ */
  var Enter = {
    SKIP: { hero: 1, design: 1 },
    arm: function () {
      var self = this;
      SECTIONS.forEach(function (s) {
        s.classList.remove('ent-in');
        if (self.SKIP[s.id] || reduced) { s.dataset.ent = 'done'; return; }
        s.dataset.ent = 'wait'; s.classList.add('ent-pre');
      });
    },
    check: function () {
      if (mode !== 'scroll') return;
      var vh = innerHeight, self = this;
      SECTIONS.forEach(function (s) {
        if (s.dataset.ent !== 'wait') return;
        var r = s.getBoundingClientRect();
        if (r.top < vh * .78 && r.bottom > vh * .1) self.play(s);
      });
    },
    play: function (s) {
      s.dataset.ent = 'done';
      var id = s.id;
      requestAnimationFrame(function () { s.classList.add('ent-in'); s.classList.remove('ent-pre'); });
      $$('[data-reveal],[data-reveal-group],[data-split]', s).forEach(function (e) { e.classList.remove('in'); });
      setTimeout(function () { $$('[data-reveal],[data-reveal-group],[data-split]', s).forEach(function (e) { e.classList.add('in'); }); }, 160);
      setTimeout(function () {
        if (id === 'about') { Hook.set(0); tween(1400, function (p) { Hook.set(p); }, ease.inOutCubic); }
        if (id === 'skills') { Meters.set(false); Meters.set(true); }
      }, 340);
    }
  };

  /* ------------------------------------------------------------------
     Scroll-mode loop (nav sync, scrubbed effects, hero parallax)
     ------------------------------------------------------------------ */
  function initScrollLoop() {
    var ticking = false;
    var update = function () {
      ticking = false;
      if (mode !== 'scroll') return;
      Nav.sync();
      Enter.check();
      Hero3D.scrollP = clamp(window.scrollY / innerHeight, 0, 1);
    };
    window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    window.addEventListener('resize', debounce(function () { update(); Nav.sync(); Tabs.layout(); updateModeSwitch(); }, 120));

    var io = new IntersectionObserver(function (es) {
      es.forEach(function (en) {
        visibleSet[en.target.id] = en.isIntersecting;
        if (en.target.id === 'hero') heroInView = en.isIntersecting;
        if (mode !== 'scroll') return;
        if (en.target.id === 'skills') Meters.set(en.intersectionRatio > 0.15 || en.isIntersecting && en.boundingClientRect.top < innerHeight * 0.6);
      });
    }, { threshold: [0, 0.15, 0.3] });
    SECTIONS.forEach(function (s) { io.observe(s); });
  }

  /* ------------------------------------------------------------------
     Work grid, filters, live thumbnails
     ------------------------------------------------------------------ */
  var Thumbs = {
    init: function () {
      var self = this;
      this.io = new IntersectionObserver(function (es) {
        es.forEach(function (en) {
          if (en.isIntersecting && (mode !== 'slides' || IDS[cur] === 'work')) self.mount(en.target);
          else if (!en.isIntersecting && mode !== 'slides') self.unmount(en.target);
        });
      }, { rootMargin: '250px 0px' });
      this.ro = window.ResizeObserver ? new ResizeObserver(function (es) { es.forEach(function (e) { self.scale(e.target); }); }) : null;
    },
    observe: function (card) { if ($('[data-live]', card)) this.io.observe(card); },
    mount: function (card) {
      var box = $('[data-live]', card); if (!box || box.firstChild) return;
      var p = Store.byId(card.dataset.id); if (!p || !p.html) return;
      var f = document.createElement('iframe');
      f.setAttribute('sandbox', 'allow-scripts');
      f.setAttribute('tabindex', '-1'); f.setAttribute('aria-hidden', 'true'); f.setAttribute('scrolling', 'no');
      f.title = '';
      f.srcdoc = prepareHtml(p.html, true);
      box.appendChild(f); this.scale(box);
      if (this.ro) this.ro.observe(box);
    },
    unmount: function (card) { var box = $('[data-live]', card); if (box && box.firstChild) { if (this.ro) this.ro.unobserve(box); box.innerHTML = ''; } },
    scale: function (box) { var f = box.firstChild; if (f) f.style.transform = 'scale(' + (box.clientWidth / 1280) + ')'; },
    mountAll: function () { var self = this; $$('#workGrid .work-card').forEach(function (c) { self.mount(c); }); Spotlight.mount(); },
    unmountAll: function () { var self = this; $$('#workGrid .work-card').forEach(function (c) { self.unmount(c); }); if (mode === 'slides') Spotlight.unmount(); },
    refresh: function () { var self = this; $$('#workGrid .work-card').forEach(function (c) { self.io.unobserve(c); self.observe(c); }); }
  };

  var Work = {
    filter: 'All',
    init: function () {
      var self = this, grid = $('#workGrid');
      grid.setAttribute('data-reveal-group', '');
      grid.addEventListener('click', function (e) {
        var act = e.target.closest('[data-act]'), card = e.target.closest('.work-card');
        if (!card) return;
        var p = Store.byId(card.dataset.id);
        if (act) { e.stopPropagation(); if (act.dataset.act === 'edit') Editor.open(p); else Admin.remove(p); return; }
        self.open(p);
      });
      grid.addEventListener('keydown', function (e) {
        if ((e.key === 'Enter' || e.key === ' ') && e.target.classList.contains('work-card')) { e.preventDefault(); self.open(Store.byId(e.target.dataset.id)); }
      });
      $('#workFilters').addEventListener('click', function (e) {
        var b = e.target.closest('[data-filter]'); if (!b) return;
        self.filter = b.dataset.filter; self.render();
      });
    },
    open: function (p) {
      if (!p) return;
      if (!p.html) { toast(Store.isAdmin ? 'No HTML attached yet — use Edit to add it' : 'The live preview for this project is coming soon', 'ok'); return; }
      Viewer.open(p.id);
    },
    card: function (p, i) {
      var has = !!p.html, draft = Store.isDraft(p);
      var media = p.cover ? '<img src="' + esc(p.cover) + '" alt="' + esc(p.title) + ' preview" loading="lazy" decoding="async">'
        : has ? '<div class="wc-live" data-live></div>' : '<div class="wc-ph">' + icon('fileCode') + '</div>';
      var badges = (has ? '<span class="chip"><i></i>Live preview</span>' : '<span class="chip soon"><i></i>Coming soon</span>') + (draft ? '<span class="chip draft">Unpublished</span>' : '');
      var tech = techList(p.tech).slice(0, 4).map(function (t) { return '<span>' + esc(t) + '</span>'; }).join('');
      return '<article class="work-card tilt" data-id="' + esc(p.id) + '" tabindex="0" role="button" aria-label="Open ' + esc(p.title) + ' preview">' +
        '<div class="wc-media">' + media + '<div class="wc-shade"></div>' + '<span class="wc-num mono">' + pad2((i || 0) + 1) + '</span>' + (has ? '<span class="wc-scrollhint mono">live page · scrolling</span>' : '') +
        '<div class="wc-badges">' + badges + '</div>' +
        (has ? '<div class="wc-devs" aria-hidden="true"><span>' + icon('monitor') + '</span><span>' + icon('tablet') + '</span><span>' + icon('phone') + '</span></div>' : '') +
        (has ? '<div class="wc-hover"><span>' + icon('zap') + 'Interactive View</span></div>' : '') +
        '</div>' +
        '<div class="wc-body"><span class="wc-tag">' + esc(p.tag || 'Project') + '</span><h3>' + esc(p.title) + '</h3>' +
        '<p>' + esc(p.desc || '') + '</p>' +
        '<div class="wc-meta"><div class="wc-tech">' + tech + '</div><span class="wc-link">' + (has ? 'View live ' + icon('arrowRight') : 'Soon') + '</span></div></div>' +
        '<div class="wc-admin admin-only"><button type="button" data-act="edit" aria-label="Edit ' + esc(p.title) + '" title="Edit">' + icon('edit') + '</button>' +
        '<button type="button" class="del" data-act="del" aria-label="Delete ' + esc(p.title) + '" title="Delete">' + icon('trash') + '</button></div>' +
        '</article>';
    },
    render: function (newId) {
      var list = Store.list, self = this, grid = $('#workGrid');
      var counts = {}; list.forEach(function (p) { var t = p.tag || 'Project'; counts[t] = (counts[t] || 0) + 1; });
      var tags = Object.keys(counts);
      if (this.filter !== 'All' && !counts[this.filter]) this.filter = 'All';
      $('#workFilters').innerHTML = tags.length > 1 ? ['All'].concat(tags).map(function (t) {
        return '<button type="button" role="tab" data-filter="' + esc(t) + '" class="' + (t === self.filter ? 'on' : '') + '">' + esc(t) + '<em>' + (t === 'All' ? list.length : counts[t]) + '</em></button>';
      }).join('') : '';
      var shown = list.filter(function (p) { return self.filter === 'All' || (p.tag || 'Project') === self.filter; });
      Thumbs.unmountAll();
      grid.innerHTML = shown.map(this.card).join('');
      $('#workEmpty').hidden = list.length > 0;
      Reveal.stagger(grid);
      $$('.wc-media img', grid).forEach(function (im) {
        im.addEventListener('error', function () { var ph = document.createElement('div'); ph.className = 'wc-ph'; ph.innerHTML = icon('image'); im.replaceWith(ph); });
      });
      $$('.work-card', grid).forEach(function (c) {
        Tilt.bind(c); Thumbs.observe(c); bindCardScroll(c);
        if (c.dataset.id === newId) c.classList.add('is-new');
      });
      if (mode === 'slides' && IDS[cur] === 'work') Thumbs.mountAll();
      Spotlight.render();
      var dl = $('#tagList');
      var defaults = ['Product Landing Page', 'Landing Page', 'Business Website', 'Web Application', 'E-Commerce Storefront', 'Portfolio'];
      dl.innerHTML = tags.concat(defaults).filter(function (v, i, a) { return a.indexOf(v) === i; }).map(function (t) { return '<option value="' + esc(t) + '">'; }).join('');
    }
  };

  /* ------------------------------------------------------------------
     Viewer — real device widths, scaled to fit
     ------------------------------------------------------------------ */

  /* ------------------------------------------------------------------
     05 · App Development: live previews + viewer (desktop / mobile)
     ------------------------------------------------------------------ */
  var APPS = [];
  try { APPS = JSON.parse(($('#apps-data') || {}).textContent || '[]'); } catch (e) { APPS = []; }
  var AppShow = {
    mounted: false,
    init: function () {
      var sec = $('#apps'), self = this; if (!sec || !APPS.length) return;
      sec.addEventListener('click', function (e) {
        var fb = e.target.closest('[data-feat]'); if (fb) { Feat.open(+fb.dataset.feat); return; }
        var b = e.target.closest('[data-app]'); if (!b) return;
        Viewer.openApp(+b.dataset.app, b.dataset.dev);
      });
      sec.addEventListener('keydown', function (e) {
        var s = e.target.closest('.ap-stage'); if (!s || (e.key !== 'Enter' && e.key !== ' ')) return;
        e.preventDefault(); Viewer.openApp(+s.dataset.app);
      });
      var go = function () { self.mount(); };
      if ('IntersectionObserver' in window) {
        var io = new IntersectionObserver(function (en) { if (en.some(function (x) { return x.isIntersecting; })) { io.disconnect(); go(); } }, { rootMargin: '600px 0px' });
        io.observe(sec);
      }
      setTimeout(go, 5000);
    },
    mount: function () {
      if (this.mounted) return; this.mounted = true;
      var self = this;
      $$('#apps .ap-card').forEach(function (card, i) {
        var a = APPS[i]; if (!a) return;
        [['.ap-desk', 1440, 900], ['.ap-mob', 390, 844]].forEach(function (d) {
          var box = $(d[0], card), f = document.createElement('iframe');
          f.setAttribute('sandbox', 'allow-scripts'); f.setAttribute('tabindex', '-1'); f.setAttribute('aria-hidden', 'true'); f.setAttribute('scrolling', 'no');
          f.style.width = d[1] + 'px'; f.style.height = d[2] + 'px';
          f.addEventListener('load', function () { setTimeout(function () { f.classList.add('ready'); }, 500); });
          f.srcdoc = prepareHtml(a.html, true);
          box.appendChild(f); self.scale(box, d[1]);
          if (window.ResizeObserver) new ResizeObserver(function () { self.scale(box, d[1]); }).observe(box);
        });
      });
    },
    scale: function (box, w) { var f = box && box.querySelector('iframe'); if (f) f.style.transform = 'scale(' + (box.clientWidth / w) + ')'; }
  };

  var FIC = {
    calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    check:'<path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>',
    chat:'<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
    bell:'<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/>',
    users:'<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/>',
    code:'<path d="m16 18 6-6-6-6M8 6l-6 6 6 6"/>',
    wallet:'<path d="M20 7H5a2 2 0 0 1 0-4h13v4"/><path d="M3 5v14a2 2 0 0 0 2 2h15V7"/><path d="M16 14h.01"/>',
    card:'<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20M6 15h4"/>',
    chart:'<path d="M3 3v18h18"/><path d="m7 15 4-4 3 3 5-6"/>',
    shield:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
    phone:'<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/>'
  };
  var Feat = {
    el: null, idx: 0, last: null,
    init: function () {
      var self = this; this.el = $('#apx'); if (!this.el) return;
      this.el.addEventListener('click', function (e) { if (e.target.closest('[data-apx-close]')) self.close(); });
      $('#apxTry').addEventListener('click', function () { var i = self.idx; self.close(); setTimeout(function () { Viewer.openApp(i); }, 260); });
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && self.isOpen()) { e.stopPropagation(); self.close(); } }, true);
      ['wheel', 'touchmove'].forEach(function (ev) { self.el.addEventListener(ev, function (e) { e.stopPropagation(); }, { passive: true }); });
    },
    isOpen: function () { return this.el && !this.el.hidden; },
    open: function (i) {
      var a = APPS[i]; if (!a) return;
      this.idx = i; this.last = document.activeElement;
      $('#apxTag').textContent = 'Web app · ' + a.kind;
      $('#apxTitle').textContent = a.title;
      $('#apxDesc').textContent = a.desc;
      var n = 0;
      $('#apxGrid').innerHTML = (a.details || []).map(function (d, k) {
        n += d[2].length;
        return '<section class="apx-sec" style="--k:' + k + '"><h4><i><svg class="ic" viewBox="0 0 24 24" aria-hidden="true">' + (FIC[d[1]] || '') + '</svg></i>' + esc(d[0]) + '</h4><ul>' +
          d[2].map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></section>';
      }).join('');
      $('#apxNote').textContent = a.note || ''; $('#apxNote').hidden = !a.note;
      $('#apxCount').textContent = n + ' features · ' + (a.details || []).length + ' areas';
      $('.apx-body', this.el).scrollTop = 0;
      this.el.hidden = false; document.body.classList.add('has-modal');
      void this.el.offsetHeight; this.el.classList.add('open');
      setTimeout(function () { var x = $('.apx-x'); if (x) x.focus({ preventScroll: true }); }, 50);
    },
    close: function () {
      var self = this; if (!this.isOpen()) return;
      this.el.classList.remove('open');
      if (!Viewer.isOpen) document.body.classList.remove('has-modal');
      setTimeout(function () { if (!self.el.classList.contains('open')) self.el.hidden = true; }, 420);
      if (this.last && this.last.focus) try { this.last.focus({ preventScroll: true }); } catch (e) {}
    }
  };
  var DIMS = { desktop: [1440, 900], tablet: [820, 1180], mobile: [390, 844] };
  var Viewer = {
    isOpen: false, list: [], idx: 0, dev: 'desktop', blob: null,
    init: function () {
      var self = this;
      this.el = $('#viewer'); this.frame = $('#vFrame'); this.device = $('#vDevice'); this.stage = $('#vStage');
      $('#vClose').addEventListener('click', function () { self.close(); });
      $('#vPrev').addEventListener('click', function () { self.step(-1); });
      $('#vNext').addEventListener('click', function () { self.step(1); });
      $('#vOpen').addEventListener('click', function () { self.openTab(); });
      $('#deviceSwitch').addEventListener('click', function (e) { var b = e.target.closest('[data-device]'); if (b) self.setDevice(b.dataset.device); });
      this.frame.addEventListener('load', function () { $('#vLoading').classList.remove('on'); });
      window.addEventListener('resize', debounce(function () { if (self.isOpen) { self.fit(true); self.ink(); } }, 100));
    },
    open: function (id) {
      this.list = Store.list.filter(function (p) { return !!p.html; });
      this.idx = Math.max(0, this.list.map(function (p) { return p.id; }).indexOf(id));
      this.dev = isMobile() ? 'mobile' : 'desktop';
      this.el.classList.remove('apps-mode');
      this.el.hidden = false; this.isOpen = true;
      document.body.classList.add('has-modal');
      void this.el.offsetHeight; this.el.classList.add('open');
      $('#vPrev').disabled = $('#vNext').disabled = this.list.length < 2;
      this.load(true);
    },
    openApp: function (i, dev) {
      this.list = APPS; this.idx = Math.max(0, Math.min(APPS.length - 1, i || 0));
      this.dev = dev === 'desktop' || dev === 'mobile' ? dev : (isMobile() ? 'mobile' : 'desktop');
      this.el.classList.add('apps-mode');
      this.el.hidden = false; this.isOpen = true;
      document.body.classList.add('has-modal');
      void this.el.offsetHeight; this.el.classList.add('open');
      $('#vPrev').disabled = $('#vNext').disabled = this.list.length < 2;
      this.load(true);
    },
    load: function (first) {
      var p = this.list[this.idx]; if (!p) return;
      $('#vTitle').textContent = p.title;
      $('#vTag').textContent = p.kind ? 'Web app · ' + p.kind : (p.tag || 'Project');
      $('#vUrl').textContent = p.url || 'dafreta.dev/' + (p.title || 'project').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
      $('#vLoading').classList.add('on');
      this.frame.srcdoc = prepareHtml(p.html, false);
      this.setDevice(this.dev, true, first);
    },
    step: function (d) { if (this.list.length < 2) return; this.idx = (this.idx + d + this.list.length) % this.list.length; this.load(false); },
    setDevice: function (d, instant, entering) {
      if (d === 'tablet' && this.el.classList.contains('apps-mode')) return;
      this.dev = d;
      var dims = DIMS[d], scr = $('.device-screen', this.device);
      this.device.dataset.device = d;
      scr.style.width = dims[0] + 'px'; scr.style.height = dims[1] + 'px';
      $('#vSize').textContent = dims[0] + ' × ' + dims[1];
      $$('#deviceSwitch [data-device]').forEach(function (b) { b.classList.toggle('on', b.dataset.device === d); });
      this.ink();
      this.fit(!!instant && !entering, true);
    },
    ink: function () {
      var on = $('#deviceSwitch .on'), ink = $('#deviceSwitch .ds-ink');
      if (on && ink) { ink.style.left = on.offsetLeft + 'px'; ink.style.width = on.offsetWidth + 'px'; }
    },
    fit: function (noAnim, pop) {
      var sw = this.stage.clientWidth, sh = this.stage.clientHeight, mob = isMobile();
      var padX = mob ? 14 : 40, padTop = mob ? 14 : 36, padBot = mob ? 90 : 36;
      var dw = this.device.offsetWidth, dh = this.device.offsetHeight;
      var s = Math.min((sw - padX * 2) / dw, (sh - padTop - padBot) / dh, 1);
      var dy = (padTop - padBot) / 2;
      var tf = 'translate(-50%,-50%) translate(0px,' + dy + 'px) scale(' + s.toFixed(4) + ')';
      this.device.style.opacity = 1; this.device.style.transform = tf;
      if (!reduced && !noAnim && pop && this.device.animate) {
        this.device.animate([
          { opacity: 0, transform: 'translate(-50%,-50%) translate(0px,' + (dy + 30) + 'px) scale(' + (s * 0.92).toFixed(4) + ')' },
          { opacity: 1, transform: tf }
        ], { duration: 700, easing: 'cubic-bezier(.16,1,.3,1)' });
      }
    },
    openTab: function () {
      var p = this.list[this.idx]; if (!p) return;
      if (this.blob) URL.revokeObjectURL(this.blob);
      this.blob = URL.createObjectURL(new Blob([prepareHtml(p.html, false)], { type: 'text/html' }));
      window.open(this.blob, '_blank', 'noopener');
    },
    close: function () {
      var self = this;
      this.el.classList.remove('open'); this.isOpen = false;
      if (!Sheet.isOpen()) document.body.classList.remove('has-modal');
      setTimeout(function () { if (!self.isOpen) { self.el.hidden = true; self.frame.removeAttribute('srcdoc'); self.frame.src = 'about:blank'; } }, 420);
    },
    onKey: function (e) {
      if (e.key === 'Escape') this.close();
      else if (e.key === 'ArrowLeft') this.step(-1);
      else if (e.key === 'ArrowRight') this.step(1);
      else if (e.key === '1') this.setDevice('desktop');
      else if (e.key === '2') this.setDevice('tablet');
      else if (e.key === '3') this.setDevice('mobile');
    }
  };

  /* ------------------------------------------------------------------
     Admin: login, dock, delete, publish
     ------------------------------------------------------------------ */
  var Admin = {
    init: function () {
      var self = this;
      $('#adminLockBtn').addEventListener('click', function () { if (Store.isAdmin) navigateTo('work'); else self.openLogin(); });
      $('#addHtmlBtn').addEventListener('click', function () { Editor.open(null); });
      $('#adAdd').addEventListener('click', function () { Editor.open(null); });
      $('#adPublish').addEventListener('click', function () { self.publish(); });
      $('#adDiscard').addEventListener('click', function () { self.discard(); });
      $('#adLogout').addEventListener('click', function () { self.logout(); });
      $('#loginForm').addEventListener('submit', function (e) { e.preventDefault(); self.submitLogin(); });
      window.addEventListener('hashchange', function () { if (location.hash === '#admin') self.openLogin(); });
      if (Store.isAdmin) this.enterUI();
    },
    openLogin: function () {
      if (Store.isAdmin) { toast('You are already signed in'); return; }
      $('#loginError').textContent = ''; $('#loginForm').reset();
      Sheet.open($('#loginSheet'));
    },
    submitLogin: function () {
      var u = $('#loginUser').value.trim().toLowerCase(), p = $('#loginPass').value, self = this, btn = $('#loginSubmit');
      var fail = function (msg) {
        $('#loginError').textContent = msg || 'Incorrect username or password';
        var pnl = $('#loginSheet .sheet-panel'); pnl.classList.remove('shake'); void pnl.offsetWidth; pnl.classList.add('shake');
      };
      if (!u || !p) return fail('Enter your username and password');
      btn.disabled = true;
      var done = function () {
        btn.disabled = false;
        Store.isAdmin = true;
        Sheet.close($('#loginSheet'));
        if (location.hash === '#admin') history.replaceState(null, '', location.pathname + location.search);
        self.enterUI(); Work.render();
        toast('Signed in — you can now add HTML projects');
        if (mode === 'none') setMode('scroll', { target: IDS.indexOf('work') }); else navigateTo('work');
      };
      if (Store.mode === 'server') {
        api('login', { username: u, password: p }).then(function (r) {
          if (!r.ok) { btn.disabled = false; return fail(r.error); }
          Store.csrf = r.csrf; done();
        });
      } else {
        setTimeout(function () {
          if (u !== CONFIG.adminUser || window.dafretaHash(u, p) !== CONFIG.adminHash) { btn.disabled = false; return fail(); }
          ss.set('dafreta_admin', '1');
          Store.loadDrafts().then(done);
        }, 350);
      }
    },
    enterUI: function () {
      document.body.classList.add('is-admin');
      $('#adminDock').hidden = false;
      this.updateDock();
    },
    logout: function () {
      var finish = function () {
        Store.isAdmin = false; Store.working = null; Store.csrf = null;
        ss.del('dafreta_admin');
        document.body.classList.remove('is-admin');
        $('#adminDock').hidden = true;
        Work.render(); toast('Signed out');
      };
      if (Store.mode === 'server') api('logout').then(finish); else finish();
    },
    updateDock: function () {
      var st = $('#adStatus'), server = Store.mode === 'server';
      $('#adPublish').hidden = server; $('#adDiscard').hidden = true;
      if (server) { st.textContent = 'Live · changes publish instantly'; st.classList.remove('pending'); return; }
      var n = Store.pendingCount();
      st.textContent = n ? n + ' unpublished change' + (n > 1 ? 's' : '') : 'Everything published';
      st.classList.toggle('pending', n > 0);
      $('#adDiscard').hidden = n === 0;
    },
    save: function (list, newId, msg) {
      var self = this;
      return Store.commit(list).then(function () {
        Work.render(newId); self.updateDock();
        if (msg) toast(msg);
      }).catch(function (e) { toast(e.message || 'Could not save', 'err', 5000); throw e; });
    },
    remove: function (p) {
      if (!p || !Store.isAdmin) return;
      if (!window.confirm('Delete “' + p.title + '” from Selected Works?')) return;
      this.save(Store.list.filter(function (x) { return x.id !== p.id; }), null, 'Project deleted').catch(function () {});
    },
    discard: function () {
      var n = Store.pendingCount(), self = this;
      if (!n || !window.confirm('Discard ' + n + ' unpublished change' + (n > 1 ? 's' : '') + '?')) return;
      Store.discard().then(function () { Work.render(); self.updateDock(); toast('Changes discarded'); });
    },
    publish: function () {
      var src = window.__DAFRETA_SRC__;
      if (!src) { toast('Could not read the page source to publish', 'err'); return; }
      try {
        var doc = new DOMParser().parseFromString(src, 'text/html');
        var data = doc.getElementById('projects-data');
        data.textContent = '\n' + safeJSON(Store.list) + '\n';
        var out = '<!DOCTYPE html>\n' + doc.documentElement.outerHTML;
        var a = document.createElement('a');
        a.href = URL.createObjectURL(new Blob([out], { type: 'text/html' }));
        a.download = 'index.html';
        document.body.appendChild(a); a.click(); a.remove();
        setTimeout(function () { URL.revokeObjectURL(a.href); }, 30000);
        var n = Store.list.length;
        $('#pubText').innerHTML = 'The file <b>index.html</b> now has your ' + n + ' project' + (n === 1 ? '' : 's') + ' built in.';
        Sheet.open($('#publishSheet'));
      } catch (e) { toast('Publishing failed: ' + e.message, 'err', 5000); }
    }
  };

  /* ------------------------------------------------------------------
     Admin: Add / Edit HTML editor
     ------------------------------------------------------------------ */
  var Editor = {
    editing: null, html: '', cover: '', auto: {}, dev: 'desktop', src: 'file',
    init: function () {
      var self = this;
      $('#edSrcSeg').addEventListener('click', function (e) { var b = e.target.closest('[data-src]'); if (b) self.setSrc(b.dataset.src); });
      var drop = $('#edDrop'), file = $('#edFile');
      file.addEventListener('change', function () { if (file.files[0]) self.readFile(file.files[0]); file.value = ''; });
      ['dragenter', 'dragover'].forEach(function (ev) { drop.addEventListener(ev, function (e) { e.preventDefault(); drop.classList.add('over'); }); });
      ['dragleave', 'drop'].forEach(function (ev) { drop.addEventListener(ev, function (e) { e.preventDefault(); drop.classList.remove('over'); }); });
      drop.addEventListener('drop', function (e) { var f = e.dataTransfer && e.dataTransfer.files[0]; if (f) self.readFile(f); });
      $('#edPaste').addEventListener('input', debounce(function () { self.ingest($('#edPaste').value, null); }, 450));
      $('#edCover').addEventListener('change', function (e) { var f = e.target.files[0]; if (f) self.readCover(f); e.target.value = ''; });
      $('#edCoverClear').addEventListener('click', function () { self.setCover(''); });
      $('#edDev').addEventListener('click', function (e) { var b = e.target.closest('[data-d]'); if (!b) return; self.dev = b.dataset.d; $$('#edDev button').forEach(function (x) { x.classList.toggle('on', x === b); }); self.fit(); });
      $('#edSave').addEventListener('click', function () { self.save(); });
      ['edName', 'edTag', 'edDesc', 'edTech'].forEach(function (id) { $('#' + id).addEventListener('input', function () { self.auto[id] = false; }); });
      if (window.ResizeObserver) new ResizeObserver(function () { self.fit(); }).observe($('#edPreview'));
    },
    open: function (p) {
      if (!Store.isAdmin) return;
      this.editing = p || null;
      this.html = p ? (p.html || '') : '';
      this.auto = { edName: !p, edTag: !p, edDesc: !p, edTech: !p };
      $('#edTitle').textContent = p ? 'Edit project' : 'Add HTML';
      $('#edSave').innerHTML = p ? icon('check') + ' Save changes' : icon('plus') + ' Add to portfolio';
      $('#edName').value = p ? p.title : ''; $('#edTag').value = p ? (p.tag || '') : '';
      $('#edDesc').value = p ? (p.desc || '') : ''; $('#edTech').value = p ? (p.tech || '') : '';
      $('#edPaste').value = ''; $('#edFileName').textContent = p && p.html ? 'current HTML attached · drop a file to replace it' : '';
      $('#edReport').innerHTML = '';
      $('#edHint').textContent = Store.mode === 'server' ? 'Saving publishes to your live site immediately.' : 'Saved as a draft in this browser until you publish.';
      this.setCover(p ? (p.cover || '') : '');
      this.dev = isMobile() ? 'mobile' : 'desktop';
      var dv = this.dev; $$('#edDev button').forEach(function (x) { x.classList.toggle('on', x.dataset.d === dv); });
      this.setSrc('file');
      this.preview();
      Sheet.open($('#editorSheet'));
    },
    onClose: function () { setTimeout(function () { var f = $('#edFrame'); f.removeAttribute('srcdoc'); f.src = 'about:blank'; }, 480); },
    setSrc: function (s) {
      this.src = s;
      $$('#edSrcSeg button').forEach(function (b) { b.classList.toggle('on', b.dataset.src === s); });
      $('#edDrop').hidden = s !== 'file'; $('#edPaste').hidden = s !== 'paste';
      if (s === 'paste' && !isMobile()) setTimeout(function () { $('#edPaste').focus(); }, 50);
    },
    readFile: function (f) {
      var self = this;
      if (!/\.html?$/i.test(f.name) && f.type !== 'text/html') { toast('Please choose an .html file', 'err'); return; }
      if (f.size > 12 * 1024 * 1024) { toast('That file is larger than 12 MB', 'err'); return; }
      var r = new FileReader();
      r.onload = function () { self.ingest(String(r.result), f.name); };
      r.onerror = function () { toast('Could not read that file', 'err'); };
      r.readAsText(f);
    },
    ingest: function (raw, name) {
      var opt = optimizeHtml(raw);
      if (!opt.html) { this.html = ''; $('#edReport').innerHTML = ''; this.preview(); return; }
      this.html = opt.html;
      var a = analyzeHtml(opt.html), self = this;
      var setIf = function (id, v) { var el = $('#' + id); if (v && (self.auto[id] || !el.value.trim())) { el.value = v; self.auto[id] = true; } };
      var fallbackTitle = name ? name.replace(/\.html?$/i, '').replace(/[-_]+/g, ' ').replace(/\b\w/g, function (c) { return c.toUpperCase(); }) : '';
      setIf('edName', a.title || fallbackTitle);
      setIf('edTag', a.tag); setIf('edDesc', a.desc); setIf('edTech', a.tech.join(', '));
      if (name) $('#edFileName').textContent = name;
      var chips = opt.notes.map(function (n) { return '<span>' + icon('check') + esc(n) + '</span>'; });
      chips.push('<span>' + icon('check') + 'Responsive preview ready</span>');
      chips.push('<span class="info">' + a.kb.toFixed(1) + ' KB</span>');
      if (a.imgs) chips.push('<span class="info">' + a.imgs + ' image' + (a.imgs > 1 ? 's' : '') + '</span>');
      a.tech.slice(2).forEach(function (t) { chips.push('<span class="info">' + esc(t) + '</span>'); });
      $('#edReport').innerHTML = chips.join('');
      this.preview();
    },
    preview: function () {
      var box = $('#edFrameBox'), f = $('#edFrame');
      if (!this.html) { box.classList.remove('ready'); $('#edEmpty').hidden = false; f.removeAttribute('srcdoc'); return; }
      $('#edEmpty').hidden = true;
      f.srcdoc = prepareHtml(this.html, false);
      box.classList.add('ready');
      this.fit();
    },
    fit: function () {
      var box = $('#edFrameBox'), pv = $('#edPreview'); if (!box || !pv.clientWidth) return;
      var d = DIMS[this.dev], s = Math.min((pv.clientWidth - 24) / d[0], (pv.clientHeight - 24) / d[1]);
      box.style.width = d[0] + 'px'; box.style.height = d[1] + 'px';
      box.style.transform = 'translate(-50%,-50%) scale(' + s.toFixed(4) + ')';
    },
    readCover: function (f) {
      var self = this;
      if (!/^image\//.test(f.type)) { toast('Please choose an image', 'err'); return; }
      var img = new Image(), url = URL.createObjectURL(f);
      img.onload = function () {
        var max = 1200, sc = Math.min(1, max / img.width), c = document.createElement('canvas');
        c.width = Math.round(img.width * sc); c.height = Math.round(img.height * sc);
        var ctx = c.getContext('2d'); ctx.fillStyle = '#0b0f19'; ctx.fillRect(0, 0, c.width, c.height);
        ctx.drawImage(img, 0, 0, c.width, c.height);
        URL.revokeObjectURL(url);
        self.setCover(c.toDataURL('image/jpeg', 0.82));
      };
      img.onerror = function () { toast('Could not read that image', 'err'); };
      img.src = url;
    },
    setCover: function (v) {
      this.cover = v || '';
      var im = $('#edCoverPrev');
      im.hidden = !this.cover; $('#edCoverClear').hidden = !this.cover;
      if (this.cover) im.src = this.cover; else im.removeAttribute('src');
    },
    save: function () {
      var title = $('#edName').value.trim(), self = this;
      if (!this.html && !this.editing) { toast('Add an HTML file or paste your code first', 'err'); return; }
      if (!title) { $('#edName').classList.add('err'); $('#edName').focus(); toast('Give the project a title', 'err'); return; }
      $('#edName').classList.remove('err');
      var now = Date.now(), list = clone(Store.list);
      var data = {
        title: title, tag: $('#edTag').value.trim() || 'Project', desc: $('#edDesc').value.trim(),
        tech: $('#edTech').value.trim(), cover: this.cover, html: this.html, updatedAt: now
      };
      var id, msg;
      if (this.editing) {
        id = this.editing.id;
        list = list.map(function (p) { return p.id === id ? Object.assign({}, p, data) : p; });
        msg = 'Project updated';
      } else {
        id = newId(); data.id = id; data.createdAt = now;
        list.unshift(data);
        msg = Store.mode === 'server' ? 'Added and published' : 'Added to Selected Works';
      }
      var btn = $('#edSave'); btn.disabled = true;
      Work.filter = 'All';
      Admin.save(list, this.editing ? null : id, msg).then(function () {
        btn.disabled = false;
        Sheet.close($('#editorSheet'));
        setTimeout(function () {
          var c = $('.work-card[data-id="' + id + '"]');
          if (c && mode === 'scroll') c.scrollIntoView({ behavior: 'smooth', block: 'center' });
          else if (c && mode === 'slides' && IDS[cur] !== 'work') goTo(IDS.indexOf('work'));
        }, 350);
      }).catch(function () { btn.disabled = false; });
    }
  };

  /* ------------------------------------------------------------------
     CTAs (data-plan) + contact form
     ------------------------------------------------------------------ */
  function initContact() {
    var email = CONFIG.email;
    $('#contactEmailText').textContent = email;
    $('#contactEmailLink').href = 'mailto:' + email;
    var cpb = $('#contactCopy');
    if (cpb) cpb.addEventListener('click', function () {
      copyText(email).then(function () { cpb.classList.add('done'); $('span', cpb).textContent = 'Copied'; toast('Email copied — ' + email); setTimeout(function () { cpb.classList.remove('done'); $('span', cpb).textContent = 'Copy email'; }, 2200); },
        function () { toast('Couldn’t copy automatically — you can select the address instead', 'err'); });
    });
    $('#year').textContent = new Date().getFullYear();
    document.addEventListener('click', function (e) {
      var b = e.target.closest('[data-plan]'); if (!b) return;
      var plan = b.dataset.plan, sel = $('#cfInterest');
      var opt = $$('option', sel).filter(function (o) { return o.value === plan; })[0];
      if (!opt) { opt = document.createElement('option'); opt.textContent = plan; sel.appendChild(opt); }
      sel.value = plan;
      if (Sheet.isOpen()) Sheet.close();
      navigateTo('contact');
      toast('“' + plan + '” selected — tell me a bit about your project');
      if (!isMobile()) setTimeout(function () { var n = $('#contactForm [name=name]'); if (n) n.focus({ preventScroll: true }); }, 1100);
    });
    $('#contactForm').addEventListener('submit', function (e) {
      e.preventDefault();
      var f = e.target, ok = true;
      ['name', 'email', 'message'].forEach(function (n) {
        var el = f.elements[n], bad = !el.value.trim() || (n === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(el.value.trim()));
        el.classList.toggle('err', bad); if (bad) ok = false;
      });
      if (!ok) { toast('Please fill in your name, a valid email and a message', 'err'); return; }
      var subj = 'Portfolio inquiry: ' + f.elements.interest.value;
      var name = f.elements.name.value.trim(), from = f.elements.email.value.trim(), msg = f.elements.message.value.trim();
      var btn = $('button[type=submit]', f), label = btn.innerHTML;
      btn.disabled = true; btn.innerHTML = '<span class="spinner" style="width:18px;height:18px;border-width:2px"></span> Sending…';
      var restore = function () { btn.disabled = false; btn.innerHTML = label; };
      /* if sending fails, the visitor's message still reaches me: open their email app, already filled in */
      var mailFallback = function () {
        var body = msg + '\n\n— ' + name + ' (' + from + ')\nInterested in: ' + f.elements.interest.value;
        setTimeout(function () { location.href = 'mailto:' + email + '?subject=' + encodeURIComponent(subj) + '&body=' + encodeURIComponent(body); }, 900);
      };
      if (location.protocol === 'file:') {
        // opened straight from a computer folder: FormSubmit only accepts messages from a live website
        toast('The form only sends from the live website. Opening your email app with this message instead.', 'err', 6500);
        mailFallback(); restore(); return;
      }
      fetch('https://formsubmit.co/ajax/' + encodeURIComponent(email), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({ name: name, email: from, interest: f.elements.interest.value, message: msg, _subject: subj, _replyto: from, _template: 'table', _captcha: 'false', _honey: '' })
      }).then(function (r) {
        return r.json().catch(function () { return {}; }).then(function (j) {
          if (!r.ok || String(j.success) === 'false') { var er = new Error(j.message || 'failed'); er.server = j.message || ''; throw er; }
        });
      })
        .then(function () { f.reset(); toast('Message sent — thanks, ' + name.split(' ')[0] + '! I’ll reply within one business day.', null, 5000); })
        .catch(function (err) {
          var why = (err && err.server) || '';
          if (/activat/i.test(why)) {
            // first message from a newly published site: FormSubmit is waiting for the owner to confirm
            toast('Almost there — this form is waiting for activation. Check ' + email + ' for the “Activate Form” email, then send again.', 'err', 9000);
          } else {
            toast('Couldn’t send through the site right now. Opening your email app with this message instead.', 'err', 6500);
            mailFallback();
          }
        })
        .then(restore);
    });
  }

  /* ------------------------------------------------------------------
     Graphic design: case-study switch, brand-guide tools, lightbox
     ------------------------------------------------------------------ */
  function copyText(t) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(t);
    return new Promise(function (res, rej) {
      var ta = document.createElement('textarea');
      ta.value = t; ta.setAttribute('readonly', ''); ta.style.cssText = 'position:fixed;left:-9999px;opacity:0';
      document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy') ? res() : rej(new Error('copy failed')); } catch (e) { rej(e); }
      ta.remove();
    });
  }

  var Lightbox = {
    isOpen: false, items: [], i: 0, zoom: false, trigger: null,
    init: function () {
      var self = this; this.el = $('#lightbox'); if (!this.el) return;
      this.img = $('#lbImg'); this.stage = $('#lbStage');
      $('#lbClose').addEventListener('click', function () { self.close(); });
      $('#lbPrev').addEventListener('click', function () { self.go(self.i - 1); });
      $('#lbNext').addEventListener('click', function () { self.go(self.i + 1); });
      this.stage.addEventListener('click', function (e) {
        if (self.moved) { self.moved = false; return; }
        if (e.target === self.img) self.setZoom(!self.zoom); else if (!self.zoom) self.close();
      });
      this.stage.addEventListener('pointermove', function (e) {
        if (!self.zoom) return;
        var r = self.stage.getBoundingClientRect();
        var x = clamp((e.clientX - r.left) / r.width, 0, 1) * 100, y = clamp((e.clientY - r.top) / r.height, 0, 1) * 100;
        self.img.style.transformOrigin = x.toFixed(1) + '% ' + y.toFixed(1) + '%';
        if (e.pointerType !== 'mouse') self.moved = true;
      });
      $('#lbThumbs').addEventListener('click', function (e) { var b = e.target.closest('[data-i]'); if (b) self.go(+b.dataset.i); });
      var t0 = null;
      this.stage.addEventListener('touchstart', function (e) { t0 = (e.touches.length === 1 && !self.zoom) ? { x: e.touches[0].clientX, y: e.touches[0].clientY } : null; }, { passive: true });
      this.stage.addEventListener('touchend', function (e) {
        if (!t0) return; var t = e.changedTouches[0], dx = t.clientX - t0.x, dy = t.clientY - t0.y; t0 = null;
        if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.4) { self.moved = true; self.go(self.i + (dx < 0 ? 1 : -1)); setTimeout(function () { self.moved = false; }, 60); }
      }, { passive: true });
    },
    open: function (group, img, trigger) {
      this.items = $$('img[data-lb="' + group + '"]');
      if (!this.items.length) return;
      this.trigger = trigger || null;
      $('#lbThumbs').innerHTML = this.items.map(function (im, i) {
        return '<button type="button" data-i="' + i + '" aria-label="' + esc(im.dataset.title || im.alt) + '"><img src="' + im.getAttribute('src') + '" alt=""></button>';
      }).join('');
      var el = this.el; el.hidden = false; void el.offsetWidth; el.classList.add('open');
      this.isOpen = true; document.body.classList.add('has-modal');
      this.go(Math.max(0, this.items.indexOf(img)), true);
      setTimeout(function () { $('#lbClose').focus({ preventScroll: true }); }, 60);
    },
    go: function (i, instant) {
      var n = this.items.length; if (!n) return;
      this.i = (i + n) % n; this.setZoom(false);
      var src = this.items[this.i], img = this.img, self = this;
      var apply = function () {
        img.src = src.getAttribute('src'); img.alt = src.alt || '';
        $('#lbTitle').textContent = src.dataset.title || src.alt || '';
        var k = src.dataset.kind === 'mock';
        $('#lbKind').className = 'kind' + (k ? ' mock' : '');
        $('#lbKind').innerHTML = '<i></i>' + (k ? 'Mockup' : 'Original artwork');
        $('#lbCount').textContent = pad2(self.i + 1) + ' / ' + pad2(n);
        img.classList.remove('swap');
      };
      if (instant || reduced) apply(); else { img.classList.add('swap'); setTimeout(apply, 160); }
      $$('#lbThumbs button').forEach(function (b, j) { b.classList.toggle('on', j === self.i); if (j === self.i && b.scrollIntoView) b.scrollIntoView({ block: 'nearest', inline: 'center' }); });
    },
    setZoom: function (z) {
      this.zoom = !!z; this.el.classList.toggle('zoomed', this.zoom);
      if (!this.zoom) this.img.style.transformOrigin = '50% 50%';
    },
    close: function () {
      if (!this.isOpen) return;
      var el = this.el, self = this;
      this.isOpen = false; this.setZoom(false); el.classList.remove('open');
      setTimeout(function () { if (!self.isOpen) el.hidden = true; }, 360);
      if (!Sheet.isOpen() && !Viewer.isOpen) document.body.classList.remove('has-modal');
      if (this.trigger && this.trigger.focus) this.trigger.focus({ preventScroll: true });
    },
    onKey: function (e) {
      var k = e.key;
      if (k === 'Escape') { e.preventDefault(); if (this.zoom) this.setZoom(false); else this.close(); }
      else if (k === 'ArrowRight') { e.preventDefault(); this.go(this.i + 1); }
      else if (k === 'ArrowLeft') { e.preventDefault(); this.go(this.i - 1); }
      else if (k === 'z' || k === '+' || k === '=' || k === '-') { e.preventDefault(); this.setZoom(k === '-' ? false : !this.zoom); }
    }
  };

  var Design = {
    cur: 'shaya', fontsLoaded: false,
    init: function () {
      var sec = $('#design'), self = this; if (!sec) return;
      this.sec = sec;

      // project switch
      $('#csSwitch').addEventListener('click', function (e) { var b = e.target.closest('[data-cs]'); if (b) self.show(b.dataset.cs); });
      $('#csSwitch').addEventListener('keydown', function (e) {
        if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
        var tabs = $$('#csSwitch [data-cs]'), i = tabs.indexOf(document.activeElement); if (i < 0) return;
        e.preventDefault(); e.stopPropagation(); var nx = tabs[(i + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length]; nx.focus(); self.show(nx.dataset.cs);
      });
      sec.addEventListener('click', function (e) {
        var go = e.target.closest('[data-cs-go]'); if (!go) return;
        self.show(go.dataset.csGo);
        var top = $('#csSwitch');
        if (mode === 'slides') { var r = top.getBoundingClientRect(); sec.scrollBy({ top: r.top - 130, behavior: reduced ? 'auto' : 'smooth' }); }
        else if (mode === 'scroll') window.scrollTo({ top: top.getBoundingClientRect().top + window.scrollY - (isMobile() ? 90 : 120), behavior: reduced ? 'auto' : 'smooth' });
      });

      // logo background toggle
      $$('[data-ls]', sec).forEach(function (grp) {
        grp.addEventListener('click', function (e) {
          var b = e.target.closest('[data-bg]'); if (!b) return;
          $$('[data-bg]', grp).forEach(function (x) { x.classList.toggle('on', x === b); });
          grp.closest('.logo-stage').dataset.bg = b.dataset.bg;
        });
      });

      // swatch copy
      sec.addEventListener('click', function (e) {
        var b = e.target.closest('.sw-btn'); if (!b) return;
        var hex = b.dataset.hex;
        copyText(hex).then(function () {
          b.classList.add('copied'); var c = $('.sw-copy span', b), o = c.textContent; c.textContent = 'Copied';
          setTimeout(function () { b.classList.remove('copied'); c.textContent = o; }, 1400);
          toast(hex + ' copied to clipboard');
        }, function () { toast('Could not copy ' + hex, 'err'); });
      });

      // type testers
      $$('.tester', sec).forEach(function (t) {
        var card = t.closest('.g-type'), inp = $('input[type=text]', t), rng = $('input[type=range]', t);
        var samples = $$('.spec-sample', card);
        var upd = function () { var v = inp.value.trim(); samples.forEach(function (s) { s.textContent = v || s.dataset.default; }); };
        inp.addEventListener('input', upd);
        if (rng) rng.addEventListener('input', function () { card.style.setProperty('--scale', rng.value); });
        $('button', t).addEventListener('click', function () { inp.value = ''; if (rng) { rng.value = 1; card.style.setProperty('--scale', 1); } upd(); });
      });

      // gallery tiles -> lightbox
      sec.addEventListener('click', function (e) {
        var t = e.target.closest('[data-open]'); if (!t) return;
        var img = $('img[data-lb]', t);
        if (img) Lightbox.open(img.dataset.lb, img, t);
      });

      // usage bars animate in
      if ('IntersectionObserver' in window) {
        var io = new IntersectionObserver(function (es) { es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }); }, { threshold: .4 });
        $$('.usage-bar', sec).forEach(function (b) { io.observe(b); });
      } else $$('.usage-bar', sec).forEach(function (b) { b.classList.add('in'); });

      ScrollFX.init(); Invites.init(); Anatomy.init(); ProjNav.init(); Box3D.init(); Storefront.init(); Shelf.init(); InvMock.init(); Scene.init();

      window.addEventListener('resize', debounce(function () { self.layoutInk(); }, 120));
      this.layoutInk();
      setTimeout(function () { self.loadFonts(); }, 900);
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { self.layoutInk(); });
    },
    show: function (id) {
      if (!id || id === this.cur) return;
      this.cur = id; this.sec.dataset.cs = id;
      $$('#csSwitch [data-cs]').forEach(function (b) { var on = b.dataset.cs === id; b.setAttribute('aria-selected', on); b.tabIndex = on ? 0 : -1; });
      $$('[data-cs-panel]', this.sec).forEach(function (p) {
        var on = p.dataset.csPanel === id; p.classList.toggle('is-on', on); p.hidden = !on;
        if (on) $$('[data-reveal],[data-reveal-group],.usage-bar', p).forEach(function (el) { setTimeout(function () { el.classList.add('in'); }, 80); });
      });
      Scene.setMode(id);
      this.layoutInk(); ProjNav.sync();
    },
    layoutInk: function () {
      var b = $('#csSwitch [aria-selected="true"]'), ink = $('#csSwitch .cs-ink');
      if (!b || !ink) return;
      ink.style.width = b.offsetWidth + 'px'; ink.style.transform = 'translateX(' + b.offsetLeft + 'px)';
    },
    loadFonts: function () {
      if (this.fontsLoaded) return; this.fontsLoaded = true;
      var add = function (href) { var l = document.createElement('link'); l.rel = 'stylesheet'; l.href = href; document.head.appendChild(l); };
      add('https://fonts.googleapis.com/css2?family=Luckiest+Guy&family=Rokkitt:wght@800&family=Sacramento&family=Poppins:wght@600;700&family=Racing+Sans+One&family=Patrick+Hand&family=Lexend:wght@400;600;700&display=swap');
      add('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@1,700&family=Josefin+Sans:wght@300&family=Poiret+One&family=Mrs+Saint+Delafield&family=Barlow+Semi+Condensed:wght@600&family=Great+Vibes&display=swap');
      add('https://fonts.googleapis.com/css2?family=Dela+Gothic+One&display=swap&text=' + encodeURIComponent('特製究極攻撃すら使ってない！!'));
    }
  };

  /* Project selector progress + floating project switcher (always shows there are 3 projects) */
  var ProjNav = {
    ORDER: ['shaya', 'alessio', 'invite'],
    init: function () {
      var f = $('#pjFloat'); if (!f) return;
      this.f = f; var self = this;
      f.addEventListener('click', function (e) {
        var b = e.target.closest('[data-pj]'); if (!b) return;
        Design.show(b.dataset.pj);
        var top = $('#csSwitch'), sec = Design.sec;
        if (mode === 'slides') sec.scrollBy({ top: top.getBoundingClientRect().top - 140, behavior: reduced ? 'auto' : 'smooth' });
        else window.scrollTo({ top: top.getBoundingClientRect().top + window.scrollY - (isMobile() ? 90 : 130), behavior: reduced ? 'auto' : 'smooth' });
      });
      this.sync();
    },
    sync: function () {
      var i = this.ORDER.indexOf(Design.cur);
      var bar = $('.pj-bar i'); if (bar) bar.style.transform = 'translateX(' + (i * 100) + '%)';
      if (this.f) $$('[data-pj]', this.f).forEach(function (b) { b.classList.toggle('on', b.dataset.pj === Design.cur); });
    },
    tick: function () {
      if (!this.f) return;
      var top = $('#csSwitch').getBoundingClientRect(), sec = Design.sec.getBoundingClientRect();
      var show = top.bottom < 60 && sec.bottom >= innerHeight - 1 && !Lightbox.isOpen && !Box3D.full;
      if (show !== this.shown) { this.shown = show; this.f.classList.toggle('show', show); }
    }
  };

  /* Annotated dieline (Alessio box anatomy): pins, regions and legend highlight each other */
  var Anatomy = {
    init: function () {
      var el = $('#anat'); if (!el) return;
      var set = function (i, v) { $$('[data-i="' + i + '"]', el).forEach(function (x) { x.classList.toggle('hl', v); }); el.classList.toggle('focus', v); };
      $$('[data-i]', el).forEach(function (x) {
        if (x.classList.contains('anat-reg')) return;
        x.addEventListener('pointerenter', function () { set(x.dataset.i, true); });
        x.addEventListener('pointerleave', function () { set(x.dataset.i, false); });
        x.addEventListener('focus', function () { set(x.dataset.i, true); });
        x.addEventListener('blur', function () { set(x.dataset.i, false); });
      });
      $('[data-open-die]', el).addEventListener('click', function () { var im = $('.anat-stage img', el); Lightbox.open('alessio', im, this); });
    }
  };

  /* Invitation stage: two cards fanned in 3D, tap / toggle to bring one forward */
  var Invites = {
    CAP: { trop: 'Tropical gold · 65th', lemon: 'Fresh lemon · birthday' },
    init: function () {
      var st = $('#invStage'); if (!st) return;
      var self = this; this.st = st;
      var sp = document.createElement('div'); sp.className = 'inv-sparks'; sp.setAttribute('aria-hidden', 'true');
      for (var i = 0; i < 14; i++) { var s = document.createElement('i'); s.style.left = (8 + Math.random() * 84) + '%'; s.style.top = (12 + Math.random() * 70) + '%'; s.style.animationDelay = (-Math.random() * 3.4).toFixed(2) + 's'; sp.appendChild(s); }
      $('#invCanvas').appendChild(sp);
      $('#invPick').addEventListener('click', function (e) { var b = e.target.closest('[data-pick]'); if (b) self.front(b.dataset.pick); });
      $('#invCanvas').addEventListener('click', function (e) { var c = e.target.closest('[data-card]'); if (c) self.front(c.dataset.card); });
    },
    front: function (k) {
      this.st.dataset.front = k;
      $$('#invPick [data-pick]').forEach(function (b) { b.classList.toggle('on', b.dataset.pick === k); });
      $('#invCap').textContent = this.CAP[k];
    }
  };

  /* 3D folded box (Alessio) — drag to rotate, preset views, dynamic shading */
  var Box3D = {
    rx: -14, ry: -32, trx: -14, try_: -32, vx: 0, spin: true, drag: false,
    VIEWS: { front: [-8, 0], left: [-8, 90], right: [-8, -90], back: [-8, 180], top: [-70, 180] },
    init: function () {
      var stage = $('#boxStage'); if (!stage) return;
      var self = this; this.stage = stage; this.box = $('#box3d'); this.canvas = $('#boxCanvas');
      this.faces = { front: $('.bf-front', stage), back: $('.bf-back', stage), left: $('.bf-left', stage), right: $('.bf-right', stage), top: $('.bf-top', stage), bottom: $('.bf-bottom', stage) };
      this.floor = $('.box-floor', stage);
      $('#boxMode').addEventListener('click', function (e) {
        var b = e.target.closest('[data-mode]'); if (!b) return;
        $$('#boxMode [data-mode]').forEach(function (x) { x.classList.toggle('on', x === b); });
        stage.dataset.view = b.dataset.mode;
      });
      $$('[data-box-views]').forEach(function (g) { g.addEventListener('click', function (e) {
        var b = e.target.closest('[data-v]'); if (!b) return;
        self.setView(b.dataset.v);
      }); });
      this.bindDrag(this.canvas); this.bindDrag($('#bfCanvas'));
      this.apply();
      var loop = function () {
        if (self.full || (Design.cur === 'alessio' && sectionActive('design') && !document.hidden && stage.dataset.view !== 'flat')) self.step();
        requestAnimationFrame(loop);
      };
      requestAnimationFrame(loop);
    },
    bindDrag: function (cv) {
      if (!cv) return;
      var self = this, stage = this.stage, lx = 0, ly = 0, lt = 0;
      cv.addEventListener('pointerdown', function (e) {
        if (!self.full && stage.dataset.view === 'flat') return;
        self.drag = true; self.spin = false;
        lx = e.clientX; ly = e.clientY; lt = performance.now(); self.vx = 0;
        if (e.pointerType === 'mouse') try { cv.setPointerCapture(e.pointerId); } catch (x) {}
      });
      cv.addEventListener('pointermove', function (e) {
        if (!self.drag) return;
        var dx = e.clientX - lx, dy = e.clientY - ly, now = performance.now();
        if (e.pointerType !== 'mouse' && Math.abs(dy) > Math.abs(dx) * 1.2) return;
        self.try_ += dx * .55; self.trx = clamp(self.trx - dy * .4, -80, 40);
        self.vx = dx / Math.max(1, now - lt) * 10; lx = e.clientX; ly = e.clientY; lt = now;
      });
      var up = function () { if (self.drag) self.lastUp = performance.now(); self.drag = false; };
      cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up); cv.addEventListener('pointerleave', function (e) { if (e.pointerType !== 'mouse') up(); });
    },
    openFull: function (trigger) {
      var m = $('#boxFull'); if (!m || this.full) return;
      this.full = true; this.trigger = trigger || null;
      $('#bfCanvas').appendChild($('.box-scene', this.stage));
      m.hidden = false; void m.offsetWidth; m.classList.add('open');
      document.body.classList.add('has-modal');
      this.setView('spin');
      setTimeout(function () { $('#bfClose').focus({ preventScroll: true }); }, 60);
    },
    closeFull: function () {
      var m = $('#boxFull'), self = this; if (!this.full) return;
      this.full = false; m.classList.remove('open');
      $('#boxCanvas').insertBefore($('.box-scene', m), $('#boxCanvas .box-flat'));
      setTimeout(function () { if (!self.full) m.hidden = true; }, 400);
      if (!Sheet.isOpen() && !Viewer.isOpen && !Lightbox.isOpen) document.body.classList.remove('has-modal');
      if (this.trigger && this.trigger.focus) this.trigger.focus({ preventScroll: true });
    },
    markView: function (v) { $$('[data-box-views] [data-v]').forEach(function (b) { b.classList.toggle('on', b.dataset.v === v); }); },
    setView: function (v) {
      this.markView(v);
      if (v === 'spin') { this.spin = true; this.trx = -14; return; }
      var t = this.VIEWS[v]; if (!t) return;
      this.spin = false; this.vx = 0;
      var d = ((t[1] - this.try_) % 360 + 540) % 360 - 180;
      this.try_ += d; this.trx = t[0];
    },
    step: function () {
      if (!this.spin && !this.drag && performance.now() - (this.lastUp || 0) > 1600) { this.spin = true; this.trx = -14; }
      if (this.spin && !reduced) this.try_ += .28;
      else if (!this.drag && Math.abs(this.vx) > .02) { this.try_ += this.vx; this.vx *= .93; }
      this.rx += (this.trx - this.rx) * .12; this.ry += (this.try_ - this.ry) * .12;
      this.apply();
    },
    apply: function () {
      this.box.style.setProperty('--rx', this.rx.toFixed(2) + 'deg');
      this.box.style.setProperty('--ry', this.ry.toFixed(2) + 'deg');
      // dynamic shading: light from upper-left-front
      var ax = this.rx * Math.PI / 180, ay = this.ry * Math.PI / 180;
      var cx = Math.cos(ax), sx = Math.sin(ax), cy = Math.cos(ay), sy = Math.sin(ay);
      var L = [-.35, -.55, .76], f = this.faces;
      var N = { front: [0, 0, 1], back: [0, 0, -1], right: [1, 0, 0], left: [-1, 0, 0], top: [0, -1, 0], bottom: [0, 1, 0] };
      Object.keys(N).forEach(function (k) {
        var n = N[k], x = n[0] * cy + n[2] * sy, z = -n[0] * sy + n[2] * cy, y = n[1];
        var y2 = y * cx - z * sx, z2 = y * sx + z * cx;
        var d = x * L[0] + y2 * L[1] + z2 * L[2];
        if (f[k]) f[k].style.setProperty('--sh', clamp((.9 - d) * .32, 0, .42).toFixed(3));
      });
      if (this.floor) this.floor.style.setProperty('--fs', (1 + Math.abs(Math.sin(ay)) * .12).toFixed(3));
    }
  };

  /* Storefront band — day/evening reveal, 3D parallax, hotspots, scroll entrance */
  var Storefront = {
    init: function () {
      var band = $('#storeBand'); if (!band) return;
      var self = this; this.band = band; this.stage = $('#sbStage'); this.layer = $('.sb-layer', band); this.started = false;
      band.style.setProperty('--p', reduced ? 1 : 0);
      // ambient backdrop reuses the same images (no extra file weight)
      $('.sb-ambient .a-day', band).style.backgroundImage = 'url("' + $('.sb-day', band).getAttribute('src') + '")';
      $('.sb-ambient .a-night', band).style.backgroundImage = 'url("' + $('.sb-night', band).getAttribute('src') + '")';
      var tg = $('#sbToggle');
      var flip = function () {
        var r = tg.getBoundingClientRect(), lr = self.layer.getBoundingClientRect();
        band.style.setProperty('--cx', ((r.left + r.width / 2 - lr.left) / lr.width * 100).toFixed(1) + '%');
        band.style.setProperty('--cy', ((r.top + r.height / 2 - lr.top) / lr.height * 100).toFixed(1) + '%');
        var night = band.dataset.time !== 'night';
        band.dataset.time = night ? 'night' : 'day';
        tg.setAttribute('aria-checked', night);
        $('#sbMood').innerHTML = night ? 'Mood · <b>Evening</b>' : 'Mood · <b>Day</b>';
        var fl = $('.sb-flash', band); fl.classList.remove('go'); void fl.offsetWidth; fl.classList.add('go');
        tg.classList.remove('nudge'); $('.sb-hint', band).classList.add('gone');
      };
      tg.addEventListener('click', flip);
      tg.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); flip(); } });
      $('#sbExpand').addEventListener('click', function () {
        var img = $(band.dataset.time === 'night' ? '.sb-night' : '.sb-day', band); Lightbox.open('shaya', img, this);
      });
      band.addEventListener('click', function (e) {
        var s = e.target.closest('[data-show]'); if (!s) return;
        var img = $('img[data-lb][data-title="' + s.dataset.show + '"]', Design.sec); if (img) Lightbox.open('shaya', img, s);
      });
      // hovering a pulsing dot or its artwork lights up the matching dashed outline
      $$('[data-k]', band).forEach(function (el) {
        var on = function (v) { return function () { $$('.sign-hit[data-k="' + el.dataset.k + '"]', el.closest('.spots')).forEach(function (h) { h.classList.toggle('hl', v); }); }; };
        el.addEventListener('pointerenter', on(true)); el.addEventListener('pointerleave', on(false));
        el.addEventListener('focus', on(true)); el.addEventListener('blur', on(false));
      });
    },
    tick: function () {
      if (!this.band || reduced || Design.cur !== 'shaya') return;
      var now = performance.now();
      if (!this.started) {
        var r = this.band.getBoundingClientRect();
        if (r.height && r.top < innerHeight * .8) { this.started = true; this.t0 = now; }
        else return;
      }
      if (this.done) return;
      var t = clamp((now - this.t0) / 1500, 0, 1), p = 1 - Math.pow(1 - t, 4);
      this.band.style.setProperty('--p', p.toFixed(4));
      if (t >= 1) this.done = true;
    }
  };

  /* In-store shelf mockup (Alessio): hotspots + linked dashed outlines, click opens 3D box full screen */
  var Shelf = {
    init: function () {
      var band = $('#shelfBand'); if (!band) return;
      var self = this; this.band = band; this.started = false;
      band.style.setProperty('--p', reduced ? 1 : 0);
      $('.sb-ambient .a-day', band).style.backgroundImage = 'url("' + $('.shelf-img', band).getAttribute('src') + '")';
      $$('[data-k]', band).forEach(function (el) {
        var on = function (v) { return function () { $$('.sign-hit[data-k="' + el.dataset.k + '"]', band).forEach(function (h) { h.classList.toggle('hl', v); }); }; };
        el.addEventListener('pointerenter', on(true)); el.addEventListener('pointerleave', on(false));
        el.addEventListener('focus', on(true)); el.addEventListener('blur', on(false));
      });
      band.addEventListener('click', function (e) {
        var t = e.target.closest('[data-act]'); if (!t) return;
        if (t.dataset.act === '3d') Box3D.openFull(t);
        else Lightbox.open('alessio-store', $('.shelf-img', band), t);
      });
      $('#bfClose').addEventListener('click', function () { Box3D.closeFull(); });
      $('#boxFull').addEventListener('click', function (e) { if (e.target.id === 'boxFull') Box3D.closeFull(); });
    },
    tick: function () {
      if (!this.band || reduced || Design.cur !== 'alessio' || this.done) return;
      var now = performance.now();
      if (!this.started) {
        var r = this.band.getBoundingClientRect();
        if (r.height && r.top < innerHeight * .8) { this.started = true; this.t0 = now; } else return;
      }
      var t = clamp((now - this.t0) / 1500, 0, 1);
      this.band.style.setProperty('--p', (1 - Math.pow(1 - t, 4)).toFixed(4));
      if (t >= 1) this.done = true;
    }
  };

  /* Printed-invitation mockup: hotspots + linked outlines, click opens the full invitation */
  var InvMock = {
    init: function () {
      var band = $('#invBand'); if (!band) return;
      this.band = band; band.style.setProperty('--p', reduced ? 1 : 0);
      $('.sb-ambient .a-day', band).style.backgroundImage = 'url("' + $('.inv-mock-img', band).getAttribute('src') + '")';
      $$('[data-k]', band).forEach(function (el) {
        var on = function (v) { return function () { $$('.inv-poly[data-k="' + el.dataset.k + '"],.inv-tag[data-k="' + el.dataset.k + '"],.spot[data-k="' + el.dataset.k + '"]', band).forEach(function (h) { h.classList.toggle('hl', v); }); }; };
        el.addEventListener('pointerenter', on(true)); el.addEventListener('pointerleave', on(false));
        el.addEventListener('focus', on(true)); el.addEventListener('blur', on(false));
      });
      band.addEventListener('click', function (e) {
        var s = e.target.closest('[data-show]'); if (!s) return;
        var img = $('img[data-lb="invite"][data-title="' + s.dataset.show + '"]', Design.sec); if (img) Lightbox.open('invite', img, s);
      });
    },
    tick: function () {
      if (!this.band || reduced || Design.cur !== 'invite' || this.done) return;
      var now = performance.now();
      if (!this.started) { var r = this.band.getBoundingClientRect(); if (r.height && r.top < innerHeight * .8) { this.started = true; this.t0 = now; } else return; }
      var k = clamp((now - this.t0) / 1500, 0, 1);
      this.band.style.setProperty('--p', (1 - Math.pow(1 - k, 4)).toFixed(4));
      if (k >= 1) this.done = true;
    }
  };

  /* Animated background: pizza doodles (Shaya) / sea of clouds (Alessio) */
  var Scene = {
    wt: { shaya: 1, alessio: 0, invite: 0 }, target: 'shaya',
    DOODLES: [
      'M0 -20 L16 18 Q0 25 -16 18 Z M-18 22 Q0 31 18 22 M-4 -3 a4 4 0 1 0 8 0 a4 4 0 1 0 -8 0 M-8.5 10 a3.5 3.5 0 1 0 7 0 a3.5 3.5 0 1 0 -7 0 M2.5 11 a3.5 3.5 0 1 0 7 0 a3.5 3.5 0 1 0 -7 0',
      'M-13 0 a13 13 0 1 0 26 0 a13 13 0 1 0 -26 0 M-7 -4 a2 2 0 1 0 4 0 a2 2 0 1 0 -4 0 M3 3 a2 2 0 1 0 4 0 a2 2 0 1 0 -4 0 M-4.5 7 a1.5 1.5 0 1 0 3 0 a1.5 1.5 0 1 0 -3 0',
      'M-18 10 L18 10 L18 -4 L-18 -12 Z M-9 2 a3 3 0 1 0 6 0 a3 3 0 1 0 -6 0 M6 -1 a2 2 0 1 0 4 0 a2 2 0 1 0 -4 0',
      'M-15 8 Q-2 15 12 -5 Q14 -12 9 -13 Q4 -1 -15 3 Z M10 -12 Q12 -19 17 -19',
      'M-15 1 Q0 -22 15 1 Z M-5 1 L-6 13 L6 13 L5 1',
      'M-12 -8 Q-2 -16 6 -6 Q12 2 4 8 Q-6 12 -12 4 Q-16 -2 -12 -8 Z M4 8 L13 15 M11 18 a3 3 0 1 0 6 0 a3 3 0 1 0 -6 0 M14 13 a3 3 0 1 0 6 0 a3 3 0 1 0 -6 0',
      'M0 -11 Q2 -2 11 0 Q2 2 0 11 Q-2 2 -11 0 Q-2 -2 0 -11 Z',
      'M-16 0 q4 -7 8 0 t8 0 t8 0 t8 0',
      'M-10 6 Q-12 -4 -4 -6 Q0 -14 8 -8 Q16 -6 12 4 Z M-6 10 L10 10'
    ],
    init: function () {
      var c = $('#dzCanvas'); if (!c || !c.getContext || !window.Path2D) return;
      var self = this; this.c = c; this.ctx = c.getContext('2d');
      this.paths = this.DOODLES.map(function (d) { return new Path2D(d); });
      this.mx = 0; this.my = 0; this.tmx = 0; this.tmy = 0; this.t = 0;
      this.setMode(Design.cur); var self0 = this; Object.keys(this.wt).forEach(function (k) { self0.wt[k] = k === self0.target ? 1 : 0; });
      this.resize();
      window.addEventListener('resize', debounce(function () { self.resize(); }, 160));
      window.addEventListener('pointermove', function (e) { self.tmx = e.clientX / innerWidth - .5; self.tmy = e.clientY / innerHeight - .5; }, { passive: true });
      var last = performance.now();
      var loop = function (now) {
        var dt = Math.min(48, now - last); last = now;
        if (sectionActive('design') && !document.hidden) {
          Storefront.tick(); Shelf.tick(); InvMock.tick(); ScrollFX.tick(); ProjNav.tick();
          if (!reduced || self.dirty) { self.step(reduced ? 0 : dt); self.dirty = false; }
        } else if (ProjNav.shown) { ProjNav.shown = false; ProjNav.f.classList.remove('show'); }
        requestAnimationFrame(loop);
      };
      requestAnimationFrame(loop);
    },
    setMode: function (id) { var self = this; this.target = id; this.dirty = true; if (reduced) Object.keys(this.wt).forEach(function (k) { self.wt[k] = k === id ? 1 : 0; }); },
    rnd: function (a, b) { return a + Math.random() * (b - a); },
    resize: function () {
      var dpr = Math.min(1.5, window.devicePixelRatio || 1), w = innerWidth, h = innerHeight;
      this.w = w; this.h = h; this.c.width = Math.round(w * dpr); this.c.height = Math.round(h * dpr);
      this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      this.build(); this.dirty = true;
    },
    build: function () {
      var w = this.w, h = this.h, R = this.rnd.bind(this), i;
      var COLS = ['rgba(216,96,36,.42)', 'rgba(252,168,12,.6)', 'rgba(192,0,0,.3)'];
      var n = Math.min(42, Math.round(w * h / 30000));
      this.doodles = [];
      for (i = 0; i < n; i++) this.doodles.push({ p: i % this.paths.length, x: R(0, w), y: R(0, h), s: R(.8, 1.7), r: R(0, 6.28), vr: R(-.0004, .0004), vy: R(.008, .022), sw: R(6, 22), ph: R(0, 6.28), d: R(.3, 1), c: COLS[i % 3] });
      this.crumbs = [];
      for (i = 0; i < Math.round(n * 1.6); i++) this.crumbs.push({ x: R(0, w), y: R(0, h), s: R(2, 5.5), vy: R(.012, .035), r: R(0, 6.28), vr: R(-.002, .002), k: i % 3, d: R(.4, 1.2), ph: R(0, 6.28) });
      // cloud sprites
      this.puffs = [this.cloud(360, 170), this.cloud(480, 210), this.cloud(300, 140), this.cloud(560, 230)];
      this.bankA = this.bank(1600, 380, 'rgba(196,224,242,1)');
      this.bankB = this.bank(1800, 420, '#ffffff');
      this.clouds = [];
      for (i = 0; i < 9; i++) this.clouds.push({ sp: this.puffs[i % 4], x: R(-200, w), y: R(.06, .5) * h, sc: R(.45, 1.05), v: R(.006, .018), d: R(.2, .8), a: R(.7, 1) });
      this.leaves = [];
      var LC = ['rgba(50,80,60,.55)', 'rgba(78,140,58,.5)', 'rgba(220,160,0,.7)', 'rgba(140,70,0,.45)', 'rgba(240,200,10,.65)'];
      for (i = 0; i < Math.min(30, Math.round(w * h / 42000)); i++) this.leaves.push({ k: i % 4, x: R(0, w), y: R(-h, h), s: R(.7, 1.5), r: R(0, 6.28), vr: R(-.0008, .0008), vy: R(.012, .03), sw: R(20, 60), ph: R(0, 6.28), d: R(.3, 1), c: LC[i % LC.length] });
      this.glints = [];
      for (i = 0; i < 40; i++) this.glints.push({ x: R(0, w), y: R(0, h), s: R(1, 2.6), ph: R(0, 6.28), sp: R(.0015, .004) });
      this.motes = [];
      for (i = 0; i < 46; i++) this.motes.push({ x: R(0, w), y: R(0, h), s: R(.8, 2.4), vy: R(.006, .02), ph: R(0, 6.28) });
      this.bx = 0;
    },
    cloud: function (w, h) {
      var oc = document.createElement('canvas'); oc.width = w; oc.height = h; var g = oc.getContext('2d');
      var pass = function (col, dy, a) {
        for (var i = 0; i < 26; i++) {
          var t = Math.random(), x = w * (.14 + .72 * t), env = 1 - Math.abs(t - .5) * 1.25;
          var r = h * (.16 + .2 * Math.random()) * Math.max(.35, env), y = h * .68 - r * Math.random() * .9 * env + dy;
          var gr = g.createRadialGradient(x, y, 0, x, y, r);
          gr.addColorStop(0, col.replace('A', a)); gr.addColorStop(.6, col.replace('A', a * .9)); gr.addColorStop(1, col.replace('A', 0));
          g.fillStyle = gr; g.beginPath(); g.arc(x, y, r, 0, 6.283); g.fill();
        }
      };
      pass('rgba(150,195,228,A)', h * .07, .55); pass('rgba(255,255,255,A)', 0, 1);
      return oc;
    },
    bank: function (w, h, base) {
      var oc = document.createElement('canvas'); oc.width = w; oc.height = h; var g = oc.getContext('2d'), base_y = h * .42;
      var shade = base === '#ffffff' ? 'rgba(170,208,234,A)' : 'rgba(140,185,220,A)', top = base === '#ffffff' ? 'rgba(255,255,255,A)' : 'rgba(214,236,250,A)';
      var puff = function (x, y, r, col, a) {
        [-w, 0, w].forEach(function (o) {
          var gr = g.createRadialGradient(x + o, y, 0, x + o, y, r);
          gr.addColorStop(0, col.replace('A', a)); gr.addColorStop(.62, col.replace('A', a * .92)); gr.addColorStop(1, col.replace('A', 0));
          g.fillStyle = gr; g.beginPath(); g.arc(x + o, y, r, 0, 6.283); g.fill();
        });
      };
      var i, x, r;
      for (i = 0; i < 48; i++) { x = Math.random() * w; r = h * (.14 + Math.random() * .2); puff(x, base_y - r * .35 + h * .06, r, shade, .6); }
      for (i = 0; i < 64; i++) { x = Math.random() * w; r = h * (.12 + Math.random() * .2); puff(x, base_y - r * Math.random() * .6, r, top, 1); }
      var lg = g.createLinearGradient(0, base_y, 0, h);
      lg.addColorStop(0, top.replace('A', 1)); lg.addColorStop(1, top.replace('A', 1));
      g.fillStyle = lg; g.fillRect(0, base_y, w, h - base_y);
      return oc;
    },
    step: function (dt) {
      var ctx = this.ctx, w = this.w, h = this.h;
      this.t += dt; this.mx += (this.tmx - this.mx) * .05; this.my += (this.tmy - this.my) * .05;
      var k = reduced ? 1 : Math.min(1, dt / 520) * 2.2, self = this, W = this.wt;
      Object.keys(W).forEach(function (m) { var tv = m === self.target ? 1 : 0; W[m] += (tv - W[m]) * (reduced ? 1 : k); if (Math.abs(tv - W[m]) < .002) W[m] = tv; });
      ctx.clearRect(0, 0, w, h);
      // draw the incoming scene on top of the others so the crossfade reads cleanly
      ['shaya', 'alessio', 'invite'].sort(function (a, b) { return (a === self.target) - (b === self.target); }).forEach(function (m) {
        var a = W[m]; if (a <= .003) return;
        ctx.globalAlpha = m === self.target ? a : 1;
        if (m === 'shaya') self.pizza(dt); else if (m === 'alessio') self.sky(dt); else self.botanic(dt);
      });
      ctx.globalAlpha = 1;
    },
    pizza: function (dt) {
      var ctx = this.ctx, w = this.w, h = this.h, t = this.t, mx = this.mx, my = this.my, self = this, ga = ctx.globalAlpha;
      var bg = ctx.createLinearGradient(0, 0, 0, h); bg.addColorStop(0, '#FFF8EE'); bg.addColorStop(1, '#FFEFD9');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
      var gl = ctx.createRadialGradient(w * .85, h * .15, 0, w * .85, h * .15, w * .5); gl.addColorStop(0, 'rgba(252,168,12,.16)'); gl.addColorStop(1, 'rgba(252,168,12,0)');
      ctx.fillStyle = gl; ctx.fillRect(0, 0, w, h);
      ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      this.doodles.forEach(function (o) {
        o.y -= o.vy * dt; o.r += o.vr * dt;
        if (o.y < -50) { o.y = h + 50; o.x = Math.random() * w; }
        var x = o.x + Math.sin(t * .0006 + o.ph) * o.sw + mx * 46 * o.d, y = o.y + my * 30 * o.d;
        ctx.save(); ctx.translate(x, y); ctx.rotate(o.r + Math.sin(t * .0008 + o.ph) * .25); ctx.scale(o.s, o.s);
        ctx.globalAlpha = ga * (.55 + .45 * o.d);
        ctx.strokeStyle = o.c; ctx.lineWidth = 2.1 / o.s; ctx.stroke(self.paths[o.p]);
        if (o.p === 1) { ctx.fillStyle = 'rgba(192,0,0,.07)'; ctx.fill(self.paths[o.p]); }
        ctx.restore();
      });
      this.crumbs.forEach(function (o) {
        o.y += o.vy * dt; o.r += o.vr * dt;
        if (o.y > h + 20) { o.y = -20; o.x = Math.random() * w; }
        var x = o.x + Math.sin(t * .001 + o.ph) * 10 + mx * 60 * o.d, y = o.y + my * 40 * o.d;
        ctx.save(); ctx.translate(x, y); ctx.rotate(o.r); ctx.globalAlpha = ga * .75;
        if (o.k === 0) { ctx.fillStyle = 'rgba(192,0,0,.45)'; ctx.beginPath(); ctx.arc(0, 0, o.s, 0, 6.283); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.beginPath(); ctx.arc(-o.s * .3, -o.s * .3, o.s * .28, 0, 6.283); ctx.fill(); }
        else if (o.k === 1) { ctx.fillStyle = 'rgba(252,168,12,.65)'; ctx.beginPath(); ctx.moveTo(0, -o.s * 1.2); ctx.lineTo(o.s, o.s); ctx.lineTo(-o.s, o.s); ctx.closePath(); ctx.fill(); }
        else { ctx.fillStyle = 'rgba(240,192,120,.85)'; ctx.fillRect(-o.s * .6, -o.s * .3, o.s * 1.2, o.s * .6); }
        ctx.restore();
      });
      ctx.globalAlpha = ga;
    },
    botanic: function (dt) {
      var ctx = this.ctx, w = this.w, h = this.h, t = this.t, mx = this.mx, my = this.my, ga = ctx.globalAlpha;
      var bg = ctx.createLinearGradient(0, 0, 0, h); bg.addColorStop(0, '#fbfaf3'); bg.addColorStop(1, '#eef2e2');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
      var g1 = ctx.createRadialGradient(w * .12, h * .2, 0, w * .12, h * .2, w * .45); g1.addColorStop(0, 'rgba(220,160,0,.12)'); g1.addColorStop(1, 'rgba(220,160,0,0)');
      ctx.fillStyle = g1; ctx.fillRect(0, 0, w, h);
      var g2 = ctx.createRadialGradient(w * .9, h * .8, 0, w * .9, h * .8, w * .5); g2.addColorStop(0, 'rgba(78,140,58,.12)'); g2.addColorStop(1, 'rgba(78,140,58,0)');
      ctx.fillStyle = g2; ctx.fillRect(0, 0, w, h);
      this.leaves.forEach(function (o) {
        o.y += o.vy * dt; o.r += o.vr * dt;
        if (o.y > h + 80) { o.y = -80; o.x = Math.random() * w; }
        var x = o.x + Math.sin(t * .0005 + o.ph) * o.sw + mx * 50 * o.d, y = o.y + my * 30 * o.d;
        ctx.save(); ctx.translate(x, y); ctx.rotate(o.r + Math.sin(t * .0007 + o.ph) * .5); ctx.scale(o.s, o.s);
        ctx.globalAlpha = ga * (.45 + .45 * o.d); ctx.fillStyle = o.c; ctx.strokeStyle = o.c;
        if (o.k === 0) {           // simple leaf with midrib
          ctx.beginPath(); ctx.moveTo(0, -26); ctx.quadraticCurveTo(16, -4, 0, 26); ctx.quadraticCurveTo(-16, -4, 0, -26); ctx.fill();
          ctx.globalAlpha = ga * .5; ctx.strokeStyle = '#fff'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(0, -22); ctx.lineTo(0, 24); ctx.stroke();
        } else if (o.k === 1) {    // palm frond
          ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(0, 30); ctx.lineTo(0, -30); ctx.stroke();
          for (var j = -3; j <= 3; j++) { ctx.beginPath(); ctx.ellipse(-8, j * 8, 9, 2.6, -.5, 0, 6.283); ctx.fill(); ctx.beginPath(); ctx.ellipse(8, j * 8, 9, 2.6, .5, 0, 6.283); ctx.fill(); }
        } else if (o.k === 2) {    // lemon slice
          ctx.globalAlpha = ga * (.35 + .35 * o.d); ctx.fillStyle = 'rgba(240,200,10,.8)'; ctx.beginPath(); ctx.arc(0, 0, 15, 0, 6.283); ctx.fill();
          ctx.strokeStyle = 'rgba(255,250,225,.95)'; ctx.lineWidth = 1.4;
          for (var q = 0; q < 8; q++) { ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(q * .785) * 13, Math.sin(q * .785) * 13); ctx.stroke(); }
          ctx.beginPath(); ctx.arc(0, 0, 13, 0, 6.283); ctx.stroke();
        } else {                   // long slender leaf
          ctx.beginPath(); ctx.moveTo(0, -34); ctx.quadraticCurveTo(9, 0, 0, 34); ctx.quadraticCurveTo(-9, 0, 0, -34); ctx.fill();
        }
        ctx.restore();
      });
      var gp = this.glints; ctx.fillStyle = '#E8BE28';
      gp.forEach(function (o) { ctx.globalAlpha = ga * Math.max(0, Math.sin(t * o.sp + o.ph)) * .8; ctx.beginPath(); ctx.arc(o.x + mx * 14, o.y + my * 10, o.s, 0, 6.283); ctx.fill(); });
      ctx.globalAlpha = ga;
    },
    sky: function (dt) {
      var ctx = this.ctx, w = this.w, h = this.h, t = this.t, mx = this.mx, my = this.my, ga = ctx.globalAlpha;
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#6cbbe8'); bg.addColorStop(.45, '#a9daf4'); bg.addColorStop(.8, '#dff1fb'); bg.addColorStop(1, '#f4fbff');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
      // sun + god rays
      var sx = w * .82 + mx * -30, sy = h * .1 + my * -20;
      var sg = ctx.createRadialGradient(sx, sy, 0, sx, sy, w * .45);
      sg.addColorStop(0, 'rgba(255,255,240,.95)'); sg.addColorStop(.08, 'rgba(255,250,220,.6)'); sg.addColorStop(.4, 'rgba(255,255,255,.12)'); sg.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = sg; ctx.fillRect(0, 0, w, h);
      ctx.save(); ctx.translate(sx, sy); ctx.rotate(t * .00004);
      for (var i = 0; i < 9; i++) {
        ctx.rotate(6.283 / 9); ctx.globalAlpha = ga * (.06 + .03 * Math.sin(t * .0007 + i));
        ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(w * 1.2, -w * .06); ctx.lineTo(w * 1.2, w * .06); ctx.closePath(); ctx.fill();
      }
      ctx.restore(); ctx.globalAlpha = ga;
      // floating clouds
      var self = this;
      this.clouds.forEach(function (o) {
        o.x += o.v * dt; var cw = o.sp.width * o.sc;
        if (o.x > w + 40) { o.x = -cw - Math.random() * 200; o.y = (.06 + Math.random() * .44) * h; }
        ctx.globalAlpha = ga * o.a;
        ctx.drawImage(o.sp, o.x + mx * 50 * o.d, o.y + my * 26 * o.d, cw, o.sp.height * o.sc);
      });
      ctx.globalAlpha = ga;
      // sea of clouds — two scrolling banks
      this.bx += dt;
      var drawBank = function (sp, speed, yFrac, scale, par, a) {
        var bw = sp.width * scale, bh = sp.height * scale, off = (self.bx * speed + mx * 80 * par) % bw;
        var y = h * yFrac + my * 30 * par + Math.sin(t * .0005 * (1 + par)) * 6;
        ctx.globalAlpha = ga * a;
        for (var x = -off - bw; x < w + bw; x += bw) ctx.drawImage(sp, x, y, bw + 1, bh);
        if (y + bh < h) { ctx.fillStyle = sp === self.bankB ? '#fff' : '#d6ecfa'; ctx.fillRect(0, y + bh - 1, w, h - y - bh + 1); }
      };
      drawBank(this.bankA, .012, .52, Math.max(1, w / 1400), .45, .85);
      drawBank(this.bankB, .024, .66, Math.max(1.1, w / 1300), 1, 1);
      // light motes
      ctx.fillStyle = '#fff';
      this.motes.forEach(function (o) {
        o.y -= o.vy * dt; if (o.y < -10) { o.y = h + 10; o.x = Math.random() * w; }
        ctx.globalAlpha = ga * (.35 + .35 * Math.sin(t * .002 + o.ph));
        ctx.beginPath(); ctx.arc(o.x + Math.sin(t * .0007 + o.ph) * 12 + mx * 20, o.y, o.s, 0, 6.283); ctx.fill();
      });
      ctx.globalAlpha = ga;
    }
  };

  /* Entrance motion for the design section — triggers once when an element comes into view,
     then always plays to completion (never left half-finished), in standard scroll and in slides */
  function layoutTop(el) {   // viewport top ignoring the element's own entrance transform
    var p = el.parentNode, rp = p.getBoundingClientRect();
    return el.offsetParent === p ? rp.top + p.clientTop + el.offsetTop : rp.top + el.offsetTop - p.offsetTop;
  }
  var ScrollFX = {
    els: [],
    init: function () {
      var sec = $('#design'); if (!sec) return;
      this.sec = sec;
      $$('.sx-stagger', sec).forEach(function (g) { Array.prototype.forEach.call(g.children, function (c, i) { c.style.setProperty('--i', i); }); });
      $$('.g-type', sec).forEach(function (card) { $$('.sx-row', card).forEach(function (r, i) { r.style.setProperty('--i', i); }); });
      var fans = $$('.apps.flyers [data-sx="fan"]', sec);
      fans.forEach(function (a, i) { a.style.setProperty('--fx', i - (fans.length - 1) / 2); });
      var v0 = reduced ? 1 : 0;
      this.els = $$('[data-sx]', sec).filter(function (el) { return el.dataset.sx !== 'hero'; }).map(function (el) {
        el.style.setProperty('--sp', v0);
        return { el: el, t: el.dataset.sx, p: v0, t0: null, g: .5, lg: -1 };
      });
      if (!reduced) sec.classList.add('sx-on');
    },
    tick: function () {
      if (reduced || !this.els.length) return;
      var vh = innerHeight, sec = this.sec, now = performance.now(), queued = 0;
      var atEnd = mode === 'slides' ? sec.scrollTop + sec.clientHeight >= sec.scrollHeight - 4 : (window.scrollY + vh >= document.documentElement.scrollHeight - 4);
      this.els.forEach(function (o) {
        var r = null;
        if (o.t0 === null) {
          var h = o.el.offsetHeight, top = h ? layoutTop(o.el) : 0;
          if (h && (top < vh * .86 || (atEnd && top < vh))) {
            o.t0 = now + queued * 110; queued++;
            o.dur = o.t === 'fan' ? 1300 : o.t === 'head' ? 950 : 1150;
          }
        }
        if (o.t0 !== null && o.p < 1) {
          var t = clamp((now - o.t0) / o.dur, 0, 1);
          o.p = t >= 1 ? 1 : 1 - Math.pow(1 - t, 4);
          o.el.style.setProperty('--sp', o.p.toFixed(4));
        }
        if (o.t === 'head') {   // decorative ghost word keeps drifting with scroll (does not affect layout)
          r = r || o.el.getBoundingClientRect(); if (!r.height) return;
          var tg = clamp((vh - r.top) / (vh + r.height), 0, 1);
          o.g += (tg - o.g) * .12;
          if (Math.abs(o.g - o.lg) > .0008) { o.lg = o.g; o.el.style.setProperty('--sg', o.g.toFixed(4)); }
        }
      });
    }
  };

  /* ------------------------------------------------------------------
     Selected Works spotlight — featured project in a 3D laptop + phone,
     live pages auto-scroll like a showreel, auto-advances between projects
     ------------------------------------------------------------------ */
  var Spotlight = {
    i: 0, list: [], mounted: false, autoMs: 9000,
    init: function () {
      var el = $('#workSpot'); if (!el) return;
      var self = this; this.el = el;
      $('#wsPrev').addEventListener('click', function () { self.go(self.i - 1, true); });
      $('#wsNext').addEventListener('click', function () { self.go(self.i + 1, true); });
      $('#wsDots').addEventListener('click', function (e) { var b = e.target.closest('[data-i]'); if (b) self.go(+b.dataset.i, true); });
      $('#wsOpen').addEventListener('click', function () { self.open('desktop'); });
      $('#wsDevs').addEventListener('click', function (e) { var b = e.target.closest('[data-dev]'); if (b) self.open(b.dataset.dev); });
      var stage = $('.ws-stage', el), rig = $('.ws-rig', el);
      stage.addEventListener('click', function () { self.open('desktop'); });
      if (finePointer && !reduced) {
        stage.addEventListener('pointermove', function (e) {
          var r = stage.getBoundingClientRect();
          rig.style.setProperty('--tx', ((e.clientX - r.left) / r.width - .5).toFixed(3));
          rig.style.setProperty('--ty', ((e.clientY - r.top) / r.height - .5).toFixed(3));
        });
        stage.addEventListener('pointerleave', function () { rig.style.setProperty('--tx', 0); rig.style.setProperty('--ty', 0); });
      }
      el.addEventListener('pointerenter', function () { self.hover = true; el.classList.add('paused'); });
      el.addEventListener('pointerleave', function () { self.hover = false; el.classList.remove('paused'); });
      if ('IntersectionObserver' in window) {
        new IntersectionObserver(function (es) {
          es.forEach(function (en) { self.visible = en.isIntersecting; if (en.isIntersecting) self.mount(); });
        }, { rootMargin: '200px 0px' }).observe(el);
      }
      // play / pause the showreel scroll + auto-advance only while the section is on screen
      setInterval(function () {
        var act = self.visible && sectionActive('work') && !document.hidden && !modalOpen();
        if (act !== self.active) { self.active = act; self.scrollFrames(act); }
        if (act && !self.hover && !reduced && self.list.length > 1) {
          self.elapsed = (self.elapsed || 0) + 250;
          if (self.elapsed >= self.autoMs) self.go(self.i + 1);
        }
      }, 250);
    },
    render: function () {
      if (!this.el) return;
      this.list = Store.list.slice();
      this.el.hidden = !this.list.length; $('#wsAllHead').hidden = !this.list.length;
      if (!this.list.length) return;
      if (this.i >= this.list.length) this.i = 0;
      var self = this;
      $('#wsDots').innerHTML = this.list.map(function (p, i) { return '<button type="button" data-i="' + i + '" aria-label="Show ' + esc(p.title) + '"></button>'; }).join('');
      $('#wsTot').textContent = pad2(this.list.length);
      this.stats();
      this.paint(); if (this.mounted) this.fill();
      this.el.style.setProperty('--auto', this.autoMs + 'ms');
    },
    stats: function () {
      var l = this.list, tech = {};
      l.forEach(function (p) { techList(p.tech).forEach(function (t) { tech[t.toLowerCase()] = 1; }); });
      var vals = { p: l.length, l: l.filter(function (p) { return !!p.html; }).length, t: Object.keys(tech).length };
      $$('#wStats [data-k]').forEach(function (b) { b.dataset.target = vals[b.dataset.k]; if (!b.dataset.done) b.textContent = '0'; else b.textContent = vals[b.dataset.k]; });
    },
    countUp: function () {
      $$('#wStats [data-k]').forEach(function (b) {
        if (b.dataset.done) return; b.dataset.done = 1;
        var n = +b.dataset.target || 0;
        if (reduced) { b.textContent = n; return; }
        tween(1300, function (p) { b.textContent = Math.round(n * p); }, ease.outCubic);
      });
    },
    lockHeights: function () {
      var t = $('#wsTitle'), d = $('#wsDesc'), te = $('#wsTech'), info = t && t.closest('.ws-info');
      if (!t || !info || !info.clientWidth) return;
      var w = info.clientWidth; if (w === this.lockW && this.lockN === this.list.length) return;
      this.lockW = w; this.lockN = this.list.length;
      var keep = [t.textContent, d.textContent, te.innerHTML], mt = 0, md = 0, mx = 0;
      [t, d, te].forEach(function (e) { e.style.minHeight = ''; });
      this.list.forEach(function (p) {
        t.textContent = p.title; d.textContent = p.desc || '';
        te.innerHTML = techList(p.tech).map(function (x) { return '<span>' + esc(x) + '</span>'; }).join('');
        mt = Math.max(mt, t.offsetHeight); md = Math.max(md, d.offsetHeight); mx = Math.max(mx, te.offsetHeight);
      });
      t.textContent = keep[0]; d.textContent = keep[1]; te.innerHTML = keep[2];
      t.style.minHeight = mt + 'px'; d.style.minHeight = md + 'px'; te.style.minHeight = mx + 'px';
    },
    paint: function () {
      var p = this.list[this.i]; if (!p) return;
      this.lockHeights();
      $('#wsIdx').textContent = pad2(this.i + 1);
      $('#wsTag').textContent = p.tag || 'Project';
      $('#wsTitle').textContent = p.title;
      $('#wsDesc').textContent = p.desc || '';
      $('#wsTech').innerHTML = techList(p.tech).map(function (t) { return '<span>' + esc(t) + '</span>'; }).join('');
      $('#wsUrl').textContent = 'dafreta.dev/' + String(p.id || 'project').replace(/^p_/, '');
      var has = !!p.html;
      $('#wsOpen').innerHTML = has ? icon('zap') + ' Open interactive preview' : icon('clock') + ' Live preview coming soon';
      $('#wsOpen').disabled = !has; $('#wsDevs').hidden = !has;
      $$('#wsDots button').forEach(function (b, i) { b.classList.toggle('on', i === this.i); b.classList.remove('on'); void b.offsetWidth; b.classList.toggle('on', i === this.i); }, this);
      this.elapsed = 0;
    },
    mount: function () { if (this.mounted || !this.list.length) return; this.mounted = true; this.fill(); this.countUp(); var self = this; if (!this.rsz) { this.rsz = 1; window.addEventListener('resize', debounce(function () { self.lockW = 0; self.lockHeights(); }, 150)); } },
    unmount: function () { this.mounted = false; this.active = false; $('#wsDesk').innerHTML = ''; $('#wsMob').innerHTML = ''; },
    fill: function () {
      var p = this.list[this.i]; if (!p) return;
      var self = this;
      [['#wsDesk', 1440, 900], ['#wsMob', 390, 844]].forEach(function (d) {
        var box = $(d[0]); box.innerHTML = '';
        if (p.html) {
          var f = document.createElement('iframe');
          f.setAttribute('sandbox', 'allow-scripts'); f.setAttribute('tabindex', '-1'); f.setAttribute('aria-hidden', 'true'); f.setAttribute('scrolling', 'no');
          f.style.width = d[1] + 'px'; f.style.height = d[2] + 'px';
          f.srcdoc = prepareHtml(p.html, true);
          f.addEventListener('load', function () { setTimeout(function () { if (self.active) self.post(f, true); }, 700); });
          box.appendChild(f); self.scale(box, d[1]);
        } else if (p.cover) {
          var im = document.createElement('img'); im.src = p.cover; im.alt = ''; im.loading = 'lazy';
          im.addEventListener('error', function () { box.innerHTML = '<div class="ws-ph">' + icon('image') + '</div>'; });
          box.appendChild(im);
        } else box.innerHTML = '<div class="ws-ph">' + icon('fileCode') + '</div>';
      });
      if (!this.ro && window.ResizeObserver) {
        this.ro = new ResizeObserver(function () { self.scale($('#wsDesk'), 1440); self.scale($('#wsMob'), 390); });
        this.ro.observe($('#wsDesk')); this.ro.observe($('#wsMob'));
      }
    },
    scale: function (box, w) { var f = box && box.querySelector('iframe'); if (f) f.style.transform = 'scale(' + (box.clientWidth / w) + ')'; },
    post: function (f, on) { try { f.contentWindow.postMessage({ dz: 'scroll', on: on, reset: !on }, '*'); } catch (e) {} },
    scrollFrames: function (on) { var self = this; $$('#workSpot iframe').forEach(function (f) { self.post(f, on); }); },
    go: function (i, user) {
      var n = this.list.length; if (n < 2) return;
      var self = this; i = (i + n) % n; if (i === this.i) return;
      this.i = i; this.el.classList.add('swap');
      setTimeout(function () { self.paint(); if (self.mounted) self.fill(); requestAnimationFrame(function () { self.el.classList.remove('swap'); }); }, reduced ? 0 : 380);
      if (user) this.elapsed = -6000;   // give the visitor extra time after a manual pick
    },
    open: function (dev) {
      var p = this.list[this.i]; if (!p || !p.html) return;
      Viewer.open(p.id);
      if (dev && dev !== 'desktop') setTimeout(function () { Viewer.setDevice(dev); }, 60);
    }
  };

  /* hover-to-scroll for the live thumbnails in the project grid */
  function bindCardScroll(card) {
    var send = function (on) { var f = $('[data-live] iframe', card); if (f) try { f.contentWindow.postMessage({ dz: 'scroll', on: on, reset: !on }, '*'); } catch (e) {} };
    card.addEventListener('pointerenter', function () { send(true); });
    card.addEventListener('pointerleave', function () { send(false); });
    card.addEventListener('focus', function () { send(true); });
    card.addEventListener('blur', function () { send(false); });
  }

  /* ------------------------------------------------------------------
     Boot
     ------------------------------------------------------------------ */
  function boot() {
    SECTIONS = $$('main > section.slide');
    IDS = SECTIONS.map(function (s) { return s.id; });

    Sheet.init();
    Hook.init(); Timeline.init(); Steps.init();
    buildMarquee();
    buildDeckUI();
    Thumbs.init(); Viewer.init(); Work.init(); Editor.init(); AppShow.init(); Feat.init();
    initContact(); initHScrollDots(); Tabs.init(); Sphere.init(); Spotlight.init();
    Lightbox.init(); Design.init();
    $$('.tilt').forEach(function (el) { Tilt.bind(el); });
    initMagnetic(); initCursor();
    initDeckInput(); initScrollLoop();

    // mode buttons
    $('#chooseScroll').addEventListener('click', function () { setMode('scroll'); });
    $('#chooseSlides').addEventListener('click', function () { setMode('slides'); });
    $$('[data-mode-btn]').forEach(function (b) { b.addEventListener('click', function () { setMode(b.dataset.modeBtn); }); });
    $('#mobileModeBtn').addEventListener('click', function () {
      var next = mode === 'slides' ? 'scroll' : 'slides';
      setMode(next); toast(next === 'slides' ? 'Slide mode — swipe left or right' : 'Standard scrolling');
    });
    document.addEventListener('keydown', function (e) {
      if ((e.key === 'Enter' || e.key === ' ') && e.target.matches && e.target.matches('[data-open]')) { e.preventDefault(); e.stopPropagation(); e.target.click(); }
    }, true);
    document.addEventListener('click', function (e) {
      var a = e.target.closest('[data-goto]'); if (!a) return;
      e.preventDefault(); navigateTo(a.dataset.goto);
    });

    Hero3D.init();
    if (reduced) root.classList.add('no-anim');
    Reveal.init();

    Store.init().then(function () {
      Work.render();
      Admin.init();
      if (location.hash === '#admin') setTimeout(function () { Admin.openLogin(); }, 1300);
    });

    runPreloader().then(heroIntro);
    Nav.sync(); updateModeSwitch();
    setTimeout(function () { Tabs.layout(); }, 50);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
