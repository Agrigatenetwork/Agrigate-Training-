/**
 * AGRIGATE TRAINING – Google Sheet results database.
 * Paste this whole file into Extensions → Apps Script of your results Google Sheet,
 * then Deploy → New deployment → Web app (Execute as: Me, Who has access: Anyone).
 *
 * Change the manager PIN below before deploying. Managers type it in the app's "Manager" dashboard.
 */
var MANAGER_PIN = '2468';

var RESULTS = 'Results';
var SUMMARY = 'Summary';
var HEAD = ['Saved at', 'Date', 'Staff ID', 'Name', 'Position', 'Programme', 'Chapter / exam', 'Attempt',
            'Score', 'Max', 'Percent', 'Result', 'Minutes', 'Wrong answers',
            'Programme ID', 'Chapter ID', 'Chapters in programme', 'Record ID', 'Time (ms)'];
var PROGRAMMES = [
  ['basics', 'Feed Mill Basics', 11],
  ['ops', 'Agrigate Feed Mill Operating Training', 17],
  ['sop', 'Feed Operation SOP Training', 11],
  ['qa', 'Feed Quality Standards', 10],
  ['safety', 'Safety, HACCP & Housekeeping', 10]
];

/* Run once by hand (▶ Run → setup) to create the sheets, or let the first result create them. */
function setup() { sheet_(RESULTS); refreshSummary_(); }

function sheet_(name) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sh = ss.getSheetByName(name);
  if (!sh) {
    sh = ss.insertSheet(name);
    if (name === RESULTS) {
      sh.appendRow(HEAD);
      sh.getRange(1, 1, 1, HEAD.length).setFontWeight('bold').setBackground('#1f4d2b').setFontColor('#ffffff');
      sh.setFrozenRows(1);
      sh.hideColumns(15, 5);
    }
  }
  return sh;
}

function json_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

function clean_(v, n) { return String(v == null ? '' : v).replace(/^[=+\-@]/, "'$&").slice(0, n || 200); }

/* The app sends results here. */
function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(20000);
    var body = JSON.parse(e.postData.contents || '{}');
    var items = Array.isArray(body.items) ? body.items : [];
    var sh = sheet_(RESULTS);
    var last = sh.getLastRow();
    var seen = {};
    if (last > 1) sh.getRange(2, 18, last - 1, 1).getValues().forEach(function (r) { seen[r[0]] = 1; });
    var rows = [];
    items.slice(0, 100).forEach(function (a) {
      if (!a || !a.rid || seen[a.rid] || !a.eid) return;
      seen[a.rid] = 1;
      rows.push([new Date(), clean_(a.date, 12), clean_(String(a.eid).toUpperCase(), 40), clean_(a.nm, 80), clean_(a.pos, 80),
        clean_(a.progTitle, 120), clean_(a.chTitle, 200), Number(a.attempt) || 1,
        Number(a.score) || 0, Number(a.max) || 0, Number(a.pct) || 0, a.pass ? 'PASS' : 'RETAKE', Number(a.mins) || 0,
        clean_(a.wrong, 20000), clean_(a.prog, 40), clean_(a.ch, 60), Number(a.total) || 0, clean_(a.rid, 60), Number(a.t) || 0]);
    });
    if (rows.length) {
      sh.getRange(sh.getLastRow() + 1, 1, rows.length, HEAD.length).setValues(rows);
      refreshSummary_();
    }
    return json_({ ok: true, added: rows.length });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  } finally {
    try { lock.releaseLock(); } catch (x) {}
  }
}

/* The app reads from here: a staff member's own results, or (with the PIN) everyone's. */
function doGet(e) {
  var p = e && e.parameter || {};
  if (p.action === 'mine') {
    var id = String(p.id || '').toUpperCase().trim();
    if (!id) return json_({ ok: false, error: 'id' });
    return json_({ ok: true, items: attempts_().filter(function (a) { return a.eid === id; }) });
  }
  if (p.action === 'summary') {
    if (String(p.pin || '') !== String(MANAGER_PIN)) return json_({ ok: false, error: 'pin' });
    var all = attempts_();
    return json_({ ok: true, users: users_(all), attempts: all });
  }
  return json_({ ok: true, app: 'Agrigate Training results', rows: Math.max(0, sheet_(RESULTS).getLastRow() - 1) });
}

