/* ==========================================================================
   Nursing Informatics — Clean 4-Tab Memorization App (v2)
   Simple, Calm, Guided: Learn -> Flashcards -> Challenges -> Bank
   ========================================================================== */

const STORAGE_KEY = "ni_mastery_bank_v1";

// ---------- Helpers ----------
function esc(s) {
  return String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function formatTime(sec) {
  const s = Math.max(0, Math.floor(sec));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
}

function highlightKw(text, trigger, on) {
  if (!on || !trigger) return esc(text);
  const idx = text.toLowerCase().indexOf(trigger.toLowerCase());
  if (idx === -1) return esc(text);
  return `${esc(text.slice(0, idx))}<mark class="kw">${esc(text.slice(idx, idx + trigger.length))}</mark>${esc(text.slice(idx + trigger.length))}`;
}

function getLecture(id) { return LECTURES.find(l => l.id === id); }
function getLecQs(id) { return QUESTIONS.filter(q => q.lecture === id); }

// ---------- Gentle Audio ----------
let audioCtx = null;
function beep(freq, dur = 0.08, type = "sine", vol = 0.05, delay = 0) {
  if (!save.sound) return;
  try {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return;
    if (!audioCtx) audioCtx = new Ctx();
    if (audioCtx.state === "suspended") audioCtx.resume();
    const o = audioCtx.createOscillator();
    const g = audioCtx.createGain();
    const t = audioCtx.currentTime + delay;
    o.type = type;
    o.frequency.setValueAtTime(freq, t);
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    o.connect(g);
    g.connect(audioCtx.destination);
    o.start(t);
    o.stop(t + dur);
  } catch {}
}
function sfxOk() { beep(587, 0.07, "triangle", 0.055, 0); beep(880, 0.11, "triangle", 0.055, 0.06); }
function sfxBad() { beep(220, 0.12, "sawtooth", 0.04, 0); beep(180, 0.13, "sawtooth", 0.035, 0.08); }
function sfxTap() { beep(500, 0.03, "sine", 0.025, 0); }
function sfxWin() { beep(523, 0.08, "triangle", 0.055, 0); beep(659, 0.08, "triangle", 0.055, 0.08); beep(784, 0.14, "triangle", 0.06, 0.16); }

// ---------- Minimal Icons ----------
const I = {
  learn: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>`,
  cards: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="14" height="16" rx="2"/><path d="M7 5V3a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-2"/></svg>`,
  play: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`,
  bank: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></svg>`,
  check: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`,
  x: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`,
  back: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>`,
  next: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>`,
  sun: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>`,
  moon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`,
  volOn: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>`,
  volOff: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>`,
  exam: `<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="9" y1="15" x2="15" y2="15"/><line x1="9" y1="11" x2="15" y2="11"/></svg>`,
  shield: `<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>`,
  link: `<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>`,
  eye: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>`,
  eyeOff: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>`,
  refresh: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg>`
};

// ---------- Persistent State ----------
function defaultSave() {
  return {
    mastered: {},
    wrongIds: [],
    sound: true,
    theme: ""
  };
}

let save = defaultSave();
try {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (raw) save = { ...defaultSave(), ...JSON.parse(raw) };
} catch {}

function persist() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(save)); } catch {}
}

function applyTheme() {
  if (save.theme === "light" || save.theme === "dark") {
    document.documentElement.setAttribute("data-theme", save.theme);
  } else {
    document.documentElement.removeAttribute("data-theme");
  }
}
applyTheme();

function isDark() {
  if (save.theme === "dark") return true;
  if (save.theme === "light") return false;
  return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
}

function toggleTheme() {
  save.theme = isDark() ? "light" : "dark";
  applyTheme();
  persist();
  sfxTap();
  render();
}

function toggleSound() {
  save.sound = !save.sound;
  persist();
  if (save.sound) sfxTap();
  render();
}

function recordMastery(qid, ok) {
  if (ok) {
    save.mastered[qid] = true;
    save.wrongIds = save.wrongIds.filter(x => x !== qid);
  } else {
    delete save.mastered[qid];
    if (!save.wrongIds.includes(qid)) save.wrongIds.push(qid);
  }
  persist();
}

// ---------- Navigation & Session State ----------
let tab = "learn"; // learn | cards | play | bank
let screen = "tab"; // tab | lec-summary | session | result | match
let activeLecId = 1;
let timerId = null;

// Focused Quiz / Drill / Exam Session
let sess = null;

// Flashcards State
let fc = { filter: "todo", queue: [], done: 0, total: 0, flipped: false };

// Match Game State
let match = { filter: "all", pool: [], round: 0, left: [], right: [], selL: null, selR: null, matched: {}, badPair: null, mistakes: 0, totalDone: 0 };

// Bank State
let bank = { sub: "list", search: "", hideAns: false, revealed: {} };

function stopTimer() {
  if (timerId) { clearInterval(timerId); timerId = null; }
}

function switchTab(nextTab) {
  stopTimer();
  tab = nextTab;
  screen = "tab";
  if (tab === "cards") initCards(fc.filter);
  render();
  window.scrollTo(0, 0);
}

// ---------- Prepare Question Item ----------
function makeItem(q, shuffleOpts) {
  if (q.type === "tf") return { q, correctKey: q.ans, opts: null, isRetry: false };
  const raw = ["A", "B", "C", "D"].map(k => ({ orig: k, text: q.options[k] }));
  const list = shuffleOpts ? shuffle(raw) : raw;
  const keys = ["A", "B", "C", "D"];
  let correctKey = "A";
  const opts = list.map((o, idx) => {
    if (o.orig === q.ans) correctKey = keys[idx];
    return { key: keys[idx], text: o.text };
  });
  return { q, correctKey, opts, isRetry: false };
}

// ---------- Launch Lecture (Step 1: Short Summary -> Step 2: Auto-Retry Drill) ----------
function openLecture(lid) {
  stopTimer();
  activeLecId = lid;
  screen = "lec-summary";
  render();
  window.scrollTo(0, 0);
}

function startSession({ title, questions, lecId = null, autoRetry = true, shuffleQs = false, shuffleOpts = true, isExam = false, blitzSec = 0 }) {
  stopTimer();
  if (!questions || questions.length === 0) return;
  const ordered = shuffleQs ? shuffle(questions) : questions.slice();
  sess = {
    title,
    lecId,
    autoRetry,
    shuffleOpts,
    isExam,
    blitzSec,
    blitzLeft: blitzSec,
    items: ordered.map(q => makeItem(q, shuffleOpts)),
    idx: 0,
    answers: {}, // idx -> { chosen, correct, timedOut }
    firstTryRight: 0,
    initialTotal: ordered.length,
    wrongQs: [], // unique wrong question objects
    startedAt: Date.now(),
    finishedAt: null
  };
  screen = "session";
  render();
  window.scrollTo(0, 0);
  if (blitzSec > 0) startBlitzTimer();
}

function startBlitzTimer() {
  stopTimer();
  if (!sess || !sess.blitzSec) return;
  sess.blitzLeft = sess.blitzSec;
  timerId = setInterval(() => {
    if (!sess || screen !== "session" || sess.answers[sess.idx]) return;
    sess.blitzLeft = Math.max(0, +(sess.blitzLeft - 0.1).toFixed(1));
    const el = document.getElementById("blitz-sec");
    if (el) el.textContent = `${Math.ceil(sess.blitzLeft)}ث`;
    if (sess.blitzLeft <= 0) chooseAnswer("__TIMEOUT__", true);
  }, 100);
}

function chooseAnswer(chosen, timedOut = false) {
  if (!sess) return;
  const item = sess.items[sess.idx];
  const ok = !timedOut && chosen === item.correctKey;

  if (sess.isExam) {
    sess.answers[sess.idx] = { chosen, correct: ok, timedOut: false };
    sfxTap();
    render();
    return;
  }

  if (sess.answers[sess.idx]) return;
  sess.answers[sess.idx] = { chosen, correct: ok, timedOut };
  recordMastery(item.q.id, ok);

  if (ok) {
    if (!item.isRetry) sess.firstTryRight += 1;
    sfxOk();
  } else {
    if (!sess.wrongQs.some(w => w.id === item.q.id)) sess.wrongQs.push(item.q);
    // Duolingo-style auto-retry: append missed question to the end of this session!
    if (sess.autoRetry) {
      const retryItem = makeItem(item.q, true);
      retryItem.isRetry = true;
      sess.items.push(retryItem);
    }
    sfxBad();
  }
  render();
}

function nextStep() {
  if (!sess) return;
  if (sess.idx < sess.items.length - 1) {
    sess.idx += 1;
    render();
    window.scrollTo(0, 0);
    if (sess.blitzSec > 0 && !sess.answers[sess.idx]) startBlitzTimer();
  } else {
    finishSession();
  }
}

function prevStep() {
  if (!sess || sess.idx === 0) return;
  sess.idx -= 1;
  render();
  window.scrollTo(0, 0);
}

function finishSession() {
  stopTimer();
  if (!sess) return;
  sess.finishedAt = Date.now();
  if (sess.isExam) {
    sess.firstTryRight = 0;
    sess.wrongQs = [];
    sess.items.forEach((it, i) => {
      const a = sess.answers[i];
      const ok = !!(a && a.correct);
      recordMastery(it.q.id, ok);
      if (ok) sess.firstTryRight += 1;
      else sess.wrongQs.push(it.q);
    });
  }
  if (sess.firstTryRight / sess.initialTotal >= 0.75) sfxWin();
  screen = "result";
  render();
  window.scrollTo(0, 0);
}

// ---------- Flashcards Logic ----------
function initCards(filter) {
  fc.filter = filter;
  let qs = QUESTIONS;
  if (filter === "todo") qs = QUESTIONS.filter(q => !save.mastered[q.id]);
  else if (filter === "wrong") qs = QUESTIONS.filter(q => save.wrongIds.includes(q.id));
  else if (filter.startsWith("lec-")) qs = getLecQs(Number(filter.slice(4)));
  if (filter === "todo" && qs.length === 0) {
    fc.filter = "all";
    qs = QUESTIONS;
  }
  fc.queue = qs.map(q => q.id);
  fc.done = 0;
  fc.total = qs.length;
  fc.flipped = false;
}

function rateCard(knewIt) {
  if (fc.queue.length === 0) return;
  const qid = fc.queue.shift();
  recordMastery(qid, knewIt);
  if (knewIt) {
    fc.done += 1;
    sfxOk();
  } else {
    const pos = Math.min(3, fc.queue.length);
    fc.queue.splice(pos, 0, qid);
    sfxBad();
  }
  fc.flipped = false;
  if (fc.queue.length === 0) sfxWin();
  render();
}

// ---------- Match Game Logic ----------
function startMatch(filter = "all") {
  stopTimer();
  match.filter = filter;
  const qs = filter.startsWith("lec-") ? getLecQs(Number(filter.slice(4))) : QUESTIONS;
  match.pool = shuffle(qs);
  match.round = 0;
  match.mistakes = 0;
  match.totalDone = 0;
  loadMatchRound();
  screen = "match";
  render();
  window.scrollTo(0, 0);
}

function loadMatchRound() {
  const slice = match.pool.slice(match.round * 5, match.round * 5 + 5);
  match.left = slice.map(q => ({ id: q.id, text: q.cueLeft }));
  match.right = shuffle(slice.map(q => ({ id: q.id, text: q.cueRight })));
  match.selL = null;
  match.selR = null;
  match.matched = {};
  match.badPair = null;
}

function tapMatch(side, id) {
  if (match.matched[id]) return;
  match.badPair = null;
  if (side === "L") match.selL = match.selL === id ? null : id;
  else match.selR = match.selR === id ? null : id;
  sfxTap();

  if (match.selL !== null && match.selR !== null) {
    if (match.selL === match.selR) {
      match.matched[match.selL] = true;
      match.totalDone += 1;
      match.selL = null;
      match.selR = null;
      sfxOk();
      if (Object.keys(match.matched).length === match.left.length) {
        setTimeout(() => {
          if (screen !== "match") return;
          if ((match.round + 1) * 5 < match.pool.length) {
            match.round += 1;
            loadMatchRound();
            render();
          } else {
            sfxWin();
            render();
          }
        }, 380);
      }
    } else {
      match.mistakes += 1;
      match.badPair = { L: match.selL, R: match.selR };
      match.selL = null;
      match.selR = null;
      sfxBad();
    }
  }
  render();
}

// ---------- Keyboard Shortcuts ----------
document.addEventListener("keydown", e => {
  if (e.target && (e.target.tagName === "INPUT" || e.target.tagName === "SELECT")) return;
  if (screen === "session" && sess) {
    const it = sess.items[sess.idx];
    const ans = sess.answers[sess.idx];
    if (it.q.type === "mcq") {
      const idx = ["1", "2", "3", "4"].indexOf(e.key);
      if (idx >= 0 && (sess.isExam || !ans)) { e.preventDefault(); chooseAnswer(it.opts[idx].key); return; }
    } else {
      if ((e.key === "1" || e.key.toLowerCase() === "t") && (sess.isExam || !ans)) { e.preventDefault(); chooseAnswer("True"); return; }
      if ((e.key === "2" || e.key.toLowerCase() === "f") && (sess.isExam || !ans)) { e.preventDefault(); chooseAnswer("False"); return; }
    }
    if (e.key === "Enter" && (ans || sess.isExam)) { e.preventDefault(); nextStep(); }
  } else if (screen === "tab" && tab === "cards" && fc.queue.length > 0) {
    if (e.key === " " || e.key === "Enter") { e.preventDefault(); if (!fc.flipped) { fc.flipped = true; sfxTap(); render(); } }
    else if (fc.flipped && e.key === "1") rateCard(false);
    else if (fc.flipped && e.key === "2") rateCard(true);
  }
});

// ==========================================================================
// RENDERERS
// ==========================================================================

function renderHeader() {
  return `
    <header class="header">
      <div class="brand">
        <div class="brand-dot">${I.check}</div>
        <div>
          <div class="brand-name">المعلوماتية التمريضية</div>
          <div class="brand-sub">حفظ الـ 100 سؤال خطوة بخطوة</div>
        </div>
      </div>
      <div class="header-tools">
        <button class="icon-btn" onclick="toggleSound()" title="الصوت">${save.sound ? I.volOn : I.volOff}</button>
        <button class="icon-btn" onclick="toggleTheme()" title="الوضع الليلي">${isDark() ? I.sun : I.moon}</button>
      </div>
    </header>
  `;
}

function renderNav() {
  const items = [
    { id: "learn", label: "احفظ", icon: I.learn },
    { id: "cards", label: "بطاقات", icon: I.cards },
    { id: "play", label: "تحديات", icon: I.play },
    { id: "bank", label: "البنك", icon: I.bank }
  ];
  return `
    <nav class="desktop-tabs">
      ${items.map(t => `<button class="dtab ${tab === t.id ? "active" : ""}" onclick="switchTab('${t.id}')">${t.icon}<span>${t.label}</span></button>`).join("")}
    </nav>
    <nav class="mobile-nav">
      ${items.map(t => `<button class="mtab ${tab === t.id ? "active" : ""}" onclick="switchTab('${t.id}')">${t.icon}<span>${t.label}</span></button>`).join("")}
    </nav>
  `;
}

function renderLearnTab() {
  const mastered = Object.keys(save.mastered).length;
  const wrongCount = save.wrongIds.length;
  const nextLec = LECTURES.find(l => getLecQs(l.id).some(q => !save.mastered[q.id])) || LECTURES[0];
  const ctaText = mastered === 100
    ? "حفظت الـ 100 سؤال! ادخل الامتحان الشامل"
    : mastered === 0
      ? `ابدأ الحفظ — المحاضرة 1`
      : `كمّل الحفظ — المحاضرة ${nextLec.id}`;
  const ctaClick = mastered === 100
    ? `startSession({title:'الامتحان الشامل (100 سؤال)', questions:QUESTIONS, autoRetry:false, shuffleQs:true, shuffleOpts:true, isExam:true})`
    : `openLecture(${nextLec.id})`;

  return `
    <section class="card progress-hero">
      <div class="hero-top">
        <h1 class="hero-title">${mastered === 100 ? "ممتاز! مقفّل البنك بالكامل" : "تقدمك في حفظ البنك"}</h1>
        <span class="hero-ratio num">${mastered} / 100</span>
      </div>
      <div class="bar-track">
        <div class="bar-fill" style="width:${mastered}%; background:${mastered === 100 ? "var(--success)" : "var(--primary)"};"></div>
      </div>
      <button class="btn btn-primary btn-full" onclick="${ctaClick}">
        <span>${ctaText}</span>
        ${I.next}
      </button>
      ${wrongCount > 0 ? `
        <button class="mistake-banner" onclick="startSession({title:'تثبيت أخطائي (${wrongCount} سؤال)', questions:QUESTIONS.filter(q=>save.wrongIds.includes(q.id)), autoRetry:true, shuffleQs:true, shuffleOpts:true})">
          <span>راجع أخطاءك (${wrongCount} سؤال محتاج تثبيت)</span>
          ${I.next}
        </button>
      ` : ""}
    </section>

    <div class="section-label">المحاضرات الثمانية — اضغط على أي محاضرة وابدأ</div>

    <div class="lec-list">
      ${LECTURES.map(lec => {
        const qs = getLecQs(lec.id);
        const done = qs.filter(q => save.mastered[q.id]).length;
        const pct = Math.round((done / qs.length) * 100);
        const isDone = done === qs.length;
        return `
          <button class="lec-row" onclick="openLecture(${lec.id})">
            <div class="lec-badge ${isDone ? "done" : ""}">${isDone ? I.check : lec.id}</div>
            <div class="lec-info">
              <div class="lec-ar">${esc(lec.ar)}</div>
              <div class="lec-en">${esc(lec.en)}</div>
              <div class="lec-mini-bar">
                <div class="lec-mini-fill" style="width:${pct}%; background:${isDone ? "var(--success)" : "var(--primary)"};"></div>
              </div>
            </div>
            <div class="lec-right">
              <span class="lec-stat num">${done}/${qs.length}</span>
            </div>
          </button>
        `;
      }).join("")}
    </div>
  `;
}

function renderLectureSummary() {
  const lec = getLecture(activeLecId);
  const qs = getLecQs(lec.id);
  return `
    <div class="session-top">
      <button class="icon-btn" onclick="screen='tab'; render();" title="رجوع">${I.back}</button>
      <div style="flex:1">
        <div style="font-size:0.78rem; color:var(--primary); font-weight:800;">المحاضرة ${lec.id} من 8</div>
        <h1 style="font-size:1.12rem; font-weight:800;">${esc(lec.ar)}</h1>
      </div>
    </div>

    <div class="card summary-card">
      <button class="btn btn-primary btn-full" onclick="startSession({title:'المحاضرة ${lec.id}: ${esc(lec.ar)}', questions:getLecQs(${lec.id}), lecId:${lec.id}, autoRetry:true, shuffleQs:false, shuffleOpts:true})">
        <span>ابدأ حل أسئلة المحاضرة (${qs.length} سؤال)</span>
        ${I.next}
      </button>

      <div style="font-size:0.82rem; font-weight:800; color:var(--muted); margin-top:18px;">
        خلاصة المحاضرة في ثواني قبل ما تحل:
      </div>

      <div class="summary-list">
        ${lec.summary.map(s => `
          <div class="summary-row">
            <div class="summary-en">${esc(s.en)}</div>
            <div class="summary-ar">${esc(s.ar)}</div>
          </div>
        `).join("")}
      </div>

      <button class="btn btn-primary btn-full" onclick="startSession({title:'المحاضرة ${lec.id}: ${esc(lec.ar)}', questions:getLecQs(${lec.id}), lecId:${lec.id}, autoRetry:true, shuffleQs:false, shuffleOpts:true})">
        <span>تمام، ابدأ الحل الآن (${qs.length} سؤال)</span>
        ${I.next}
      </button>
    </div>
  `;
}

function renderSession() {
  const it = sess.items[sess.idx];
  const q = it.q;
  const total = sess.items.length;
  const ans = sess.answers[sess.idx];
  const answered = Object.keys(sess.answers).length;
  const pct = Math.round(((sess.idx + (ans ? 1 : 0)) / total) * 100);
  const isLast = sess.idx === total - 1;

  return `
    <div class="session-top">
      <button class="icon-btn" onclick="stopTimer(); screen='tab'; render();" title="خروج">${I.x}</button>
      <div class="session-bar-wrap">
        <div class="session-meta">
          <span>${esc(sess.title)}</span>
          <span class="num">${sess.idx + 1} / ${total}</span>
        </div>
        <div class="session-bar">
          <div class="session-bar-fill" style="width:${pct}%;"></div>
        </div>
      </div>
      ${sess.blitzSec > 0 ? `<span id="blitz-sec" class="pill pill-amber num">${Math.ceil(sess.blitzLeft)}ث</span>` : ""}
    </div>

    <div class="card q-card">
      <div class="q-head">
        <div style="display:flex; gap:6px; align-items:center; flex-wrap:wrap;">
          <span class="pill pill-blue num">Q${q.id}</span>
          <span class="pill">${q.type === "mcq" ? "اختياري" : "صح وغلط"}</span>
          ${it.isRetry ? `<span class="pill pill-amber">إعادة للتثبيت</span>` : ""}
        </div>
        ${sess.isExam ? `<span class="pill num">${answered}/${total}</span>` : ""}
      </div>

      <h2 class="q-text">${highlightKw(q.q, q.trigger, !sess.isExam && !!ans)}</h2>

      ${q.type === "mcq" ? `
        <div class="opts">
          ${it.opts.map(o => {
            let cls = "";
            if (sess.isExam) {
              if (ans && ans.chosen === o.key) cls = "selected";
            } else if (ans) {
              if (o.key === it.correctKey) cls = "correct";
              else if (o.key === ans.chosen) cls = "wrong";
              else cls = "dim";
            }
            return `
              <button class="opt ${cls}" ${!sess.isExam && ans ? "disabled" : ""} onclick="chooseAnswer('${o.key}')">
                <span class="opt-letter">${o.key}</span>
                <span>${esc(o.text)}</span>
              </button>
            `;
          }).join("")}
        </div>
      ` : `
        <div class="tf-row">
          ${["True", "False"].map(v => {
            let cls = "";
            if (sess.isExam) {
              if (ans && ans.chosen === v) cls = "selected";
            } else if (ans) {
              if (v === it.correctKey) cls = "correct";
              else if (v === ans.chosen) cls = "wrong";
              else cls = "dim";
            }
            return `
              <button class="tf-opt ${cls}" ${!sess.isExam && ans ? "disabled" : ""} onclick="chooseAnswer('${v}')">
                <strong>${v}</strong>
                <span>${v === "True" ? "صح" : "غلط"}</span>
              </button>
            `;
          }).join("")}
        </div>
      `}

      ${!sess.isExam && ans ? `
        <div class="answer-note ${ans.correct ? "ok" : "bad"}">
          <div class="answer-note-head" style="color:${ans.correct ? "var(--success)" : "var(--error)"};">
            <span>${ans.timedOut ? "الوقت خلص!" : ans.correct ? "صح! ✓" : "غلط — هيرجعلك تاني عشان تثبّته"}</span>
          </div>
          ${q.wrongPart ? `
            <div class="answer-fix">
              <span class="del">✘ ${esc(q.wrongPart)}</span>
              <span class="ins">✔ ${esc(q.rightPart)}</span>
            </div>
          ` : ""}
          <div class="answer-ar">${esc(q.ar)}</div>
          ${q.verifiedNote ? `<div class="slide-tip">تنبيه السلايد: ${esc(q.verifiedNote)}</div>` : ""}
        </div>
      ` : ""}

      <div class="next-bar">
        ${sess.isExam ? `
          <button class="btn btn-soft" onclick="prevStep()" ${sess.idx === 0 ? "disabled" : ""}>السابق</button>
          ${!isLast
            ? `<button class="btn btn-primary" style="flex:1" onclick="nextStep()">التالي ${I.next}</button>`
            : `<button class="btn btn-success" style="flex:1" onclick="finishSession()">تسليم الامتحان (${answered}/${total})</button>`
          }
        ` : ans ? `
          <button class="btn btn-primary btn-full" onclick="nextStep()">
            <span>${isLast ? "عرض النتيجة" : "التالي"}</span>
            ${I.next}
          </button>
        ` : ""}
      </div>
    </div>
  `;
}

function renderResult() {
  const pct = Math.round((sess.firstTryRight / sess.initialTotal) * 100);
  const sec = Math.max(1, Math.round(((sess.finishedAt || Date.now()) - sess.startedAt) / 1000));
  const nextLec = sess.lecId && sess.lecId < 8 ? getLecture(sess.lecId + 1) : null;

  return `
    <div class="card result-card">
      <div class="big-score num" style="color:${pct >= 80 ? "var(--success)" : "var(--primary)"};">${pct}%</div>
      <h1 style="font-size:1.25rem; font-weight:800; margin-bottom:4px;">
        ${sess.autoRetry && !sess.isExam ? "قفّلت الجولة بالكامل! 🎉" : pct >= 85 ? "شغل عالي جداً! 🔥" : "عاش — راجع الأخطاء وكمّل"}
      </h1>
      <p style="font-size:0.86rem; color:var(--muted); margin-bottom:20px;">
        ${esc(sess.title)} • من أول مرة: <strong class="num">${sess.firstTryRight}/${sess.initialTotal}</strong> • الوقت: <strong class="num">${formatTime(sec)}</strong>
      </p>

      <div style="display:flex; flex-direction:column; gap:10px; max-width:360px; margin:0 auto;">
        ${nextLec ? `
          <button class="btn btn-primary btn-full" onclick="openLecture(${nextLec.id})">
            <span>المحاضرة التالية (${nextLec.id}: ${esc(nextLec.ar)})</span>
            ${I.next}
          </button>
        ` : ""}
        ${sess.isExam && sess.wrongQs.length > 0 ? `
          <button class="btn btn-danger btn-full" onclick="startSession({title:'تثبيت أخطاء الامتحان (${sess.wrongQs.length})', questions:sess.wrongQs, autoRetry:true, shuffleQs:true, shuffleOpts:true})">
            <span>ثبّت الأسئلة اللي غلطت فيها (${sess.wrongQs.length})</span>
            ${I.next}
          </button>
        ` : ""}
        <button class="btn btn-soft btn-full" onclick="screen='tab'; render();">رجوع للرئيسية</button>
      </div>
    </div>

    ${sess.isExam && sess.wrongQs.length > 0 ? `
      <div class="section-label">الأسئلة اللي غلطت فيها (${sess.wrongQs.length})</div>
      ${sess.wrongQs.map(q => `
        <div class="card bank-item">
          <div style="display:flex; gap:6px; margin-bottom:8px;">
            <span class="pill pill-blue num">Q${q.id}</span>
            <span class="pill">م${q.lecture}: ${esc(getLecture(q.lecture).ar)}</span>
          </div>
          <div class="ltr" style="font-weight:700; font-size:0.93rem;">${highlightKw(q.q, q.trigger, true)}</div>
          <div class="bank-ans-line ${q.type === "tf" && q.ans === "False" ? "is-false" : ""}">
            ${q.type === "mcq" ? `${q.ans}. ${esc(q.options[q.ans])}` : (q.ans === "True" ? "TRUE ✔" : `FALSE ✘ — ${esc(q.rightPart)}`)}
          </div>
          <div style="font-size:0.84rem; color:var(--muted); margin-top:7px;">${esc(q.ar)}</div>
        </div>
      `).join("")}
    ` : ""}
  `;
}

function renderCardsTab() {
  const q = fc.queue.length > 0 ? QUESTIONS.find(x => x.id === fc.queue[0]) : null;
  const pct = fc.total > 0 ? Math.min(100, Math.round((fc.done / fc.total) * 100)) : 100;

  return `
    <div class="fc-top">
      <select class="select-clean" onchange="initCards(this.value); render();">
        <option value="todo" ${fc.filter === "todo" ? "selected" : ""}>اللي لسه متحفظتش (${100 - Object.keys(save.mastered).length})</option>
        <option value="all" ${fc.filter === "all" ? "selected" : ""}>كل البنك (100)</option>
        ${save.wrongIds.length > 0 ? `<option value="wrong" ${fc.filter === "wrong" ? "selected" : ""}>أخطائي (${save.wrongIds.length})</option>` : ""}
        ${LECTURES.map(l => `<option value="lec-${l.id}" ${fc.filter === `lec-${l.id}` ? "selected" : ""}>م${l.id}: ${esc(l.ar)}</option>`).join("")}
      </select>
      <span class="pill pill-blue num">${fc.done} / ${fc.total}</span>
    </div>

    <div class="bar-track" style="height:7px; margin-bottom:14px;">
      <div class="bar-fill" style="width:${pct}%;"></div>
    </div>

    ${!q ? `
      <div class="card result-card">
        <h2 style="font-size:1.2rem; font-weight:800; color:var(--success); margin-bottom:8px;">خلصت كل البطاقات دي! 🎉</h2>
        <button class="btn btn-primary" onclick="initCards('all'); render();">راجع الـ 100 بطاقة من الأول</button>
      </div>
    ` : `
      <div class="card fc-card ${fc.flipped ? "flipped" : ""}" onclick="if(!fc.flipped){fc.flipped=true; sfxTap(); render();}">
        <div>
          <div class="q-head">
            <span class="pill pill-blue num">Q${q.id}</span>
            <span class="pill">${q.type === "mcq" ? "اختياري" : "صح وغلط"} • م${q.lecture}</span>
          </div>
          <div class="q-text" style="margin-bottom:10px;">${highlightKw(q.q, q.trigger, fc.flipped)}</div>
        </div>

        ${!fc.flipped ? `
          <div style="text-align:center; padding-top:18px; color:var(--primary); font-size:0.86rem; font-weight:800;">
            فكّر في الإجابة واضغط على الكارت للكشف
          </div>
        ` : `
          <div class="fc-ans" onclick="event.stopPropagation()">
            <div class="fc-ans-main">
              ${q.type === "mcq" ? `✔ ${esc(q.options[q.ans])}` : (q.ans === "True" ? "✔ TRUE (صح)" : "✘ FALSE (غلط)")}
            </div>
            ${q.wrongPart ? `<div class="answer-fix"><span class="del">✘ ${esc(q.wrongPart)}</span><span class="ins">✔ ${esc(q.rightPart)}</span></div>` : ""}
            <div class="answer-ar">${esc(q.ar)}</div>
          </div>
        `}
      </div>

      ${fc.flipped ? `
        <div class="fc-actions">
          <button class="btn btn-danger" onclick="rateCard(false)">${I.refresh}<span>لسه — كرره</span></button>
          <button class="btn btn-success" onclick="rateCard(true)">${I.check}<span>حفظته ✓</span></button>
        </div>
      ` : ""}
    `}
  `;
}

function renderPlayTab() {
  const wrongCount = save.wrongIds.length;
  return `
    ${wrongCount > 0 ? `
      <button class="card ch-card" style="width:100%; margin-bottom:12px; border-color:color-mix(in srgb, var(--error) 40%, transparent);"
        onclick="startSession({title:'تثبيت أخطائي (${wrongCount} سؤال)', questions:QUESTIONS.filter(q=>save.wrongIds.includes(q.id)), autoRetry:true, shuffleQs:true, shuffleOpts:true})">
        <div style="display:flex; align-items:center; justify-content:space-between;">
          <div class="ch-icon" style="background:var(--error-soft); color:var(--error);">${I.refresh}</div>
          <span class="pill pill-red">${wrongCount} سؤال</span>
        </div>
        <h3>تثبيت أخطائي</h3>
        <p>حل الأسئلة اللي غلطت فيها بس وهتتعادلك لحد ما تصفرهم كلهم.</p>
      </button>
    ` : ""}

    <div class="challenge-grid">
      <button class="card ch-card" onclick="startSession({title:'الامتحان الشامل (100 سؤال)', questions:QUESTIONS, autoRetry:false, shuffleQs:true, shuffleOpts:true, isExam:true})">
        <div class="ch-icon" style="background:var(--primary-soft); color:var(--primary);">${I.exam}</div>
        <h3>امتحان شامل (100 سؤال)</h3>
        <p>كل البنك بترتيب عشوائي ولخبطة اختيارات — التصحيح بعد ما تخلص.</p>
      </button>

      <button class="card ch-card" onclick="startSession({title:'فخاخ الصح والغلط (50 سؤال)', questions:QUESTIONS.filter(q=>q.type==='tf'), autoRetry:true, shuffleQs:true, shuffleOpts:false})">
        <div class="ch-icon" style="background:var(--warning-soft); color:var(--warning);">${I.shield}</div>
        <h3>فخاخ الصح والغلط (50)</h3>
        <p>كل الـ 50 سؤال صح وغلط مع كشف الكلمة المتغيّرة وتصحيحها فوراً.</p>
      </button>

      <button class="card ch-card" onclick="startMatch('all')">
        <div class="ch-icon" style="background:var(--success-soft); color:var(--success);">${I.link}</div>
        <h3>توصيل الكلمة بالإجابة</h3>
        <p>جولات سريعة من 5 أزواج — أقوى طريقة لتثبيت الربط السريع.</p>
      </button>

      <button class="card ch-card" onclick="startSession({title:'سباق السرعة (20 سؤال)', questions:shuffle(QUESTIONS).slice(0,20), autoRetry:false, shuffleQs:false, shuffleOpts:true, blitzSec:15})">
        <div class="ch-icon" style="background:var(--error-soft); color:var(--error);">${I.play}</div>
        <h3>سباق السرعة (15 ثانية)</h3>
        <p>20 سؤال سريع بوقت 15 ثانية لكل سؤال عشان تثبّت سرعة الإجابة.</p>
      </button>
    </div>
  `;
}

function renderMatchScreen() {
  const totalRounds = Math.ceil(match.pool.length / 5);
  const done = match.totalDone >= match.pool.length;
  return `
    <div class="session-top">
      <button class="icon-btn" onclick="screen='tab'; render();" title="رجوع">${I.back}</button>
      <div style="flex:1">
        <div style="font-weight:800; font-size:0.95rem;">توصيل الكلمة بالإجابة</div>
        <div style="font-size:0.76rem; color:var(--muted);" class="num">جولة ${Math.min(match.round + 1, totalRounds)}/${totalRounds} • أخطاء: ${match.mistakes}</div>
      </div>
      <select class="select-clean" style="min-height:36px; font-size:0.78rem;" onchange="startMatch(this.value)">
        <option value="all" ${match.filter === "all" ? "selected" : ""}>الكل (100)</option>
        ${LECTURES.map(l => `<option value="lec-${l.id}" ${match.filter === `lec-${l.id}` ? "selected" : ""}>م${l.id}</option>`).join("")}
      </select>
    </div>

    ${done ? `
      <div class="card result-card">
        <h2 style="font-size:1.25rem; font-weight:800; color:var(--success); margin-bottom:8px;">ممتاز! وصّلت الكل بنجاح 🎉</h2>
        <p style="font-size:0.86rem; color:var(--muted); margin-bottom:18px;">إجمالي الأخطاء: ${match.mistakes}</p>
        <div style="display:flex; gap:10px; justify-content:center;">
          <button class="btn btn-primary" onclick="startMatch('${match.filter}')">جولة جديدة</button>
          <button class="btn btn-soft" onclick="screen='tab'; render();">رجوع</button>
        </div>
      </div>
    ` : `
      <div class="match-grid">
        <div class="match-col">
          ${match.left.map(x => {
            const cls = match.matched[x.id] ? "ok" : match.selL === x.id ? "sel" : (match.badPair && match.badPair.L === x.id) ? "bad" : "";
            return `<button class="mtile ${cls}" ${match.matched[x.id] ? "disabled" : ""} onclick="tapMatch('L', ${x.id})">${esc(x.text)}</button>`;
          }).join("")}
        </div>
        <div class="match-col">
          ${match.right.map(x => {
            const cls = match.matched[x.id] ? "ok" : match.selR === x.id ? "sel" : (match.badPair && match.badPair.R === x.id) ? "bad" : "";
            return `<button class="mtile ${cls}" ${match.matched[x.id] ? "disabled" : ""} onclick="tapMatch('R', ${x.id})">${esc(x.text)}</button>`;
          }).join("")}
        </div>
      </div>
    `}
  `;
}

function renderBankTab() {
  const term = bank.search.trim().toLowerCase();
  const filtered = QUESTIONS.filter(q => {
    if (!term) return true;
    const hay = [`q${q.id}`, String(q.id), q.q, q.cueLeft, q.cueRight, q.ar, ...(q.options ? Object.values(q.options) : [])].join(" ").toLowerCase();
    return hay.includes(term);
  });

  return `
    <div class="seg-switch">
      <button class="seg-btn ${bank.sub === "list" ? "active" : ""}" onclick="bank.sub='list'; render();">الـ 100 سؤال كاملة</button>
      <button class="seg-btn ${bank.sub === "cram" ? "active" : ""}" onclick="bank.sub='cram'; render();">ملخص الـ 100 سطر</button>
    </div>

    <div class="bank-controls">
      ${bank.sub === "list" ? `
        <input class="search-box" type="text" value="${esc(bank.search)}"
          oninput="bank.search=this.value; updateBankOnly();" placeholder="ابحث بأي كلمة أو رقم سؤال..." />
      ` : ""}
      <button class="btn ${bank.hideAns ? "btn-primary" : "btn-soft"} btn-sm"
        onclick="bank.hideAns=!bank.hideAns; bank.revealed={}; render();">
        ${bank.hideAns ? I.eyeOff : I.eye}
        <span>${bank.hideAns ? "اضغط على السؤال للكشف" : "إخفاء الإجابات للتسميع"}</span>
      </button>
      ${bank.sub === "cram" ? `<button class="btn btn-soft btn-sm no-print" onclick="window.print()">طباعة / PDF</button>` : ""}
    </div>

    <div id="bank-body">
      ${bank.sub === "list" ? renderBankList(filtered) : renderCramList()}
    </div>

    <div class="no-print" style="text-align:center; margin-top:26px;">
      <button style="font-size:0.78rem; color:var(--muted); text-decoration:underline;"
        onclick="if(confirm('تصفير تقدم الحفظ والبدء من الصفر؟')){save={...defaultSave(), sound:save.sound, theme:save.theme}; persist(); switchTab('learn');}">
        تصفير تقدم الحفظ والبدء من الصفر
      </button>
    </div>
  `;
}

function renderBankList(list) {
  if (list.length === 0) return `<div class="card result-card" style="color:var(--muted);">مفيش نتائج مطابقة للبحث.</div>`;
  return list.map(q => {
    const show = !bank.hideAns || !!bank.revealed[q.id];
    const isFalse = q.type === "tf" && q.ans === "False";
    return `
      <div class="card bank-item" style="${bank.hideAns ? "cursor:pointer" : ""}"
        ${bank.hideAns ? `onclick="bank.revealed[${q.id}]=!bank.revealed[${q.id}]; updateBankOnly();"` : ""}>
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
          <div style="display:flex; gap:6px;">
            <span class="pill pill-blue num">Q${q.id}</span>
            <span class="pill">م${q.lecture} • ${q.type === "mcq" ? "اختياري" : "صح وغلط"}</span>
          </div>
          ${save.mastered[q.id] ? `<span class="pill pill-green">محفوظ ✓</span>` : ""}
        </div>
        <div class="ltr" style="font-weight:700; font-size:0.94rem; line-height:1.52;">${highlightKw(q.q, q.trigger, show)}</div>
        ${show ? `
          <div class="bank-ans-line ${isFalse ? "is-false" : ""}">
            ${q.type === "mcq" ? `✔ ${esc(q.options[q.ans])}` : (q.ans === "True" ? "✔ TRUE" : `✘ FALSE — ${esc(q.rightPart)}`)}
          </div>
          <div style="font-size:0.83rem; color:var(--muted); margin-top:7px;">${esc(q.ar)}</div>
          ${q.verifiedNote ? `<div class="slide-tip">${esc(q.verifiedNote)}</div>` : ""}
        ` : `
          <div class="bank-ans-line hidden-ans">اضغط لإظهار الإجابة</div>
        `}
      </div>
    `;
  }).join("");
}

function renderCramList() {
  return LECTURES.map(lec => {
    const qs = getLecQs(lec.id);
    return `
      <div class="card cram-box">
        <div class="cram-head">${lec.id}. ${esc(lec.ar)} (${qs.length})</div>
        ${qs.map(q => {
          const show = !bank.hideAns || !!bank.revealed[q.id];
          const isFalse = q.type === "tf" && q.ans === "False";
          return `
            <div class="cram-line" style="${bank.hideAns ? "cursor:pointer" : ""}"
              ${bank.hideAns ? `onclick="bank.revealed[${q.id}]=!bank.revealed[${q.id}]; render();"` : ""}>
              <div class="cram-q"><span style="color:var(--primary); margin-right:6px;">Q${q.id}</span>${esc(q.cueLeft)}</div>
              ${show
                ? `<div class="cram-a ${isFalse ? "is-false" : ""}">→ ${esc(q.cueRight)}</div>`
                : `<div class="cram-a masked">اضغط للكشف</div>`
              }
            </div>
          `;
        }).join("")}
      </div>
    `;
  }).join("");
}

function updateBankOnly() {
  const el = document.getElementById("bank-body");
  if (!el || bank.sub !== "list") return;
  const term = bank.search.trim().toLowerCase();
  const filtered = QUESTIONS.filter(q => {
    if (!term) return true;
    const hay = [`q${q.id}`, String(q.id), q.q, q.cueLeft, q.cueRight, q.ar, ...(q.options ? Object.values(q.options) : [])].join(" ").toLowerCase();
    return hay.includes(term);
  });
  el.innerHTML = renderBankList(filtered);
}

// ---------- Root Render ----------
function render() {
  const root = document.getElementById("app");
  if (!root) return;
  let body = "";
  if (screen === "lec-summary") body = renderLectureSummary();
  else if (screen === "session") body = renderSession();
  else if (screen === "result") body = renderResult();
  else if (screen === "match") body = renderMatchScreen();
  else {
    body = renderHeader() + renderNav();
    if (tab === "learn") body += renderLearnTab();
    else if (tab === "cards") body += renderCardsTab();
    else if (tab === "play") body += renderPlayTab();
    else if (tab === "bank") body += renderBankTab();
  }
  root.innerHTML = `<div class="page">${body}</div>`;
}

render();
