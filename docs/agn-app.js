/* Agrigate Training – staff sign-in (name + Staff ID), results to Google Sheets, offline app support.
   Loaded on the home page and on every programme page, after app-config.js. */
(function () {
  "use strict";
  var URL_ = String(window.SHEET_URL || "").trim();
  var SCRIPT = document.currentScript && document.currentScript.src || "";
  var BASE = SCRIPT.replace(/[^\/]*(\?.*)?$/, "");
  var POSITIONS = ["Pellet Mill Operator (Lead)", "Control Panel Operator", "Assistant Pellet Operator", "Boiler Operator", "Dumping / Batching Lead", "Packing Lead", "General Worker / Helper", "Lab Assistant (QC)", "Production Assistant", "Store Keeper / Offloading & Delivery", "Electrician / Maintenance Technician", "Production Intern", "Supervisor / Manager"];

  var ls = {
    get: function (k) { try { return JSON.parse(localStorage.getItem(k) || "null"); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} },
    raw: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  };
  var esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  var strip = function (h) { return String(h || "").replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim(); };
  var rid = function () { return Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 10); };

  var AGN = window.AGN = { on: !!URL_, url: URL_, profile: ls.get("agnk-profile"), positions: POSITIONS, esc: esc };

  /* ---------- installable app (PWA) ---------- */
  if ("serviceWorker" in navigator && /^https?:/.test(location.protocol)) {
    addEventListener("load", function () { navigator.serviceWorker.register(BASE + "sw.js").catch(function () {}); });
  }
  AGN.installEvt = null;
  addEventListener("beforeinstallprompt", function (e) { e.preventDefault(); AGN.installEvt = e; document.dispatchEvent(new Event("agn-installable")); });

  /* The name / ID / position the programme pages use come from the signed-in profile. */
  if (AGN.profile) { ls.set("agnk-me", { nm: AGN.profile.nm, eid: AGN.profile.eid, pos: AGN.profile.pos }); document.documentElement.classList.add("agn-in"); }
  else { try { localStorage.removeItem("agnk-me"); } catch (e) {} }
  document.documentElement.classList.add("agn-in");

  /* ---------- styles for the sign-in screen and account chip ---------- */
  var css = document.createElement("style");
  css.textContent =
    "html.agn-wait body>*:not(.agn-ov){visibility:hidden}" +
    ".agn-ov{position:fixed;inset:0;z-index:9999;background:radial-gradient(90% 70% at 85% 0%,#3f8f4f 0%,transparent 60%),radial-gradient(80% 60% at 0% 100%,#e0a52633 0%,transparent 60%),linear-gradient(160deg,#1f4d2b,#0f2a17);display:flex;align-items:center;justify-content:center;padding:18px;overflow:auto;font:16px/1.5 Barlow,system-ui,sans-serif;color:#14211a}" +
    ".agn-box{background:#ffffffee;backdrop-filter:blur(12px);border:1px solid #ffffff80;border-radius:26px;max-width:420px;width:100%;padding:26px 24px 20px;box-shadow:0 30px 70px #0007;animation:agnUp .5s cubic-bezier(.2,.8,.2,1)}" +
    "@keyframes agnUp{from{opacity:0;transform:translateY(24px) scale(.98)}to{opacity:1;transform:none}}" +
    ".agn-box img{display:block;width:120px;height:120px;margin:-70px auto 8px;border-radius:50%;box-shadow:0 10px 30px #0005;background:#fff}" +
    ".agn-box h2{margin:0;text-align:center;font:700 30px 'Barlow Condensed',Barlow,sans-serif;color:#1f4d2b}" +
    ".agn-box .agn-s{text-align:center;color:#5a6d61;font-size:14px;margin:2px 0 12px}" +
    ".agn-box label{display:block;font-weight:600;font-size:14px;margin:12px 0 5px;color:#2b3d31}" +
    ".agn-box input,.agn-box select{width:100%;box-sizing:border-box;font:17px Barlow,sans-serif;padding:12px 14px;border:1.5px solid #cdd9d0;border-radius:14px;background:#fff;color:#14211a;transition:border-color .15s,box-shadow .15s}" +
    ".agn-box input:focus,.agn-box select:focus{outline:0;border-color:#2f7a41;box-shadow:0 0 0 4px #2f7a4122}" +
    ".agn-box .agn-go{width:100%;margin-top:18px;border:0;border-radius:16px;padding:14px;background:linear-gradient(135deg,#f0b93a,#d99a17);color:#14211a;font:700 19px Barlow,sans-serif;cursor:pointer;box-shadow:0 8px 20px #d99a1755;transition:transform .1s}" +
    ".agn-box .agn-go:active{transform:scale(.98)}" +
    ".agn-err{color:#b42318;font-size:14px;min-height:20px;margin-top:8px;text-align:center}" +
    ".agn-tip{font-size:13px;color:#5a6d61;text-align:center;margin-top:6px}" +
    ".agn-chip{position:fixed;right:12px;bottom:12px;z-index:9000;font:600 14px Barlow,system-ui,sans-serif}" +
    ".agn-chip>button{border:1px solid #ffffff40;border-radius:24px;padding:9px 15px;background:#1f4d2bee;backdrop-filter:blur(8px);color:#fff;box-shadow:0 6px 18px #0005;cursor:pointer;font:inherit;display:flex;gap:6px;align-items:center}" +
    ".agn-chip .dot{width:9px;height:9px;border-radius:50%;background:#8fd19e;display:inline-block}.agn-chip .dot.q{background:#e0a526}" +
    ".agn-menu{position:absolute;right:0;bottom:48px;background:#fff;color:#14211a;border-radius:16px;box-shadow:0 14px 36px #0005;padding:14px 16px;min-width:240px}" +
    ".agn-menu b{display:block;font-size:16px}.agn-menu small{color:#5a6d61;display:block;margin-bottom:6px}.agn-menu .st{font-size:13px;color:#2f7a41;margin-bottom:6px}" +
    ".agn-menu button{width:100%;border:1px solid #cdd9d0;background:#fff;border-radius:12px;padding:9px;font:600 15px Barlow,sans-serif;cursor:pointer;margin-top:6px;color:#14211a}" +
    ".agn-saved{color:#8fd19e!important;font-weight:700}" +
    ".agn-box{position:relative}.agn-x{position:absolute;top:12px;right:12px;width:38px;height:38px;border-radius:50%;border:0;background:#e8f0ea;color:#1f4d2b;font-size:18px;cursor:pointer}" +
    ".agn-chip .agn-li{background:linear-gradient(135deg,#f0b93a,#d99a17);color:#14211a;border:0;font-weight:700;padding:11px 18px}" +
    ".agn-toast{position:fixed;left:50%;top:16px;transform:translateX(-50%);z-index:9998;background:#1f4d2b;color:#fff;border-radius:16px;padding:12px 18px;box-shadow:0 12px 30px #0005;font:15px/1.4 Barlow,system-ui,sans-serif;text-align:center;transition:opacity .5s,transform .5s;animation:agnUp .4s}" +
    ".agn-toast.out{opacity:0;transform:translate(-50%,-10px)}.agn-toast small{color:#cfe0d3}";
  document.head.appendChild(css);

  /* ---------- results store helpers ---------- */
  function progIds() {
    var ids = {};
    try { for (var i = 0; i < localStorage.length; i++) { var m = /^agnk-(.+)-res$/.exec(localStorage.key(i)); if (m) ids[m[1]] = 1; } } catch (e) {}
    (window.PROGRAMS || []).forEach(function (p) { ids[p.id] = 1; });
    var C = window.COURSE; if (C) { ids[C.id] = 1; (C.programs || []).forEach(function (p) { if (p.id) ids[p.id] = 1; }); }
    return Object.keys(ids);
  }

  /* ---------- sending to Google Sheets (with offline queue) ---------- */
  var queue = ls.get("agnk-queue") || [];
  var sending = false;
  function saveQ() { ls.set("agnk-queue", queue); updateChip(); }
  function post(body) {
    return fetch(URL_, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(body), redirect: "follow" })
      .then(function (r) { return r.json(); });
  }
  AGN.flush = function () {
    if (!URL_ || sending || !queue.length || navigator.onLine === false) return Promise.resolve();
    sending = true;
    var batch = queue.slice(0, 50);
    return post({ action: "add", items: batch }).then(function (res) {
      if (!res || !res.ok) throw new Error(res && res.error || "not saved");
      var done = {}; batch.forEach(function (b) { done[b.rid] = 1; });
      queue = queue.filter(function (q) { return !done[q.rid]; }); saveQ();
      sending = false;
      document.dispatchEvent(new Event("agn-sent"));
      if (queue.length) return AGN.flush();
    }).catch(function () { sending = false; });
  };
  addEventListener("online", function () { AGN.flush(); });
  setInterval(function () { AGN.flush(); }, 60000);

  /* Called by the programme page after every chapter test and final exam. */
  AGN.record = function (C, ch, title, rec, att) {
    var p = AGN.profile || {};
    rec.rid = rid(); rec.t = Date.now();
    /* store the id on the saved record so it is never sent twice */
    var key = "agnk-" + C.id + "-res", R = ls.get(key) || {}, arr = R[ch] || [];
    if (arr.length) { arr[arr.length - 1].rid = rec.rid; arr[arr.length - 1].t = rec.t; ls.set(key, R); }
    if (!URL_) return;
    queue.push({
      rid: rec.rid, t: rec.t, date: rec.date, eid: p.eid || "", nm: p.nm || "", pos: p.pos || "",
      prog: C.id, progTitle: C.title, ch: String(ch), chTitle: strip(title).slice(0, 200), attempt: att || 1,
      score: +rec.score || 0, max: +rec.max || 0, pct: Math.round((+rec.pct || 0) * 100), pass: !!rec.pass, mins: +rec.mins || 0,
      wrong: (rec.wrong || []).slice(0, 40).map(function (w) { return String(w).slice(0, 400); }).join("\n"),
      total: (C.chapters || []).length
    });
    saveQ();
    var note = document.getElementById("cpm");
    var mine = rec.rid;
    if (note) note.textContent = navigator.onLine === false ? "Saved on this phone – it will be sent when you are online." : "Sending result…";
    var onSent = function () {
      if (queue.some(function (q) { return q.rid === mine; })) return;
      document.removeEventListener("agn-sent", onSent);
      var n = document.getElementById("cpm"); if (n) { n.className = "agn-saved"; n.textContent = "✓ Result saved to the training record"; }
    };
    document.addEventListener("agn-sent", onSent);
    AGN.flush().then(function () {
      var n = document.getElementById("cpm");
      if (n && queue.some(function (q) { return q.rid === mine; })) n.textContent = "Saved on this phone – it will be sent when you are online.";
    });
  };

  /* Bring back this Staff ID's earlier results (e.g. on a new phone). */
  function pull() {
    var p = AGN.profile;
    if (!URL_ || !p || !p.eid || navigator.onLine === false) return Promise.resolve(false);
    return fetch(URL_ + "?action=mine&id=" + encodeURIComponent(p.eid)).then(function (r) { return r.json(); }).then(function (res) {
      if (!res || !res.ok || !Array.isArray(res.items)) return false;
      var changed = false, byProg = {};
      res.items.forEach(function (a) { (byProg[a.prog] = byProg[a.prog] || []).push(a); });
      Object.keys(byProg).forEach(function (pid) {
        var key = "agnk-" + pid + "-res", R = ls.get(key) || {}, have = {};
        Object.keys(R).forEach(function (ch) { (R[ch] || []).forEach(function (x) { if (x && x.rid) have[x.rid] = 1; }); });
        byProg[pid].forEach(function (a) {
          if (a.rid && have[a.rid]) return;
          (R[a.ch] = R[a.ch] || []).push({ date: a.date, score: a.score, max: a.max, pct: a.pct / 100, pass: !!a.pass, mins: a.mins, wrong: a.wrong ? String(a.wrong).split("\n") : [], rid: a.rid, t: a.t });
          changed = true;
        });
        if (changed) { Object.keys(R).forEach(function (ch) { R[ch].sort(function (x, y) { return (x.t || 0) - (y.t || 0); }); }); ls.set(key, R); }
      });
      return changed;
    }).catch(function () { return false; });
  }

  /* ---------- sign-in screen ---------- */
  var ov = null;
  function showLogin(msg) {
    document.documentElement.classList.remove("agn-wait");
    if (!ov) { ov = document.createElement("div"); ov.className = "agn-ov"; document.body.appendChild(ov); }
    document.body.style.overflow = "hidden";
    var last = ls.get("agnk-me") || {};
    var pos = '<option value="">Select your position</option>' + POSITIONS.map(function (p) { return "<option" + (p === last.pos ? " selected" : "") + ">" + esc(p) + "</option>"; }).join("");
    ov.innerHTML = '<form class="agn-box" novalidate style="margin-top:60px">' +
      '<img src="' + BASE + 'icons/icon-192.png" alt="Agrigate Training">' +
      '<h2>Agrigate Training</h2><div class="agn-s">Feed Production Department · Thika Feed Mill</div>' +
      '<label for="agn-nm">Full name</label><input id="agn-nm" autocomplete="name" placeholder="e.g. Javan Ochieng" value="' + esc(last.nm || "") + '">' +
      '<label for="agn-id">Staff ID</label><input id="agn-id" autocapitalize="characters" autocomplete="off" placeholder="e.g. E001" value="' + esc(last.eid || "") + '">' +
      '<label for="agn-pos">Position</label><select id="agn-pos">' + pos + "</select>" +
      '<button class="agn-go" type="submit">Start training →</button>' +
      '<div class="agn-err" id="agn-err">' + esc(msg || "") + "</div>" +
      '<div class="agn-tip">Use your own Staff ID – every test result is saved under it.</div>' +
      '<button type="button" class="agn-x" aria-label="Close">✕</button></form>';
    var f = ov.querySelector("form"), err = ov.querySelector("#agn-err");
    ov.querySelector(".agn-x").onclick = hideLogin;
    ov.onclick = function (e) { if (e.target === ov) hideLogin(); };
    f.onsubmit = function (e) {
      e.preventDefault();
      var nm = ov.querySelector("#agn-nm").value.trim().replace(/\s+/g, " "), id = ov.querySelector("#agn-id").value.trim().toUpperCase().replace(/\s+/g, ""), ps = ov.querySelector("#agn-pos").value;
      if (nm.length < 3) { err.textContent = "Write your full name."; return; }
      if (!id) { err.textContent = "Write your Staff ID."; return; }
      if (!ps) { err.textContent = "Choose your position."; return; }
      var before = ls.raw("agnk-me");
      var prev = AGN.profile || ls.get("agnk-me") || {};
      if (prev.eid && String(prev.eid).toUpperCase() !== id) clearResults();
      AGN.profile = { nm: nm.slice(0, 80), eid: id.slice(0, 40), pos: ps };
      ls.set("agnk-profile", AGN.profile);
      ls.set("agnk-me", { nm: AGN.profile.nm, eid: AGN.profile.eid, pos: AGN.profile.pos });
      var go = ov.querySelector(".agn-go"); go.disabled = true; go.textContent = "Loading your progress…";
      pull().then(function () {
        sessionStorage.setItem("agn-welcome", "1");
        location.reload();
      });
    };
  }
  function hideLogin() { if (ov) { ov.remove(); ov = null; } document.body.style.overflow = ""; document.documentElement.classList.remove("agn-wait"); }
  function clearResults() {
    try {
      var rm = [];
      for (var i = 0; i < localStorage.length; i++) { var k = localStorage.key(i); if (/^agnk-.+-(res|seen)$/.test(k) || k === "agnk-synced" || k === "agnk-owner") rm.push(k); }
      rm.forEach(function (k) { localStorage.removeItem(k); });
    } catch (e) {}
  }
  AGN.switchUser = function () {
    var waiting = queue.length ? "\n\n" + queue.length + " result(s) are not sent yet – connect to the internet first, or they stay on this phone." : "";
    if (!confirm("Sign out so another person can use this phone?" + waiting)) return;
    clearResults(); ls.set("agnk-profile", null); AGN.profile = null; location.reload();
  };

  /* ---------- account chip ---------- */
  var chipEl = null;
  function chip() {
    if (chipEl || !AGN.profile) return;
    var p = AGN.profile; chipEl = document.createElement("div"); chipEl.className = "agn-chip";
    chipEl.innerHTML = '<button type="button" aria-haspopup="true"><span class="dot"></span>' + esc(String(p.nm).split(" ")[0]) + '</button><div class="agn-menu" hidden><b>' + esc(p.nm) + "</b><small>" + esc(p.eid) + " · " + esc(p.pos) + '</small><div class="st"></div><button type="button" data-a="sync">Send results now</button><button type="button" data-a="out">Sign out / change user</button></div>';
    var menu = chipEl.querySelector(".agn-menu");
    chipEl.firstChild.onclick = function () { menu.hidden = !menu.hidden; updateChip(); };
    chipEl.querySelector("[data-a=out]").onclick = AGN.switchUser;
    chipEl.querySelector("[data-a=sync]").onclick = function () { AGN.flush().then(updateChip); };
    document.body.appendChild(chipEl); updateChip();
  }
  function updateChip() {
    if (!chipEl) return;
    var st = chipEl.querySelector(".st"), dot = chipEl.querySelector(".dot");
    if (!URL_) { st.textContent = "Results are kept on this phone."; dot.className = "dot"; return; }
    st.style.color = queue.length ? "#b07a00" : "#2f7a41";
    st.textContent = queue.length ? queue.length + " result(s) waiting to be sent" : "✓ All results sent";
    dot.className = queue.length ? "dot q" : "dot";
  }
  function lockFields() {
    var p = AGN.profile || {};
    if (!window.COURSE) return;
    [["nm", p.nm], ["eid", p.eid], ["pos", p.pos]].forEach(function (x) {
      var el = document.getElementById(x[0]); if (!el) return;
      if (el.tagName === "SELECT" && x[1] && ![].some.call(el.options, function (o) { return o.value === x[1]; })) el.add(new Option(x[1], x[1]));
      el.value = x[1] || ""; el.disabled = true; el.title = "Change user from the button at the bottom right";
    });
  }

  AGN.login = function () { showLogin(); };
  function toast(html) {
    var t = document.createElement("div"); t.className = "agn-toast"; t.innerHTML = html;
    document.body.appendChild(t); setTimeout(function () { t.classList.add("out"); }, 4000); setTimeout(function () { t.remove(); }, 4600);
  }
  AGN.toast = toast;
  function loginChip() {
    var c = document.createElement("div"); c.className = "agn-chip";
    c.innerHTML = '<button type="button" class="agn-li">👤 Log in</button>';
    c.firstChild.onclick = showLogin; document.body.appendChild(c);
  }
  function start() {
    if (!AGN.profile) { loginChip(); document.dispatchEvent(new Event("agn-ready")); return; }
    if (sessionStorage.getItem("agn-welcome")) { sessionStorage.removeItem("agn-welcome"); toast("✓ Logged in as <b>" + esc(AGN.profile.nm) + "</b> · " + esc(AGN.profile.eid) + "<br><small>Your test results will be saved under this Staff ID.</small>"); }
    document.dispatchEvent(new Event("agn-ready"));
    chip(); lockFields();
    AGN.flush();
    if (!sessionStorage.getItem("agn-pulled")) {
      sessionStorage.setItem("agn-pulled", "1");
      pull().then(function (changed) { if (changed) location.reload(); });
    }
  }
  if (document.readyState === "loading") addEventListener("DOMContentLoaded", start); else start();
})();
