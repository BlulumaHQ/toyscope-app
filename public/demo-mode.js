/* Bluluma demo mode (same file in every app; source of truth: sony-knowledge-base/tools/demo-mode/).
   Sign in with demo / 1234, press the demo button, or open ?demo=1. Lasts for this browser tab.
   While it is on, the page sees an in-memory localStorage filled by window.BLA_SEED (sample data):
   nothing is saved, a refresh starts over, and the person's real data and sign-in are never read or changed.
   The password is public on purpose. Never put real people's data in a seed.
   Load before the app's own scripts:  <script src="/demo-seed.js"></script><script src="/demo-mode.js"></script>  */
(function () {
  var K = 'bla_demo', me = document.currentScript, hosts = me && me.getAttribute('data-hosts'), on = false;
  var here = !hosts || /^(localhost|127\.0\.0\.1)$/.test(location.hostname) || hosts.split(',').indexOf(location.hostname) > -1;
  var clean = function () { var u = new URL(location.href); u.searchParams.delete('demo'); return u.pathname + u.search; };
  try { if (here && new URLSearchParams(location.search).get('demo') === '1') sessionStorage.setItem(K, '1'); on = here && sessionStorage.getItem(K) === '1'; } catch (e) {}
  var D = window.BlulumaDemo = {
    on: on,
    enter: function () { try { sessionStorage.setItem(K, '1'); } catch (e) {} location.replace(clean()); },
    exit: function () { try { sessionStorage.removeItem(K); } catch (e) {} location.replace(clean()); },
    /* true when these are the demo user name and password */
    check: function (u, p) { return String(u).trim().toLowerCase() === 'demo' && String(p).trim() === '1234'; }
  };
  if (!on) return;
  var real = null, m = Object.create(null);
  try { real = window.localStorage; } catch (e) {}
  var read = function (k) { try { return real && Storage.prototype.getItem.call(real, k); } catch (e) { return null; } };
  try { var s = window.BLA_SEED ? window.BLA_SEED(read) : {}; Object.keys(s).forEach(function (k) { m[k] = typeof s[k] === 'string' ? s[k] : JSON.stringify(s[k]); }); } catch (e) { console.warn('demo seed', e); }
  var mem = {
    getItem: function (k) { k = String(k); return k in m ? m[k] : null; }, setItem: function (k, v) { m[String(k)] = String(v); },
    removeItem: function (k) { delete m[String(k)]; }, clear: function () { m = Object.create(null); },
    key: function (i) { return Object.keys(m)[i] || null; }, get length() { return Object.keys(m).length; }
  };
  try { Object.defineProperty(window, 'localStorage', { configurable: true, get: function () { return mem; } }); } catch (e) {}
  if (window.localStorage !== mem) ['getItem', 'setItem', 'removeItem', 'clear', 'key'].forEach(function (f) {
    var o = Storage.prototype[f]; Storage.prototype[f] = function () { return this === real ? mem[f].apply(mem, arguments) : o.apply(this, arguments); };
  });
  var T = { zh: ['示範資料', '離開'], hans: ['示范数据', '离开'], ja: ['デモデータ', '終了'], ko: ['데모 데이터', '나가기'], fr: ['Données de démo', 'Quitter'], es: ['Datos de demo', 'Salir'], en: ['Sample data', 'Exit demo'] };
  var pick = function () {
    var l = ((document.documentElement.lang || navigator.language) + '').toLowerCase();
    return /^zh-(cn|hans|sg)/.test(l) ? T.hans : T[l.slice(0, 2)] || T.en;
  };
  /* Bottom-left above the tab bar when there is one; on screens without a tab bar (e.g. the scan result,
     whose buttons sit at the bottom) it moves to the top centre so it never covers a control. */
  var place = function (b) {
    if (!b) b = document.getElementById('bla-demo'); if (!b) return;
    if (document.querySelector('.nav')) { b.style.top = ''; b.style.left = '8px'; b.style.transform = ''; b.style.bottom = 'calc(84px + env(safe-area-inset-bottom,0px))'; }
    else { b.style.bottom = ''; b.style.left = '50%'; b.style.transform = 'translateX(-50%)'; b.style.top = 'calc(8px + env(safe-area-inset-top,0px))'; }
  };
  var draw = function () {
    var b = document.createElement('div'), t = pick();
    b.id = 'bla-demo'; b.setAttribute('role', 'status');
    b.style.cssText = 'position:fixed;z-index:2147482000;display:flex;gap:10px;align-items:center;background:#141b24;color:#fff;border-radius:10px;padding:4px 6px 4px 12px;box-shadow:0 0 0 1px rgba(255,255,255,.35);font:600 13px/1.3 system-ui,"Noto Sans TC",sans-serif;white-space:nowrap';
    place(b);
    b.appendChild(document.createTextNode(t[0]));
    var x = document.createElement('button'); x.type = 'button'; x.textContent = t[1]; x.onclick = D.exit;
    x.style.cssText = 'all:unset;cursor:pointer;padding:4px 8px;text-decoration:underline;text-underline-offset:2px;font:inherit;color:#fff';
    b.appendChild(x); document.body.appendChild(b);
    /* follow the app when its language is switched */
    new MutationObserver(function () { var n = pick(); b.firstChild.nodeValue = n[0]; x.textContent = n[1]; }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  };
  var go = function () {
    setTimeout(draw, 400);
    /* the app re-renders its screens in place: re-check the position when the tab bar comes or goes */
    var raf = 0; new MutationObserver(function () { if (!raf) raf = requestAnimationFrame(function () { raf = 0; place(); }); })
      .observe(document.body, { childList: true, subtree: true });
  };
  document.body ? go() : document.addEventListener('DOMContentLoaded', go);
})();
