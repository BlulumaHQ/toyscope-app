/* Bluluma hub error report: sends uncaught errors to the member hub (rpc hub_log_error).
   Publishable key only. Same message is sent at most once per minute. Never throws. */
(function () {
  if (window.__blErrReport) return;
  window.__blErrReport = true;
  var APP = "toyscope";
  var URL_ = "https://deknzrajghaatahmdrwn.supabase.co/rest/v1/rpc/hub_log_error";
  var KEY = "sb_publishable_xOp7aSByxfPuyojXVo6-kg_F-aF4MB0";
  var seen = new Map();
  var stamps = [];
  function clean(u) { return String(u || "").split(/[?#]/)[0]; }
  function send(kind, msg) {
    try {
      msg = String(msg || "").slice(0, 500);
      if (!msg) return;
      var now = Date.now();
      if (seen.size > 200) { seen.forEach(function (t, k) { if (now - t > 60000) seen.delete(k); }); }
      var last = seen.get(msg);
      if (last && now - last < 60000) return;
      seen.set(msg, now);
      stamps = stamps.filter(function (t) { return now - t < 60000; });
      if (stamps.length >= 10) return; // hard cap: 10 reports a minute
      stamps.push(now);
      fetch(URL_, {
        method: "POST",
        keepalive: true,
        headers: { apikey: KEY, Authorization: "Bearer " + KEY, "Content-Type": "application/json" },
        body: JSON.stringify({ p_app: APP, p_kind: kind, p_message: msg, p_url: location.pathname, p_ua: navigator.userAgent })
      }).catch(function () {});
    } catch (e) {}
  }
  window.addEventListener("error", function (ev) {
    try {
      if (!ev || (!ev.message && !ev.error)) return; // resource load errors have neither
      var m = ev.message || (ev.error && ev.error.message) || "error";
      var where = clean(ev.filename) + ":" + (ev.lineno || 0);
      send("error", m + " @ " + where);
    } catch (e) {}
  });
  window.addEventListener("unhandledrejection", function (ev) {
    try {
      var r = ev && ev.reason;
      var m = r && r.message ? r.message : (typeof r === "string" ? r : "unhandled rejection");
      var st = r && r.stack ? String(r.stack).split("\n").filter(function (l) { return /:\d+:\d+/.test(l); })[0] : "";
      var hit = st ? st.match(/(https?:\/\/[^\s)]+?):(\d+):\d+/) : null;
      var w = hit ? clean(hit[1]) + ":" + hit[2] : "";
      send("promise", m + (w ? " @ " + w : ""));
    } catch (e) {}
  });
})();
