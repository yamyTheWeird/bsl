/* BSL from Zero: phone workbook. Vanilla JS, no build step. All progress is stored in localStorage on this device. */
(function () {
  "use strict";
  const D = window.BSL, C = window.BSLC;
  const KEY = "bsl-workbook-v1";
  const $ = (s, r = document) => r.querySelector(s);
  const app = $("#app");

  // ------------------------------------------------------------ sequence of pages
  const SEQ = [];
  const WEEK_OF = {};
  for (const w of D.weeks) {
    SEQ.push("w" + w.n); WEEK_OF["w" + w.n] = w.n;
    for (const d of w.days) { SEQ.push("d" + d); WEEK_OF["d" + d] = w.n; }
    SEQ.push("d" + w.review); WEEK_OF["d" + w.review] = w.n;
    if (w.n % 4 === 0) { SEQ.push("cp" + w.n / 4); WEEK_OF["cp" + w.n / 4] = w.n; }
  }
  const ALL_SIGNS = [];
  for (const d of Object.keys(D.lessons)) D.lessons[d].v.forEach((v, i) => ALL_SIGNS.push({ g: v[0], m: v[1], n: v[2], r: v[3], day: +d, i }));
  const TOTAL_SIGNS = ALL_SIGNS.length;

  // ------------------------------------------------------------ state
  function fresh() { return { v: 1, c: {}, n: {}, done: {}, gaps: [], last: "home", exported: null, created: Date.now() }; }
  let S;
  try { S = Object.assign(fresh(), JSON.parse(localStorage.getItem(KEY) || "{}")); } catch (e) { S = fresh(); }
  let persistAsked = false;
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { toast("Couldn't save: storage full or blocked"); }
    if (!persistAsked && navigator.storage && navigator.storage.persist) { persistAsked = true; navigator.storage.persist().catch(() => {}); }
  }
  const isOn = k => !!S.c[k];
  const val = k => S.n[k];
  const marked = k => S.n[k] !== undefined && S.n[k] !== null && S.n[k] !== "";

  // ------------------------------------------------------------ helpers
  const esc = t => String(t == null ? "" : t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const gloss = t => esc(t).replace(/\[(wh|y\/n|hs|nod|top|rq|cond)\]/g, '<span class="tag">[$1]</span>');
  const today = () => new Date().toISOString().slice(0, 10);
  function fmtDate(iso) { if (!iso) return ""; const d = new Date(iso); return d.toLocaleDateString(undefined, { day: "numeric", month: "short" }); }
  function term(g, m) {
    let t = String(m).split(",")[0].replace(/\(.*?\)/g, "").replace(/[?!.']/g, "").trim();
    if (/^\d/.test(t) || !t) t = g.replace(/^\*/, "").toLowerCase();
    return t.toLowerCase().replace(/\s+/g, "-");
  }
  const lookups = (g, m) => {
    const t = term(g, m);
    return `<span class="lk"><a href="https://www.signbsl.com/sign/${encodeURIComponent(t)}" target="_blank" rel="noopener">SignBSL ↗</a>` +
      `<a href="https://bslsignbank.ucl.ac.uk/dictionary/search/?query=${encodeURIComponent(t.replace(/-/g, " "))}" target="_blank" rel="noopener">SignBank ↗</a></span>`;
  };
  function toast(msg) {
    const t = document.createElement("div"); t.className = "toast"; t.textContent = msg; document.body.appendChild(t);
    setTimeout(() => t.classList.add("show"), 10); setTimeout(() => { t.classList.remove("show"); setTimeout(() => t.remove(), 300); }, 2200);
  }
  function pageLabel(pid) {
    if (pid[0] === "w") { const w = D.weeks[+pid.slice(1) - 1]; return { short: "Week " + w.n, title: w.title, kind: "Week overview" }; }
    if (pid.startsWith("cp")) { const k = pid.slice(2); return { short: "Checkpoint " + k, title: C.cp[k].title, kind: "Checkpoint" }; }
    const d = +pid.slice(1);
    if (D.lessons[d]) return { short: "Day " + d, title: D.lessons[d].title, kind: "Lesson" };
    const r = D.reviews[d]; return { short: "Day " + d, title: "Week " + r.week + " review", kind: "Review day" };
  }
  function addGap(text, day) {
    text = String(text).trim(); if (!text) return false;
    if (S.gaps.some(g => g.t.toLowerCase() === text.toLowerCase() && !g.x)) return false;
    S.gaps.unshift({ id: Date.now() + Math.random(), t: text, d: day || null, a: today(), r: [0, 0, 0], x: 0 });
    return true;
  }

  // ------------------------------------------------------------ UI building blocks
  function check(k, label, sub) {
    return `<label class="chk${isOn(k) ? " on" : ""}"><input type="checkbox" data-c="${esc(k)}"${isOn(k) ? " checked" : ""}><span class="box"></span><span class="lbl">${label}${sub ? `<small>${sub}</small>` : ""}</span></label>`;
  }
  function numIn(k, max, label, ph) {
    const v = val(k);
    return `<label class="numin"><span>${label}</span><input type="number" inputmode="numeric" min="0" ${max != null ? `max="${max}"` : ""} step="any" data-n="${esc(k)}" value="${v == null ? "" : esc(v)}" placeholder="${ph || "–"}">${max != null ? `<em>/ ${max}</em>` : ""}</label>`;
  }
  function textIn(k, ph) { return `<input class="txt" type="text" data-t="${esc(k)}" value="${esc(val(k) || "")}" placeholder="${esc(ph || "")}">`; }
  function seg(k, opts, vert) {
    const cur = val(k);
    return `<div class="seg${vert ? " vert" : ""}">${opts.map(([v, l]) => `<button type="button" data-seg="${esc(k)}" data-v="${esc(v)}" class="${cur === v ? "sel" : ""}">${l}</button>`).join("")}</div>`;
  }
  function stepper(k, max) {
    const v = val(k);
    return `<div class="stepper"><button type="button" data-step="${esc(k)}" data-d="-1" data-max="${max}">−</button><b>${v == null ? "–" : v}</b><span>/${max}</span><button type="button" data-step="${esc(k)}" data-d="1" data-max="${max}">+</button></div>`;
  }
  function stopwatch(k, label) {
    const v = val(k);
    return `<div class="sw" data-sw="${esc(k)}"><span class="swl">${label}</span><span class="swt">${v != null ? Number(v).toFixed(1) + " s" : "0.0 s"}</span><button type="button" class="btn sm" data-swgo>Start</button>${v != null ? `<button type="button" class="btn sm ghost" data-swclr>Clear</button>` : ""}</div>`;
  }
  // step = collapsible section with progress
  function step(pid, id, num, title, mins, keys, body, opts = {}) {
    const total = keys.length;
    const done = keys.filter(k => k.startsWith("qm.") || k.startsWith("n:") ? marked(k.replace(/^n:/, "")) : isOn(k)).length;
    const complete = total > 0 && done === total;
    const openKey = pid + "#" + id;
    const open = OPEN[openKey] !== undefined ? OPEN[openKey] : (opts.defaultOpen || false);
    return `<details class="step${complete ? " done" : ""}" data-open="${esc(openKey)}"${open ? " open" : ""}>
      <summary><span class="num">${complete ? "✓" : num}</span><span class="st">${title}</span>${mins ? `<span class="mins">${mins}</span>` : ""}${total ? `<span class="cnt">${done}/${total}</span>` : ""}</summary>
      <div class="sb">${body}</div></details>`;
  }
  const OPEN = {};
  function firstOpen(pid, steps) { // open the first incomplete step on first visit
    if (Object.keys(OPEN).some(k => k.startsWith(pid + "#"))) return;
    const s = steps.find(s => !s.complete);
    if (s) OPEN[pid + "#" + s.id] = true;
  }
  function revealItem(key, label, q, ans, isGloss) {
    const rv = isOn("rv." + key);
    const m = val("qm." + key);
    return `<div class="qi${m === 1 ? " ok" : m === 0 ? " no" : ""}">
      <div class="qh"><b>${label}</b> ${q}</div>
      ${rv ? `<div class="ans">${isGloss ? `<span class="glossline">${gloss(ans)}</span>` : esc(ans)}</div>
        <div class="selfmark"><button type="button" data-qm="${esc(key)}" data-v="1" class="${m === 1 ? "sel" : ""}">✓ Got it</button><button type="button" data-qm="${esc(key)}" data-v="0" class="${m === 0 ? "sel" : ""}">✗ Missed</button></div>`
        : `<button type="button" class="btn sm ghost" data-c-set="rv.${esc(key)}">Show answer</button>`}
    </div>`;
  }
  function qText(kind, day, k) {
    const L = D.lessons[day];
    if (kind === "Q") return { q: esc(L.q[k - 1][0]), a: L.q[k - 1][1], g: false };
    return { q: `Sign it, then check the gloss: <i>${esc(L.t[k - 1][0])}</i>`, a: L.t[k - 1][1], g: true };
  }

  // ------------------------------------------------------------ pages
  function progressStats() {
    const daysDone = Object.keys(S.done).filter(p => p[0] === "d").length;
    let looked = 0;
    for (const s of ALL_SIGNS) if (isOn(`d${s.day}.v${s.i}.look`)) looked++;
    return { daysDone, pagesDone: Object.keys(S.done).length, looked };
  }
  function nextUp() { return SEQ.find(p => !S.done[p]) || SEQ[SEQ.length - 1]; }

  function renderHome() {
    const nu = nextUp(), nl = pageLabel(nu), st = progressStats();
    const wk = WEEK_OF[nu];
    const wkPages = SEQ.filter(p => WEEK_OF[p] === wk);
    const backupDue = st.pagesDone > 0 && (!S.exported || (Date.now() - S.exported) > 7 * 864e5);
    return `<section class="home">
      <h1>BSL from Zero</h1>
      <a class="continue" href="#/${nu}"><small>${S.done[SEQ[0]] || st.pagesDone ? "Continue" : "Start here"} · ${nl.kind}</small><b>${nl.short}: ${esc(nl.title)}</b><span>→</span></a>
      ${S.last && S.last !== nu && SEQ.includes(S.last) ? `<a class="resume" href="#/${S.last}">Last opened: ${pageLabel(S.last).short} · ${esc(pageLabel(S.last).title)}</a>` : ""}
      <div class="stats">
        <div><b>${st.daysDone}</b><span>of 112 days</span></div>
        <div><b>${st.looked}</b><span>of ${TOTAL_SIGNS.toLocaleString()} signs looked up</span></div>
        <div><b>${S.gaps.filter(g => !g.x).length}</b><span>on gap list</span></div>
      </div>
      <div class="bar"><i style="width:${(st.daysDone / 112 * 100).toFixed(1)}%"></i></div>
      ${backupDue ? `<a class="notice" href="#/backup">It's been a while since your last backup. Export one now →</a>` : ""}
      <h2>Week ${wk}</h2>
      <ul class="plist">${wkPages.map(p => { const l = pageLabel(p); return `<li class="${S.done[p] ? "done" : ""}${p === nu ? " cur" : ""}"><a href="#/${p}"><span class="pk">${S.done[p] ? "✓" : ""}</span><span><b>${l.short}</b> ${esc(l.title)}</span></a></li>`; }).join("")}</ul>
      <div class="tools">
        <a href="#/weeks">All weeks</a><a href="#/gaps">Gap list</a><a href="#/signs">Signs</a>
        <a href="#/logs">Logs</a><a href="#/guide">Guide</a><a href="#/backup">Backup</a>
      </div>
    </section>`;
  }

  function renderWeeks() {
    return `<section><h1>All weeks</h1>${D.weeks.map(w => {
      const pages = SEQ.filter(p => WEEK_OF[p] === w.n);
      const done = pages.filter(p => S.done[p]).length;
      return `<details class="wk"${pages.includes(nextUp()) ? " open" : ""}><summary><b>Week ${w.n}</b> ${esc(w.title)}<span class="cnt">${done}/${pages.length}</span></summary>
        <ul class="plist">${pages.map(p => { const l = pageLabel(p); return `<li class="${S.done[p] ? "done" : ""}"><a href="#/${p}"><span class="pk">${S.done[p] ? "✓" : ""}</span><span><b>${l.short}</b> ${esc(l.title)}</span></a></li>`; }).join("")}</ul></details>`;
    }).join("")}</section>`;
  }

  function header(pid, kicker, title, meta) {
    return `<header class="ph"><small>${kicker}</small><h1>${esc(title)}</h1>${meta ? `<p class="meta">${meta}</p>` : ""}</header>`;
  }
  function completeBar(pid, label) {
    return S.done[pid]
      ? `<div class="complete is"><span>✓ ${label} complete · ${fmtDate(S.done[pid])}</span><button type="button" class="btn sm ghost" data-undone="${pid}">Undo</button></div>`
      : `<div class="complete"><button type="button" class="btn primary" data-done="${pid}">Mark ${label.toLowerCase()} complete</button></div>`;
  }

  // ---- week overview
  function renderWeek(n) {
    const w = D.weeks[n - 1], pid = "w" + n;
    let h = header(pid, w.part, `Week ${w.n}: ${w.title}`, `Days ${w.days[0]}–${w.review}`);
    h += `<details class="info" ${OPEN[pid + "#intro"] === false ? "" : "open"} data-open="${pid}#intro"><summary>About this week</summary><p>${esc(w.intro)}</p></details>`;
    h += `<h2>By the end of this week you can</h2><ol class="cando">${w.cando.map(c => `<li>${esc(c)}</li>`).join("")}</ol>`;
    h += `<h2>Plan</h2><ul class="plist">${[...w.days, w.review].map(d => { const p = "d" + d, l = pageLabel(p); return `<li class="${S.done[p] ? "done" : ""}"><a href="#/${p}"><span class="pk">${S.done[p] ? "✓" : ""}</span><span><b>Day ${d}</b> ${esc(l.title)}${D.lessons[d] ? ` <em>${D.lessons[d].v.length} signs</em>` : ""}</span></a></li>`; }).join("")}${n % 4 === 0 ? `<li class="${S.done["cp" + n / 4] ? "done" : ""}"><a href="#/cp${n / 4}"><span class="pk">${S.done["cp" + n / 4] ? "✓" : ""}</span><span><b>Checkpoint ${n / 4}</b></span></a></li>` : ""}</ul>`;
    if (n === 1) {
      h += `<h2>Before Day 1: baseline</h2><div class="card">
        ${stopwatch("base.fs", "Timed test: MOHAMMED · YAMMAN · ENGINEER · WAREHOUSE · COMPOSITE")}
        ${numIn("base.sb20", 20, "SignBank receptive, 20 words")}
        ${numIn("base.known", null, "Signs you already know")}
        ${check(pid + ".loop", "Set up the Loop habit 'Workbook day done'")}
        ${check(pid + ".bm", "Bookmarked SignBSL, SignBank and BSL Zone")}
      </div>`;
    } else {
      const pw = D.weeks[n - 2];
      h += `<h2>Sanity check</h2><p class="hint">Try each of Week ${n - 1}'s goals now, without looking anything up. If two or more are 'not yet', spend the first 10 minutes of each lesson this week re-doing Week ${n - 1}'s model sentences.</p>
        <div class="card">${pw.cando.map((c, i) => `<div class="cd"><p>${esc(c)}</p>${seg(`${pid}.sc${i}`, [["y", "Yes"], ["n", "Nearly"], ["x", "Not yet"]])}</div>`).join("")}</div>`;
    }
    h += completeBar(pid, "Week overview");
    return h;
  }

  // ---- lesson
  function lessonSteps(L) {
    const pid = "d" + L.day;
    const steps = [];
    // 1 fingerspelling
    steps.push({ id: "s1", title: "Fingerspelling warm-up", mins: "5 min", keys: [pid + ".fs.r", pid + ".fs.e"], body: () => `
      <p class="task">Read 10 spelled words on SignBank's practice page, reading each word's shape.</p>
      <a class="btn sm" href="${C.links.practice}" target="_blank" rel="noopener">Open SignBank practice ↗</a>
      ${check(pid + ".fs.r", "Done: 10 words read")}${numIn(pid + ".fs10", 10, "Score (optional)")}
      <p class="task">Spell each word 3 times, eyes off your hands, mouthing as you go. Focus: <b>${esc(L.fs[0])}</b></p>
      <div class="chips">${L.fs[1].map(w => `<span>${esc(w)}</span>`).join("")}</div>
      ${check(pid + ".fs.e", "Done: list spelled 3 times")}${stopwatch(pid + ".fst", "Time the third pass (optional)")}` });
    // 2 review
    const k2 = [];
    let b2 = "";
    if (!L.prev) {
      k2.push(pid + ".rv.pre");
      b2 = `<p class="task">Nothing to review yet. Sign the signs and phrases you already knew before Day 1, 3 times each.</p>${check(pid + ".rv.pre", "Done")}`;
    } else {
      const P = D.lessons[L.prev];
      k2.push(pid + ".rv.a");
      const ra = val(pid + ".cards.a");
      b2 += `<p class="task"><b>Last lesson (Day ${L.prev}):</b> sign all ${P.v.length} signs from their meanings.</p>
        <div class="row"><button type="button" class="btn sm" data-cards="prev" data-day="${L.day}">Start cards (${P.v.length})</button>${ra ? `<span class="res">${ra.g}/${ra.t} recalled</span>` : ""}</div>
        ${check(pid + ".rv.a", "Done")}`;
      if (L.older.length) {
        k2.push(pid + ".rv.b");
        const rb = val(pid + ".cards.b");
        b2 += `<p class="task"><b>Older signs:</b> ${L.older.length} signs from earlier lessons, cued by their English meaning.</p>
          <div class="row"><button type="button" class="btn sm" data-cards="older" data-day="${L.day}">Start cards (${L.older.length})</button>${rb ? `<span class="res">${rb.g}/${rb.t} recalled</span>` : ""}</div>
          <details class="mini"><summary>Show the list</summary><ul class="olist">${L.older.map(o => `<li>${esc(o[0])} <em>· D${o[1]}</em></li>`).join("")}</ul></details>
          ${check(pid + ".rv.b", "Done")}`;
      }
    }
    steps.push({ id: "s2", title: "Spaced review", mins: "8 min", keys: k2, body: () => b2 });
    // 3 new signs
    const k3 = [];
    L.v.forEach((v, i) => { k3.push(`${pid}.v${i}.look`, `${pid}.v${i}.sign`); });
    steps.push({ id: "s3", title: `New signs (${L.v.length})`, mins: "15 min", keys: k3, body: () => `
      <p class="hint">Look each sign up on video. Check handshape, location, movement, orientation and mouthing, then sign it 5 times. <span class="rbadge">R</span> = regional: learn your North West form.</p>
      <div class="row wrap"><button type="button" class="btn sm ghost" data-bulk="look" data-day="${L.day}">Tick all: looked up</button><button type="button" class="btn sm ghost" data-bulk="sign" data-day="${L.day}">Tick all: signed 5×</button></div>
      <div class="signs">${L.v.map((v, i) => {
        const lk = isOn(`${pid}.v${i}.look`), sg = isOn(`${pid}.v${i}.sign`), nx = val(`${pid}.v${i}.next`);
        return `<details class="sign${lk && sg ? " ok" : ""}"><summary><span class="g">${v[3] ? '<span class="rbadge">R</span>' : ""}${gloss(v[0])}</span><span class="m">${esc(v[1])}</span><span class="dots"><i class="${lk ? "on" : ""}"></i><i class="${sg ? "on" : ""}"></i></span></summary>
          <div class="sd">${v[2] ? `<p>${esc(v[2])}</p>` : ""}${lookups(v[0], v[1])}
          ${check(`${pid}.v${i}.look`, "Looked up")}${check(`${pid}.v${i}.sign`, "Signed 5×")}
          ${nx === 1 ? `<p class="hint">✓ Recalled at the next lesson</p>` : nx === 0 ? `<p class="hint">✗ Missed at the next lesson</p>` : ""}</div></details>`;
      }).join("")}</div>` });
    // 4 grammar
    const k4 = [pid + ".g.read"];
    L.s.forEach((s, i) => k4.push(`${pid}.s${i}`));
    k4.push(pid + ".g.eng");
    const hide = isOn(pid + ".g.hide");
    steps.push({ id: "s4", title: "Grammar: " + esc(L.gt), mins: "7 min", keys: k4, body: () => `
      <details class="info"${OPEN[pid + "#gtext"] ? " open" : ""} data-open="${pid}#gtext"><summary>Read the explanation</summary>${L.g.map(p => `<p>${gloss(p)}</p>`).join("")}</details>
      ${check(pid + ".g.read", "Read")}
      <p class="task">Sign each model sentence 3 times.</p>
      <div class="sents">${L.s.map((s, i) => `<div class="sent">${check(`${pid}.s${i}`, `<span class="glossline${hide ? " blur" : ""}">${gloss(s[0])}</span>`, esc(s[1]))}</div>`).join("")}</div>
      <div class="row"><button type="button" class="btn sm ghost" data-c-toggle="${pid}.g.hide">${hide ? "Show glosses" : "Hide glosses (sign from English)"}</button></div>
      ${check(pid + ".g.eng", "Signed all of them from the English only")}` });
    // 5 questions
    const k5 = [];
    let b5 = `<h3>A · Today</h3>`;
    L.q.forEach((q, i) => { const key = `${pid}.A${i + 1}`; k5.push("qm." + key); b5 += revealItem(key, `A${i + 1}`, esc(q[0]), q[1], false); });
    L.t.forEach((t, i) => { const key = `${pid}.A${i + 4}`; k5.push("qm." + key); b5 += revealItem(key, `A${i + 4}`, `Sign it, then check the gloss: <i>${esc(t[0])}</i>`, t[1], true); });
    b5 += `<h3>B · From earlier lessons</h3>`;
    if (!L.spiral.length) b5 += `<p class="hint">No earlier lessons yet. Sign today's model sentences from the English only, twice through.</p>`;
    L.spiral.forEach((sp, i) => {
      const key = `${pid}.B${i + 1}`; k5.push("qm." + key);
      const x = qText(sp.kind, sp.day, sp.k);
      b5 += revealItem(key, `B${i + 1}`, `${x.q} <em class="src">D${sp.day}</em>`, x.a, x.g);
    });
    steps.push({ id: "s5", title: "Questions", mins: "7 min", keys: k5, body: () => b5 });
    // 6 production
    const k6 = [pid + ".p.film", pid + ".p.watch", pid + ".p.hand", pid + ".p.face"];
    if (L.week >= 5) k6.push(pid + ".p.zone");
    steps.push({ id: "s6", title: "Production", mins: "3 min", keys: k6, body: () => `
      <div class="taskbox">${esc(L.p)}</div>
      ${check(pid + ".p.film", "Filmed it (camera roll)")}${check(pid + ".p.watch", "Watched it back once")}
      ${check(pid + ".p.hand", "Handshapes checked against the dictionary")}${check(pid + ".p.face", "Face and brows checked")}
      ${L.week >= 5 ? check(pid + ".p.zone", "5 min BSL Zone shadowing", L.week >= 9 ? "Subtitles off first, then on" : "Subtitles on, then sign along") : ""}
      <div class="gapadd"><input type="text" class="txt" id="gapin" placeholder="Add something to your gap list…"><button type="button" class="btn sm" data-gapadd="${L.day}">Add</button></div>` });
    for (const s of steps) {
      s.done = s.keys.filter(k => k.startsWith("qm.") ? marked(k) : isOn(k)).length;
      s.complete = s.keys.length > 0 && s.done === s.keys.length;
    }
    return steps;
  }
  function renderLesson(day) {
    const L = D.lessons[day], pid = "d" + day;
    const steps = lessonSteps(L);
    firstOpen(pid, steps);
    let h = header(pid, `Week ${L.week} · Day ${L.day} · Lesson ${L.i + 1} of 96`, L.title, `${L.v.length} new signs · about 45 min`);
    steps.forEach((s, i) => { h += step(pid, s.id, i + 1, s.title, s.mins, s.keys, s.body()); });
    const left = steps.reduce((a, s) => a + (s.keys.length - s.done), 0);
    if (!S.done[pid] && left) h += `<p class="hint center">${left} task${left > 1 ? "s" : ""} not ticked. You can still mark the day complete.</p>`;
    h += completeBar(pid, "Day");
    return h;
  }

  // ---- review day
  function weekSigns(n) {
    const w = D.weeks[n - 1], out = [];
    for (const d of w.days) D.lessons[d].v.forEach(v => out.push([v[1], d, v[0]]));
    return out;
  }
  function decision(pct) {
    if (pct == null) return "";
    if (pct >= 85) return `<div class="dec good"><b>${pct}%</b>: move on.</div>`;
    if (pct >= 70) return `<div class="dec mid"><b>${pct}%</b>: re-drill your misses for 10 minutes before each of the next 3 lessons.</div>`;
    return `<div class="dec low"><b>${pct}%</b>: repeat steps 2–5 of your two weakest lessons before starting the new week.</div>`;
  }
  function retestPct(n) {
    const r = val(`d${D.weeks[n - 1].review}.retest`);
    const man = val(`d${D.weeks[n - 1].review}.retestman`);
    const total = weekSigns(n).length;
    if (r) return Math.round(r.g / r.t * 100);
    if (man != null && man !== "") return Math.round(Number(man) / total * 100);
    return null;
  }
  function renderReview(day) {
    const R = D.reviews[day], n = R.week, w = D.weeks[n - 1], pid = "d" + day;
    const ws = weekSigns(n);
    const steps = [];
    const rr = val(pid + ".retest");
    const pct = retestPct(n);
    steps.push({ id: "r1", title: `Retest every sign from this week (${ws.length})`, mins: "20 min", keys: [pid + ".r1"], body: `
      <p class="task">Sign each one from its meaning only. Missed cards come round once more at the end. Your score is the first try.</p>
      <div class="row"><button type="button" class="btn" data-cards="retest" data-day="${day}">Start retest (${ws.length})</button></div>
      ${rr ? `<p class="res">First try: <b>${rr.g}/${rr.t}</b> · recovered on the second try: ${rr.s || 0}</p>` : ""}
      <details class="mini"><summary>Did it on paper instead?</summary>${numIn(pid + ".retestman", ws.length, "First-try score")}</details>
      ${decision(pct)}${check(pid + ".r1", "Done")}` });
    const k2 = [];
    let b2 = `<p class="hint">Questions from this week and every earlier week.</p>`;
    R.quiz.forEach((q, i) => { const key = `${pid}.Q${i + 1}`; k2.push("qm." + key); const x = qText(q.kind, q.day, q.k); b2 += revealItem(key, `${i + 1}.`, `${x.q} <em class="src">D${q.day}</em>`, x.a, x.g); });
    const qs = R.quiz.reduce((a, q, i) => a + (val(`qm.${pid}.Q${i + 1}`) === 1 ? 1 : 0), 0);
    b2 += `<p class="res">Score: <b>${qs}/11</b></p>`;
    steps.push({ id: "r2", title: "Cumulative quiz", mins: "15 min", keys: k2, body: b2 });
    steps.push({ id: "r3", title: "Fingerspelling: timed test and receptive", mins: "5 min", keys: [pid + ".fs.t", pid + ".fs.r"], body: `
      <p class="task">Spell all five at a natural pace and time the set.</p><div class="chips">${D.baseline.map(x => `<span>${x}</span>`).join("")}</div>
      ${stopwatch(`fs.w${n}`, "Timed test")}${val("base.fs") != null ? `<p class="hint">Baseline ${Number(val("base.fs")).toFixed(1)} s${val("fs.w" + n) != null ? ` · change ${(val("fs.w" + n) - val("base.fs")).toFixed(1)} s` : ""}</p>` : ""}
      ${check(pid + ".fs.t", "Done: timed test", "Film it every other week to check the handshapes")}
      <a class="btn sm" href="${C.links.practice}" target="_blank" rel="noopener">SignBank practice ↗</a>${numIn(`sb.w${n}`, 20, "Receptive, 20 words")}
      ${check(pid + ".fs.r", "Done: 20 words read")}` });
    const zt = n <= 4 ? "Watch 2–3 minutes of any BSL Zone programme <b>with subtitles on</b>. Pause on every sign you know. Goal: spot 5 signs from this workbook."
      : n <= 8 ? "Watch 2 minutes of an unseen clip <b>with subtitles off</b> and note 5 things you understood. Then watch with subtitles on and count how many were right."
        : "Watch 3 minutes of an unseen clip <b>with subtitles off</b>. Summarise it in your head and pick 5 details. Then check them with subtitles on.";
    steps.push({ id: "r4", title: "Comprehension: BSL Zone", mins: "10 min", keys: [pid + ".zone"], body: `<p class="task">${zt}</p>
      <a class="btn sm" href="${C.links.zone}" target="_blank" rel="noopener">Open BSL Zone ↗</a>
      ${textIn(pid + ".zonename", "Programme or clip (optional)")}${numIn(`zone.w${n}`, 5, "Items right (optional)")}${check(pid + ".zone", "Done")}` });
    const k5 = w.cando.map((c, i) => `n:${pid}.cd${i}`);
    steps.push({ id: "r5", title: "Can-do check", mins: "5 min", keys: k5, body: `<p class="hint">Do each one for real, then answer honestly.</p>` +
      w.cando.map((c, i) => `<div class="cd"><p>${esc(c)}</p>${seg(`${pid}.cd${i}`, [["s", "Secure"], ["n", "Nearly"], ["x", "Not yet"]])}</div>`).join("") });
    steps.push({ id: "r6", title: "Wrap up", mins: "5 min", keys: [pid + ".w.gap", pid + ".w.loop", pid + ".w.next"], body: `
      ${check(pid + ".w.gap", "Went through the gap list and picked the 5 most important items to drill first")}
      ${check(pid + ".w.loop", "Logged Spelling speed in Loop")}${check(pid + ".w.next", "Read next week's overview")}
      <a class="btn sm ghost" href="#/gaps">Open gap list</a>` });
    for (const s of steps) { s.done = s.keys.filter(k => k.startsWith("qm.") ? marked(k) : k.startsWith("n:") ? marked(k.slice(2)) : isOn(k)).length; s.complete = s.done === s.keys.length; }
    firstOpen(pid, steps);
    let h = header(pid, `Week ${n} · Day ${day} · Review day`, `Week ${n} review: ${w.title}`, "about 60 min");
    steps.forEach((s, i) => { h += step(pid, s.id, i + 1, s.title, s.mins, s.keys, s.body); });
    h += completeBar(pid, "Review");
    return h;
  }

  // ---- checkpoints
  function rubric(prefix, crit, cols) {
    cols = cols || [""];
    let h = `<div class="rubric">`;
    crit.forEach((c, i) => {
      h += `<div class="rc"><div><b>${esc(c[0])}</b>${c[3] === "e" ? ' <span class="ess">essential</span>' : ""}<small>${esc(c[1])}</small></div>
        <div class="rcs">${cols.map(col => `<div class="rcol">${col ? `<span class="coll">${col}</span>` : ""}${stepper(`${prefix}${col}.${i}`, c[2])}</div>`).join("")}</div></div>`;
    });
    const totals = cols.map(col => crit.reduce((a, c, i) => a + (Number(val(`${prefix}${col}.${i}`)) || 0), 0));
    const max = crit.reduce((a, c) => a + c[2], 0);
    h += `<div class="rt">${cols.map((col, j) => `<span>${col ? col + ": " : "Total: "}<b>${totals[j]}/${max}</b></span>`).join("")}</div></div>`;
    return { html: h, totals, max };
  }
  function essOk(prefix, crit, col, min) {
    return crit.every((c, i) => c[3] !== "e" || (Number(val(`${prefix}${col}.${i}`)) || 0) >= min);
  }
  function passLine(ok, text) { return `<div class="dec ${ok == null ? "" : ok ? "good" : "low"}">${ok == null ? "" : ok ? "✓ " : "✗ "}${text}</div>`; }
  function auditBlock(pid, k, bar) {
    const a = val(pid + ".audit");
    return `<p class="task">Sign each one from its meaning, cold: no warm-up and no peeking. Pass bar: <b>${bar}/${D.audits[k].length}</b>.</p>
      <div class="row"><button type="button" class="btn" data-cards="audit" data-cp="${k}">Start audit (${D.audits[k].length})</button></div>
      ${a ? passLine(a.g >= bar, `${a.g}/${a.t}`) : ""}`;
  }
  function renderCheckpoint(k) {
    const cp = C.cp[k], pid = "cp" + k;
    const steps = [];
    if (k == 1) {
      const pts = cp.prompts.map((p, i) => `${pid}.p${i}`);
      const score = pts.filter(isOn).length;
      steps.push({ id: "c1", title: "Film the conversation (under 5 min)", keys: [pid + ".film", pid + ".wait"], body: `
        <p class="task">Read each prompt on the next step, then answer straight to camera as if a Deaf person had just asked you.</p>
        ${check(pid + ".film", "Filmed (camera roll)")}${check(pid + ".wait", "Waited at least a day before marking")}` });
      steps.push({ id: "c2", title: "Mark the 18 prompts", keys: [], body: `<p class="hint">${esc(cp.pointRule)}</p>` +
        cp.prompts.map((p, i) => check(`${pid}.p${i}`, esc(p[0]), `${esc(p[1])} · re-do days ${esc(p[2])}`)).join("") +
        passLine(score >= cp.bar, `${score}/18 · bar ${cp.bar}/18 (Signature: 15/18)`) });
      steps.push({ id: "c3", title: "Vocabulary audit", keys: [], body: auditBlock(pid, 1, cp.auditBar) });
    } else if (k == 2) {
      const ra = rubric(pid + ".r", cp.crit, ["A", "B"]);
      steps.push({ id: "c1", title: "Choose titles", keys: [`n:${pid}.ta`, `n:${pid}.tb`], body: `
        <p class="task"><b>Recording A · BSL102</b></p>${seg(pid + ".ta", cp.titlesA.map((t, i) => [String(i), esc(t)]), true)}
        <p class="task"><b>Recording B · BSL103</b></p>${seg(pid + ".tb", cp.titlesB.map((t, i) => [String(i), esc(t)]), true)}` });
      steps.push({ id: "c2", title: "Prepare and film", keys: cp.prep.map((p, i) => `${pid}.prep${i}`), body: cp.prep.map((p, i) => check(`${pid}.prep${i}`, esc(p))).join("") });
      steps.push({ id: "c3", title: "Mark both recordings", keys: [], body: `<p class="hint">${esc(cp.scale)}</p>${ra.html}
        ${passLine(val(pid + ".rA.0") == null ? null : ra.totals[0] >= cp.bar && essOk(pid + ".r", cp.crit, "A", cp.essentialMin), `Recording A: bar ${cp.bar}/40 and at least ${cp.essentialMin}/4 on the essentials (Signature: 20/40)`)}
        ${passLine(val(pid + ".rB.0") == null ? null : ra.totals[1] >= cp.bar && essOk(pid + ".r", cp.crit, "B", cp.essentialMin), `Recording B: bar ${cp.bar}/40 and at least ${cp.essentialMin}/4 on the essentials`)}` });
      steps.push({ id: "c4", title: "Audit and receptive check", keys: [], body: auditBlock(pid, 2, cp.auditBar) +
        `<a class="btn sm" href="${C.links.practice}" target="_blank" rel="noopener">SignBank practice ↗</a>${numIn(pid + ".sb", 20, "Receptive, 20 words")}
        ${marked(pid + ".sb") ? passLine(Number(val(pid + ".sb")) >= cp.sbBar, `bar ${cp.sbBar}/20`) : ""}` });
    } else if (k == 3) {
      const ra = rubric(pid + ".r", cp.crit, [""]);
      steps.push({ id: "c1", title: "Receptive test (BSL201-style)", keys: cp.receptive.map((p, i) => `${pid}.rec${i}`), body:
        `<a class="btn sm" href="${C.links.zone}" target="_blank" rel="noopener">Open BSL Zone ↗</a>${textIn(pid + ".prog", "Programme name (optional)")}` +
        cp.receptive.map((p, i) => check(`${pid}.rec${i}`, esc(p))).join("") +
        `${numIn(pid + ".rec", 12, "Answers right")}${marked(pid + ".rec") ? passLine(Number(val(pid + ".rec")) >= cp.recBar, `bar ${cp.recBar}/12 (Signature's pass mark)`) : ""}` });
      steps.push({ id: "c2", title: "Presentation (BSL202-style)", keys: [`n:${pid}.topic`, ...cp.prep.map((p, i) => `${pid}.prep${i}`)], body:
        `<p class="task">Choose a Theme 1 topic:</p>${seg(pid + ".topic", cp.topics.map((t, i) => [String(i), esc(t)]), true)}` + cp.prep.map((p, i) => check(`${pid}.prep${i}`, esc(p))).join("") });
      steps.push({ id: "c3", title: "Mark the presentation", keys: [], body: ra.html + passLine(val(pid + ".r.0") == null ? null : ra.totals[0] >= cp.bar && essOk(pid + ".r", cp.crit, "", cp.essentialMin), `bar ${cp.bar}/30 and at least ${cp.essentialMin}/4 on both essentials (Signature: 15/30)`) });
      steps.push({ id: "c4", title: "Vocabulary audit", keys: [], body: auditBlock(pid, 3, cp.auditBar) });
    } else {
      const pc = C.cp[3].crit;
      const rp = rubric(pid + ".p", pc, [""]);
      const rc = rubric(pid + ".c", cp.convCrit, [""]);
      const th = val(pid + ".theme");
      const ct = val(pid + ".ctheme");
      steps.push({ id: "c1", title: "Presentation, 3–5 min (BSL202-style)", keys: [`n:${pid}.theme`, pid + ".pfilm"], body:
        `<p class="task">Theme:</p>${seg(pid + ".theme", cp.themes.map(t => [t, esc(t)]))}<p class="hint">Or your rehearsed Day 110 or 111 talk, framed around one of these themes. Prepare for 30 minutes.</p>
        ${check(pid + ".pfilm", "Filmed 3–5 minutes, then waited a day before marking")}${rp.html}
        ${passLine(val(pid + ".p.0") == null ? null : rp.totals[0] >= cp.presBar && essOk(pid + ".p", pc, "", cp.essentialMin), `bar ${cp.presBar}/30 and at least ${cp.essentialMin}/4 on both essentials`)}` });
      const qs = ct ? cp.everyday.concat(cp.themeQs[ct]) : [];
      steps.push({ id: "c2", title: "Conversation simulation, 6–7 min (BSL203-style)", keys: [`n:${pid}.ctheme`, pid + ".cfilm"], body:
        `<p class="task">${esc(cp.convIntro)}</p><p class="task">Theme (different from your presentation):</p>
        ${seg(pid + ".ctheme", cp.themes.filter(t => t !== th).map(t => [t, esc(t)]))}
        ${qs.length ? `<ol class="qlist">${qs.map(q => `<li>${esc(q)}</li>`).join("")}</ol>` : `<p class="hint">Choose a theme to see the 13 questions.</p>`}
        ${check(pid + ".cfilm", "Filmed 6–7 minutes, then waited a day before marking")}${rc.html}
        ${passLine(val(pid + ".c.0") == null ? null : rc.totals[0] >= cp.convBar && essOk(pid + ".c", cp.convCrit, "", cp.essentialMin), `bar ${cp.convBar}/30 and at least ${cp.essentialMin}/4 on both essentials (Signature: 15/30)`)}` });
      steps.push({ id: "c3", title: "Whole-book vocabulary audit", keys: [], body: auditBlock(pid, 4, cp.auditBar) });
      const b = val("base.fs"), f = val("fs.w16");
      steps.push({ id: "c4", title: "Fingerspelling, then and now", keys: [], body: `
        <table class="kv"><tr><td>Timed test, Day 0</td><td>${b != null ? Number(b).toFixed(1) + " s" : "–"}</td></tr>
        <tr><td>Timed test, Week 16</td><td>${f != null ? Number(f).toFixed(1) + " s" : "–"}</td></tr>
        <tr><td>Change</td><td>${b != null && f != null ? (f - b).toFixed(1) + " s" : "–"}</td></tr>
        <tr><td>SignBank /20, Day 0 → Week 16</td><td>${val("base.sb20") ?? "–"} → ${val("sb.w16") ?? "–"}</td></tr></table>` });
    }
    for (const s of steps) { s.done = s.keys.filter(x => x.startsWith("n:") ? marked(x.slice(2)) : isOn(x)).length; s.complete = s.keys.length ? s.done === s.keys.length : false; }
    firstOpen(pid, steps);
    let h = header(pid, `Checkpoint ${k} · Day ${cp.day} · after the review`, cp.title, "90–120 min · mark it a day later");
    h += `<p>${esc(cp.intro)}</p><div class="note">${esc(C.honesty)}</div>`;
    steps.forEach((s, i) => { h += step(pid, s.id, i + 1, s.title, "", s.keys, s.body); });
    h += `<details class="info"><summary>Outcome: what to do next</summary><p>${esc(cp.outcome)}</p></details>`;
    h += completeBar(pid, "Checkpoint");
    return h;
  }

  // ---- gap list
  function renderGaps() {
    const act = S.gaps.filter(g => !g.x), old = S.gaps.filter(g => g.x);
    const item = g => `<li class="gap${g.x ? " x" : ""}"><div><b>${esc(g.t)}</b><small>${g.d ? "Day " + g.d + " · " : ""}added ${fmtDate(g.a)}</small></div>
      <div class="rts">${g.r.map((r, i) => `<button type="button" data-gaprt="${g.id}" data-i="${i}" class="${r ? "on" : ""}" aria-label="Re-test ${i + 1}">${i + 1}</button>`).join("")}<button type="button" class="del" data-gapdel="${g.id}" aria-label="Delete">×</button></div></li>`;
    return `<section><h1>Gap list</h1><p class="hint">Things to revisit. On review days, re-test each item and tap 1, 2, 3. An item drops to Cleared once all three pass.</p>
      <div class="gapadd"><input type="text" class="txt" id="gapin" placeholder="Sign or structure…"><button type="button" class="btn sm" data-gapadd="">Add</button></div>
      <ul class="gaps">${act.map(item).join("") || '<li class="empty">Nothing here yet. Missed flashcards can be added automatically.</li>'}</ul>
      ${old.length ? `<details class="mini"><summary>Cleared (${old.length})</summary><ul class="gaps">${old.map(item).join("")}</ul></details>` : ""}</section>`;
  }

  // ---- sign index
  let IDXQ = "", IDXR = false;
  function idxResults() {
    const q = IDXQ.trim().toLowerCase();
    let list = ALL_SIGNS;
    if (IDXR) list = list.filter(s => s.r);
    if (q) list = list.filter(s => s.g.toLowerCase().includes(q) || s.m.toLowerCase().includes(q));
    const shown = list.slice(0, 150);
    return `<p class="hint">${list.length} sign${list.length !== 1 ? "s" : ""}${list.length > 150 ? " · showing the first 150, type to narrow" : ""}</p>` +
      `<div class="signs">${shown.map(s => `<details class="sign"><summary><span class="g">${s.r ? '<span class="rbadge">R</span>' : ""}${gloss(s.g)}</span><span class="m">${esc(s.m)}</span><span class="dy">D${s.day}</span></summary>
        <div class="sd">${s.n ? `<p>${esc(s.n)}</p>` : ""}${lookups(s.g, s.m)}<a class="btn sm ghost" href="#/d${s.day}">Go to Day ${s.day}</a></div></details>`).join("")}</div>`;
  }
  function renderSigns() {
    return `<section><h1>Signs</h1><input type="search" class="txt" id="idxq" placeholder="Search a gloss or meaning…" value="${esc(IDXQ)}">
      <label class="chk${IDXR ? " on" : ""}"><input type="checkbox" id="idxr"${IDXR ? " checked" : ""}><span class="box"></span><span class="lbl">Regional (R) signs only: check your North West forms</span></label>
      <div id="idxres">${idxResults()}</div></section>`;
  }

  // ---- logs
  function renderLogs() {
    const rows = D.weeks.map(w => {
      const n = w.n, rd = "d" + w.review;
      const pct = retestPct(n);
      const qs = D.reviews[w.review].quiz.reduce((a, q, i) => a + (val(`qm.${rd}.Q${i + 1}`) === 1 ? 1 : 0), 0);
      const anyq = D.reviews[w.review].quiz.some((q, i) => marked(`qm.${rd}.Q${i + 1}`));
      const sec = w.cando.filter((c, i) => val(`${rd}.cd${i}`) === "s").length;
      const fs = val("fs.w" + n);
      return `<tr><td>${n}</td><td>${pct != null ? pct + "%" : ""}</td><td>${anyq ? qs : ""}</td><td>${fs != null ? Number(fs).toFixed(1) : ""}</td><td>${val("sb.w" + n) ?? ""}</td><td>${val("zone.w" + n) ?? ""}</td><td>${w.cando.some((c, i) => marked(`${rd}.cd${i}`)) ? sec + "/" + w.cando.length : ""}</td></tr>`;
    }).join("");
    let daily = "";
    for (const w of D.weeks) daily += `<tr><td>${w.n}</td>${w.days.map(d => `<td>${val(`d${d}.fs10`) ?? ""}</td>`).join("")}</tr>`;
    const st = progressStats();
    return `<section><h1>Logs</h1>
      <div class="stats"><div><b>${st.daysDone}</b><span>days complete</span></div><div><b>${st.looked}</b><span>signs looked up</span></div><div><b>${val("base.fs") != null ? Number(val("base.fs")).toFixed(1) + "s" : "–"}</b><span>baseline timed test</span></div></div>
      <h2>Weekly dashboard</h2><div class="tw"><table class="lt"><thead><tr><th>Wk</th><th>Retest</th><th>Quiz /11</th><th>FS s</th><th>SB /20</th><th>Zone /5</th><th>Can-do</th></tr></thead><tbody>${rows}</tbody></table></div>
      <p class="hint">Filled in automatically from your review days.</p>
      <h2>Daily receptive score (/10)</h2><div class="tw"><table class="lt"><thead><tr><th>Wk</th><th>L1</th><th>L2</th><th>L3</th><th>L4</th><th>L5</th><th>L6</th></tr></thead><tbody>${daily}</tbody></table></div></section>`;
  }

  // ---- guide
  function renderGuide() {
    return `<section><h1>Guide</h1>${C.guide.map((g, i) => `<details class="info"${i === 0 ? " open" : ""}><summary>${esc(g.title)}</summary>${g.html}</details>`).join("")}</section>`;
  }

  // ---- backup
  function renderBackup() {
    return `<section><h1>Backup</h1>
      <p>Your progress lives only in this browser on this phone. Export a backup file now and then, and keep it safe (Google Drive, email it to yourself, anywhere).</p>
      <p class="hint">Last export: ${S.exported ? new Date(S.exported).toLocaleString() : "never"}</p>
      <div class="row wrap"><button type="button" class="btn primary" id="exp">Export backup file</button><label class="btn ghost">Import backup<input type="file" id="imp" accept="application/json,.json" hidden></label></div>
      <h2>Jump to a page</h2><select id="jump" class="txt">${SEQ.map(p => { const l = pageLabel(p); return `<option value="${p}">${l.short} · ${esc(l.title)}</option>`; }).join("")}</select>
      <h2>Storage</h2><p class="hint" id="persist">Checking…</p>
      <h2>Reset</h2><p class="hint">Erases all progress on this phone. Export first.</p><button type="button" class="btn danger" id="reset">Erase all progress</button></section>`;
  }

  // ------------------------------------------------------------ flashcard sessions
  let CARD = null;
  function openCards(kind, opts) {
    let deck = [], title = "", onDone;
    if (kind === "prev") {
      const L = D.lessons[opts.day], P = D.lessons[L.prev];
      deck = P.v.map((v, i) => ({ m: v[1], g: v[0], d: L.prev, i }));
      title = `Day ${L.prev} signs`;
      onDone = r => {
        S.n[`d${opts.day}.cards.a`] = { g: r.g, t: r.t };
        r.items.forEach(it => { S.n[`d${L.prev}.v${it.i}.next`] = it.ok ? 1 : 0; });
        S.c[`d${opts.day}.rv.a`] = true;
      };
    } else if (kind === "older") {
      const L = D.lessons[opts.day];
      deck = L.older.map(o => ({ m: o[0], d: o[1], g: o[2] }));
      title = "Older signs";
      onDone = r => { S.n[`d${opts.day}.cards.b`] = { g: r.g, t: r.t }; S.c[`d${opts.day}.rv.b`] = true; };
    } else if (kind === "retest") {
      const n = D.reviews[opts.day].week;
      deck = weekSigns(n).map(x => ({ m: x[0], d: x[1], g: x[2] }));
      title = `Week ${n} retest`;
      opts.twoPass = true;
      onDone = r => { S.n[`d${opts.day}.retest`] = { g: r.g, t: r.t, s: r.second }; S.c[`d${opts.day}.r1`] = true; };
    } else if (kind === "audit") {
      deck = D.audits[opts.cp].map(x => ({ m: x[0], d: x[1], g: x[2] }));
      title = `Checkpoint ${opts.cp} audit`;
      onDone = r => { S.n[`cp${opts.cp}.audit`] = { g: r.g, t: r.t }; };
    }
    CARD = { deck, title, onDone, idx: 0, rev: false, res: [], second: [], pass: 1, twoPass: !!opts.twoPass, addGaps: true, finished: false };
    renderCard();
  }
  function renderCard() {
    let m = $("#modal");
    if (!m) { m = document.createElement("div"); m.id = "modal"; document.body.appendChild(m); }
    document.body.classList.add("noscroll");
    const c = CARD;
    if (c.finished) {
      const missed = c.res.filter(r => !r.ok);
      m.innerHTML = `<div class="cardwrap"><div class="ctop"><span>${esc(c.title)}</span></div>
        <div class="summary"><h2>${c.res.filter(r => r.ok).length} / ${c.res.length}</h2><p>recalled on the first try${c.twoPass ? ` · ${c.second.filter(r => r.ok).length} recovered on the second` : ""}</p>
        ${missed.length ? `<ul class="olist">${missed.map(r => `<li><b>${gloss(r.g)}</b>: ${esc(r.m)} <em>· D${r.d}</em></li>`).join("")}</ul>
        <label class="chk${c.addGaps ? " on" : ""}"><input type="checkbox" id="cgap"${c.addGaps ? " checked" : ""}><span class="box"></span><span class="lbl">Add the ${missed.length} missed to my gap list</span></label>` : "<p>Nothing missed.</p>"}
        <button type="button" class="btn primary block" id="csave">Save and close</button></div></div>`;
      return;
    }
    const list = c.pass === 1 ? c.deck : c.redo;
    const it = list[c.idx];
    m.innerHTML = `<div class="cardwrap"><div class="ctop"><button type="button" class="x" id="cclose" aria-label="Close">×</button><span>${esc(c.title)}${c.pass === 2 ? " · second try" : ""}</span><span>${c.idx + 1} / ${list.length}</span></div>
      <div class="cprog"><i style="width:${(c.idx / list.length * 100).toFixed(1)}%"></i></div>
      <div class="card big"><small>Sign this · from Day ${it.d}</small><div class="front">${esc(it.m)}</div>
      ${c.rev ? `<div class="back">${gloss(it.g)}</div>${lookups(it.g, it.m)}` : ""}</div>
      <div class="cact">${c.rev ? `<button type="button" class="btn no" data-cm="0">✗ Missed</button><button type="button" class="btn ok" data-cm="1">✓ Got it</button>`
        : `<button type="button" class="btn primary block" id="crev">Show the sign</button>`}</div></div>`;
  }
  function cardMark(ok) {
    const c = CARD, list = c.pass === 1 ? c.deck : c.redo, it = list[c.idx];
    (c.pass === 1 ? c.res : c.second).push(Object.assign({}, it, { ok }));
    c.idx++; c.rev = false;
    if (c.idx >= list.length) {
      if (c.pass === 1 && c.twoPass && c.res.some(r => !r.ok)) { c.pass = 2; c.redo = c.res.filter(r => !r.ok); c.idx = 0; }
      else c.finished = true;
    }
    renderCard();
  }
  function closeCards(saveIt) {
    if (saveIt && CARD) {
      const c = CARD;
      const r = { g: c.res.filter(x => x.ok).length, t: c.res.length, items: c.res, second: c.second.filter(x => x.ok).length };
      c.onDone(r);
      if (c.addGaps) { let n = 0; c.res.filter(x => !x.ok).forEach(x => { if (addGap(`${x.g} (${x.m})`, x.d)) n++; }); if (n) toast(`${n} added to gap list`); }
      save();
    }
    CARD = null; const m = $("#modal"); if (m) m.remove(); document.body.classList.remove("noscroll");
    render(false);
  }

  // ------------------------------------------------------------ stopwatch
  let SW = null;
  function swToggle(el) {
    const k = el.dataset.sw, t = el.querySelector(".swt"), b = el.querySelector("[data-swgo]");
    if (SW && SW.k === k) {
      clearInterval(SW.int); const secs = (performance.now() - SW.t0) / 1000; SW = null;
      S.n[k] = Math.round(secs * 10) / 10; save(); toast(`Saved ${S.n[k].toFixed(1)} s`); render(false); return;
    }
    if (SW) clearInterval(SW.int);
    const t0 = performance.now();
    SW = { k, t0, int: setInterval(() => { t.textContent = ((performance.now() - t0) / 1000).toFixed(1) + " s"; }, 100) };
    b.textContent = "Stop"; b.classList.add("running");
  }

  // ------------------------------------------------------------ router & render
  function route() { const h = location.hash.replace(/^#\/?/, ""); return h || "home"; }
  function render(top = true) {
    const pid = route();
    const y = window.scrollY;
    let body = "", seqIdx = SEQ.indexOf(pid), title = "BSL from Zero";
    if (pid === "home") body = renderHome();
    else if (pid === "weeks") { body = renderWeeks(); title = "All weeks"; }
    else if (pid === "gaps") { body = renderGaps(); title = "Gap list"; }
    else if (pid === "signs") { body = renderSigns(); title = "Signs"; }
    else if (pid === "logs") { body = renderLogs(); title = "Logs"; }
    else if (pid === "guide") { body = renderGuide(); title = "Guide"; }
    else if (pid === "backup") { body = renderBackup(); title = "Backup"; }
    else if (seqIdx >= 0) {
      const l = pageLabel(pid); title = l.short;
      if (pid[0] === "w") body = renderWeek(+pid.slice(1));
      else if (pid.startsWith("cp")) body = renderCheckpoint(+pid.slice(2));
      else { const d = +pid.slice(1); body = D.lessons[d] ? renderLesson(d) : renderReview(d); }
      if (S.last !== pid) { S.last = pid; save(); }
    } else { location.hash = "#/home"; return; }
    // soft banner: earlier pages not marked complete
    let banner = "";
    if (seqIdx > 0) {
      const pending = SEQ.slice(0, seqIdx).filter(p => !S.done[p]);
      if (pending.length && !DISMISSED[pid]) {
        const first = pending[pending.length - 1];
        banner = `<div class="soft"><a href="#/${first}">${pageLabel(first).short} isn't marked complete${pending.length > 1 ? ` (+${pending.length - 1} earlier)` : ""}</a><button type="button" data-dismiss="${pid}" aria-label="Dismiss">×</button></div>`;
      }
    }
    const prev = seqIdx > 0 ? SEQ[seqIdx - 1] : null, next = seqIdx >= 0 && seqIdx < SEQ.length - 1 ? SEQ[seqIdx + 1] : null;
    app.innerHTML = `<div class="top"><a href="#/home" class="hm" aria-label="Home">⌂</a><span class="tt">${esc(title)}</span><button type="button" class="mn" id="menu" aria-label="Menu">☰</button></div>
      ${banner}<main>${body}</main>
      ${seqIdx >= 0 ? `<nav class="pn">${prev ? `<a href="#/${prev}">‹ ${pageLabel(prev).short}</a>` : "<span></span>"}<span class="pos">${seqIdx + 1}/${SEQ.length}</span>${next ? `<a href="#/${next}" class="nx">${pageLabel(next).short} ›</a>` : "<span></span>"}</nav>` : ""}`;
    if (top) window.scrollTo(0, 0); else window.scrollTo(0, y);
    if (pid === "backup") afterBackup();
  }
  const DISMISSED = {};

  function afterBackup() {
    $("#jump").value = S.last && SEQ.includes(S.last) ? S.last : nextUp();
    if (navigator.storage && navigator.storage.persisted) navigator.storage.persisted().then(p => { const el = $("#persist"); if (el) el.textContent = p ? "Protected: the browser has agreed not to clear this data automatically." : "Not protected yet. The browser may clear the data if storage runs low. Installing the app to your home screen usually helps. Keep backups either way."; });
    else $("#persist").textContent = "Unknown on this browser. Keep backups.";
  }

  // ------------------------------------------------------------ events
  document.addEventListener("change", e => {
    const t = e.target;
    if (t.dataset.c) { S.c[t.dataset.c] = t.checked; if (!t.checked) delete S.c[t.dataset.c]; save(); render(false); return; }
    if (t.dataset.n) { const v = t.value === "" ? null : Number(t.value); if (v == null) delete S.n[t.dataset.n]; else S.n[t.dataset.n] = v; save(); render(false); return; }
    if (t.dataset.t) { S.n[t.dataset.t] = t.value; save(); return; }
    if (t.id === "idxr") { IDXR = t.checked; render(false); return; }
    if (t.id === "cgap" && CARD) { CARD.addGaps = t.checked; renderCard(); return; }
    if (t.id === "jump") { location.hash = "#/" + t.value; return; }
    if (t.id === "imp") {
      const f = t.files[0]; if (!f) return;
      f.text().then(txt => {
        const o = JSON.parse(txt);
        if (!o || o.v !== 1 || typeof o.c !== "object") throw new Error("bad");
        if (!confirm("Replace the progress on this phone with this backup?")) return;
        S = Object.assign(fresh(), o); save(); toast("Backup restored"); render();
      }).catch(() => alert("That file isn't a valid backup."));
    }
  });
  document.addEventListener("input", e => {
    if (e.target.id === "idxq") { IDXQ = e.target.value; const r = $("#idxres"); if (r) r.innerHTML = idxResults(); }
  });
  document.addEventListener("toggle", e => {
    const d = e.target; if (d.tagName === "DETAILS" && d.dataset.open) OPEN[d.dataset.open] = d.open;
  }, true);
  document.addEventListener("click", e => {
    const t = e.target.closest("button, [data-c-set]");
    if (!t) return;
    const ds = t.dataset;
    if (ds.cSet) { S.c[ds.cSet] = true; save(); render(false); }
    else if (ds.cToggle) { S.c[ds.cToggle] = !S.c[ds.cToggle]; save(); render(false); }
    else if (ds.qm) { S.n["qm." + ds.qm] = Number(ds.v); save(); render(false); }
    else if (ds.seg) { S.n[ds.seg] = S.n[ds.seg] === ds.v ? null : ds.v; if (S.n[ds.seg] == null) delete S.n[ds.seg]; save(); render(false); }
    else if (ds.step) { const cur = S.n[ds.step]; let v = cur == null ? (+ds.d > 0 ? 0 : 0) : cur + Number(ds.d); if (cur == null && +ds.d > 0) v = 1; v = Math.max(0, Math.min(+ds.max, v)); S.n[ds.step] = v; save(); render(false); }
    else if (ds.done) { S.done[ds.done] = new Date().toISOString(); save(); toast("Marked complete"); render(false); }
    else if (ds.undone) { delete S.done[ds.undone]; save(); render(false); }
    else if (ds.bulk) { const L = D.lessons[ds.day]; L.v.forEach((v, i) => { S.c[`d${ds.day}.v${i}.${ds.bulk}`] = true; }); save(); render(false); }
    else if (ds.cards) { openCards(ds.cards, { day: +ds.day, cp: ds.cp }); }
    else if (ds.dismiss) { DISMISSED[ds.dismiss] = true; render(false); }
    else if (ds.gapadd !== undefined) { const i = $("#gapin"); if (i && addGap(i.value, ds.gapadd ? +ds.gapadd : null)) { save(); toast("Added to gap list"); render(false); } }
    else if (ds.gaprt) { const g = S.gaps.find(x => String(x.id) === ds.gaprt); if (g) { g.r[+ds.i] = g.r[+ds.i] ? 0 : 1; g.x = g.r.every(Boolean) ? 1 : 0; save(); render(false); } }
    else if (ds.gapdel) { if (confirm("Delete this item?")) { S.gaps = S.gaps.filter(x => String(x.id) !== ds.gapdel); save(); render(false); } }
    else if (ds.swgo !== undefined) swToggle(t.closest("[data-sw]"));
    else if (ds.swclr !== undefined) { delete S.n[t.closest("[data-sw]").dataset.sw]; save(); render(false); }
    else if (ds.cm !== undefined) cardMark(ds.cm === "1");
    else if (t.id === "crev") { CARD.rev = true; renderCard(); }
    else if (t.id === "cclose") { if (!CARD.res.length || confirm("Stop this session? Nothing will be saved.")) closeCards(false); }
    else if (t.id === "csave") closeCards(true);
    else if (t.id === "menu") toggleMenu();
    else if (t.id === "exp") {
      const blob = new Blob([JSON.stringify(S)], { type: "application/json" });
      const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = `bsl-workbook-backup-${today()}.json`;
      document.body.appendChild(a); a.click(); a.remove();
      S.exported = Date.now(); save(); toast("Backup downloaded"); render(false);
    }
    else if (t.id === "reset") { if (confirm("Erase ALL progress on this phone?") && confirm("Really erase? This can't be undone.")) { S = fresh(); save(); location.hash = "#/home"; render(); } }
  });
  // Enter key in gap input
  document.addEventListener("keydown", e => { if (e.key === "Enter" && e.target.id === "gapin") { const b = $("[data-gapadd]"); if (b) b.click(); } });

  function toggleMenu() {
    let m = $("#sheet");
    if (m) { m.remove(); return; }
    m = document.createElement("div"); m.id = "sheet";
    const nu = nextUp();
    m.innerHTML = `<div class="shbg"></div><div class="sh"><a href="#/${nu}">Today: ${pageLabel(nu).short}</a><a href="#/home">Home</a><a href="#/weeks">All weeks</a><a href="#/gaps">Gap list</a><a href="#/signs">Signs</a><a href="#/logs">Logs</a><a href="#/guide">Guide</a><a href="#/backup">Backup</a></div>`;
    document.body.appendChild(m);
    m.addEventListener("click", () => m.remove());
  }

  window.addEventListener("hashchange", () => { const s = $("#sheet"); if (s) s.remove(); render(true); });
  render(true);
  if ("serviceWorker" in navigator && location.protocol.startsWith("http")) navigator.serviceWorker.register("sw.js").catch(() => {});
})();