function day_(v) {
  if (v instanceof Date) return Utilities.formatDate(v, Session.getScriptTimeZone(), 'yyyy-MM-dd');
  return String(v || '');
}

function attempts_() {
  var sh = sheet_(RESULTS), n = sh.getLastRow() - 1;
  if (n < 1) return [];
  return sh.getRange(2, 1, n, HEAD.length).getValues().map(function (r) {
    return { date: day_(r[1]), eid: String(r[2]).toUpperCase(), nm: String(r[3]), pos: String(r[4]), progTitle: String(r[5]),
      chTitle: String(r[6]), attempt: r[7], score: r[8], max: r[9], pct: r[10], pass: r[11] === 'PASS', mins: r[12],
      wrong: String(r[13]), prog: String(r[14]), ch: String(r[15]), rid: String(r[17]), t: Number(r[18]) || 0 };
  });
}

/* One entry per Staff ID with best score per chapter – same shape the app's dashboard uses. */
function users_(all) {
  var U = {};
  all.forEach(function (a) {
    var u = U[a.eid] = U[a.eid] || { eid: a.eid, nm: a.nm, pos: a.pos, updated: '', t: 0, progs: {} };
    if (a.t >= u.t) { u.t = a.t; u.nm = a.nm; u.pos = a.pos; u.updated = a.date; }
    var g = u.progs[a.prog] = u.progs[a.prog] || { ch: {}, ex: null, passed: 0 };
    var v = a.ch === 'exam' ? (g.ex = g.ex || { best: 0, pass: false, att: 0, date: '' }) : (g.ch[a.ch] = g.ch[a.ch] || { best: 0, pass: false, att: 0, date: '' });
    v.best = Math.max(v.best, Number(a.pct) || 0); v.pass = v.pass || a.pass; v.att++; v.date = a.date;
  });
  return Object.keys(U).map(function (k) {
    var u = U[k];
    Object.keys(u.progs).forEach(function (pid) { var g = u.progs[pid]; g.passed = Object.keys(g.ch).filter(function (c) { return g.ch[c].pass; }).length; });
    return u;
  });
}

/* Rebuilds the "Summary" tab: one row per staff member, progress per programme. */
function refreshSummary_() {
  var users = users_(attempts_());
  var sh = sheet_(SUMMARY);
  sh.clear();
  var head = ['Staff ID', 'Name', 'Position', 'Last test'];
  PROGRAMMES.forEach(function (p) { head.push(p[1] + ' – chapters passed', p[1] + ' – final exam'); });
  head.push('Overall %');
  var rows = users.sort(function (a, b) { return a.nm.localeCompare(b.nm); }).map(function (u) {
    var r = [u.eid, u.nm, u.pos, u.updated], done = 0, tot = 0;
    PROGRAMMES.forEach(function (p) {
      var g = u.progs[p[0]], n = g ? Math.min(g.passed, p[2]) : 0;
      done += n; tot += p[2];
      r.push(g ? n + ' / ' + p[2] : '–', g && g.ex ? (g.ex.pass ? 'PASS ' : 'not passed ') + g.ex.best + '%' : '–');
    });
    r.push(tot ? Math.round(100 * done / tot) : 0);
    return r;
  });
  sh.getRange(1, 1, 1, head.length).setValues([head]).setFontWeight('bold').setBackground('#1f4d2b').setFontColor('#ffffff').setWrap(true);
  if (rows.length) sh.getRange(2, 1, rows.length, head.length).setValues(rows);
  sh.setFrozenRows(1); sh.setFrozenColumns(2);
}
