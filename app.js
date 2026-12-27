/* ==========================================================================
   Nursing Informatics — Flagship 4-Tab Memorization App (v3)
   Simple Flow · Luxury Visual Polish · 3D Flashcards · Auto-Retry Mastery
   ========================================================================== */

const STORAGE_KEY = "ni_mastery_bank_v1";

// Curated harmonious palette per lecture (subtle tint medallions)
const LEC_COLORS = [
  "#2563eb", // L1 Cobalt
  "#0d9488", // L2 Teal
  "#0284c7", // L3 Sky
  "#d97706", // L4 Amber
  "#0891b2", // L5 Cyan
  "#059669", // L6 Emerald
  "#4f46e5", // L7 Indigo
  "#0f766e"  // L8 Deep Teal
];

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
  return `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
}

function highlightKw(text, trigger, on) {
  if (!on || !trigger) return esc(text);
  const idx = text.toLowerCase().indexOf(trigger.toLowerCase());
  if (idx === -1) return esc(text);
  return `${esc(text.slice(0, idx))}<mark class="kw">${esc(text.slice(idx, idx + trigger.length))}</mark>${esc(text.slice(idx + trigger.length))}`;
}

function getLecture(id) { return LECTURES.find(l => l.id === id); }
function getLecQs(id) { return QUESTIONS.filter(q => q.lecture === id); }

// ---------- Lightweight Confetti Burst ----------
function fireConfetti() {
  const canvas = document.getElementById("confetti-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  const colors = ["#2563eb", "#10b981", "#38bdf8", "#f59e0b", "#34d399"];
  const parts = Array.from({ length: 58 }, () => ({
    x: canvas.width * (0.25 + Math.random() * 0.5),
    y: canvas.height * 0.3,
    vx: (Math.random() - 0.5) * 10,
    vy: -Math.random() * 11 - 3,
    size: 5 + Math.random() * 5,
    rot: Math.random() * Math.PI * 2,
    vr: (Math.random() - 0.5) * 0.25,
    color: colors[Math.floor(Math.random() * colors.length)],
    life: 1
  }));
  let frame = 0;
  function tick() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    let alive = false;
    for (const p of parts) {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.32;
      p.rot += p.vr;
      p.life -= 0.016;
      if (p.life > 0) {
        alive = true;
        ctx.save();
        ctx.globalAlpha = Math.max(0, p.life);
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
        ctx.restore();
      }
    }
    frame++;
    if (alive && frame < 110) requestAnimationFrame(tick);
    else ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
  requestAnimationFrame(tick);
}

// ---------- Subtle Audio ----------
let audioCtx = null;
function beep(freq, dur = 0.08, type = "sine", vol = 0.045, delay = 0) {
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
function sfxOk() { beep(587, 0.07, "triangle", 0.05, 0); beep(880, 0.11, "triangle", 0.05, 0.06); }
function sfxBad() { beep(220, 0.11, "sawtooth", 0.035, 0); beep(175, 0.12, "sawtooth", 0.03, 0.08); }
function sfxTap() { beep(520, 0.028, "sine", 0.022, 0); }
function sfxWin() { beep(523, 0.08, "triangle", 0.05, 0); beep(659, 0.08, "triangle", 0.05, 0.08); beep(784, 0.14, "triangle", 0.055, 0.16); }

// ---------- Crisp Minimal Stroke Icons ----------
const I = {
  learn: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>`,
  cards: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="14" height="16" rx="2"/><path d="M7 5V3a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-2"/></svg>`,
  play: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`,
  bank: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></svg>`,
  check: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`,
  x: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`,
  back: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>`,
  next: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>`,
  sun: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>`,
  moon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`,
  volOn: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>`,
  volOff: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>`,
  exam: `<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="9" y1="15" x2="15" y2="15"/><line x1="9" y1="11" x2="15" y2="11"/></svg>`,
  shield: `<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>`,
  link: `<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>`,
  eye: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>`,
  eyeOff: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>`,
  refresh: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg>`,
  flip: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M17 2l4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="M7 22l-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/></svg>`
};

// ---------- Persistent State ----------
function defaultSave() {
  return {
    mastered: {},
    wrongIds: [],
    sound: true,
    theme: "",
    bestExam: 0,
    bestBlitz: 0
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

// ---------- App State ----------
let tab = "learn"; // learn | cards | play | bank
let screen = "tab"; // tab | lec-summary | session | result | match
let activeLecId = 1;
let timerId = null;

let sess = null;
let fc = { filter: "todo", queue: [], done: 0, total: 0, flipped: false };
let match = { filter: "all", pool: [], round: 0, left: [], right: [], selL: null, selR: null, matched: {}, badPair: null, mistakes: 0, totalDone: 0 };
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

// ---------- Lecture & Session Logic ----------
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
    answers: {},
    firstTryRight: 0,
    initialTotal: ordered.length,
    wrongQs: [],
    streak: 0,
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
    sess.streak += 1;
    if (!item.isRetry) sess.firstTryRight += 1;
    sfxOk();
  } else {
    sess.streak = 0;
    if (!sess.wrongQs.some(w => w.id === item.q.id)) sess.wrongQs.push(item.q);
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
    const pct = Math.round((sess.firstTryRight / sess.initialTotal) * 100);
    if (pct > (save.bestExam || 0)) { save.bestExam = pct; persist(); }
  } else if (sess.blitzSec > 0) {
    if (sess.firstTryRight > (save.bestBlitz || 0)) { save.bestBlitz = sess.firstTryRight; persist(); }
  }

  const ratio = sess.firstTryRight / sess.initialTotal;
  if (sess.autoRetry && !sess.isExam) {
    sfxWin();
    setTimeout(fireConfetti, 120);
  } else if (ratio >= 0.8) {
    sfxWin();
    setTimeout(fireConfetti, 120);
  }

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

function flipCard() {
  fc.flipped = !fc.flipped;
  sfxTap();
  render();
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
  if (fc.queue.length === 0) {
    sfxWin();
    setTimeout(fireConfetti, 120);
  }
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
            fireConfetti();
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
    if (e.key === " " || e.key === "Enter") { e.preventDefault(); flipCard(); }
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
        <div class="brand-emblem">${I.check}</div>
        <div>
          <div class="brand-name">المعلوماتية التمريضية</div>
          <div class="brand-sub">بنك الـ 100 سؤال الكامل</div>
        </div>
      </div>
      <div class="header-tools">
        <button class="icon-btn" onclick="toggleSound()" title="الصوت" aria-label="الصوت">${save.sound ? I.volOn : I.volOff}</button>
        <button class="icon-btn" onclick="toggleTheme()" title="الوضع الليلي" aria-label="الوضع الليلي">${isDark() ? I.sun : I.moon}</button>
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
    <nav class="desktop-tabs" aria-label="التنقل الرئيسي">
      ${items.map(t => `<button class="dtab ${tab === t.id ? "active" : ""}" onclick="switchTab('${t.id}')">${t.icon}<span>${t.label}</span></button>`).join("")}
    </nav>
    <div class="mobile-nav-wrap">
      <nav class="mobile-nav" aria-label="التنقل السفلي">
        ${items.map(t => `<button class="mtab ${tab === t.id ? "active" : ""}" onclick="switchTab('${t.id}')">${t.icon}<span>${t.label}</span></button>`).join("")}
      </nav>
    </div>
  `;
}

function renderLearnTab() {
  const mastered = Object.keys(save.mastered).length;
  const remaining = 100 - mastered;
  const wrongCount = save.wrongIds.length;
  const nextLec = LECTURES.find(l => getLecQs(l.id).some(q => !save.mastered[q.id])) || LECTURES[0];
  const lecsDone = LECTURES.filter(l => getLecQs(l.id).every(q => save.mastered[q.id])).length;

  const ctaText = mastered === 100
    ? "حفظت الـ 100 سؤال — ادخل الشامل الآن"
    : mastered === 0
      ? `ابدأ الحفظ — المحاضرة 1`
      : `كمّل الحفظ — المحاضرة ${nextLec.id}`;
  const ctaClick = mastered === 100
    ? `startSession({title:'الامتحان الشامل (100 سؤال)', questions:QUESTIONS, autoRetry:false, shuffleQs:true, shuffleOpts:true, isExam:true})`
    : `openLecture(${nextLec.id})`;

  const r = 42;
  const circ = 2 * Math.PI * r;

  return `
    <section class="hero-card">
      <div class="hero-flex">
        <div class="hero-copy">
          <div class="hero-kicker">100 سؤال بالنص • 8 محاضرات</div>
          <h1 class="hero-title">${mastered === 100 ? "أتممت حفظ البنك بالكامل" : "تقدمك في حفظ البنك"}</h1>
          <div class="hero-meta-row">
            <span class="hero-chip">محفوظ <strong class="num">${mastered}</strong></span>
            <span class="hero-chip">باقي <strong class="num">${remaining}</strong></span>
            <span class="hero-chip">المحاضرات <strong class="num">${lecsDone}/8</strong></span>
          </div>
        </div>

        <div class="hero-ring">
          <svg viewBox="0 0 100 100">
            <defs>
              <linearGradient id="ringGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#38bdf8" />
                <stop offset="100%" stop-color="#34d399" />
              </linearGradient>
            </defs>
            <circle cx="50" cy="50" r="${r}" fill="none" stroke="rgba(255,255,255,0.12)" stroke-width="8" />
            <circle cx="50" cy="50" r="${r}" fill="none" stroke="url(#ringGrad)" stroke-width="8" stroke-linecap="round"
              stroke-dasharray="${circ}" stroke-dashoffset="${circ * (1 - mastered / 100)}"
              style="transition: stroke-dashoffset 0.55s cubic-bezier(0.22,1,0.36,1);" />
          </svg>
          <div class="hero-ring-in">
            <span class="hero-ring-pct num">${mastered}%</span>
            <span class="hero-ring-sub num">${mastered}/100</span>
          </div>
        </div>
      </div>

      <button class="btn btn-hero btn-full" onclick="${ctaClick}">
        <span>${ctaText}</span>
        ${I.next}
      </button>

      ${wrongCount > 0 ? `
        <button class="mistake-cta" onclick="startSession({title:'تثبيت أخطائي (${wrongCount} سؤال)', questions:QUESTIONS.filter(q=>save.wrongIds.includes(q.id)), autoRetry:true, shuffleQs:true, shuffleOpts:true})">
          <span>راجع أخطاءك (${wrongCount} سؤال محتاج تثبيت)</span>
          ${I.next}
        </button>
      ` : ""}
    </section>

    <div class="section-head">
      <h2>المحاضرات الثمانية</h2>
      <span>ضغطة واحدة تبدأ المحاضرة</span>
    </div>

    <div class="lec-list">
      ${LECTURES.map((lec, idx) => {
        const qs = getLecQs(lec.id);
        const done = qs.filter(q => save.mastered[q.id]).length;
        const pct = Math.round((done / qs.length) * 100);
        const isDone = done === qs.length;
        const col = LEC_COLORS[idx % LEC_COLORS.length];
        return `
          <button class="lec-row" onclick="openLecture(${lec.id})">
            <div class="lec-medallion ${isDone ? "done" : ""}" style="background:color-mix(in srgb, ${col} 13%, transparent); color:${col}; border-color:color-mix(in srgb, ${col} 22%, transparent);">
              ${isDone ? I.check : lec.id}
            </div>
            <div class="lec-info">
              <div class="lec-ar">${esc(lec.ar)}</div>
              <div class="lec-en">${esc(lec.en)}</div>
              <div class="lec-track">
                <div class="lec-fill" style="width:${pct}%; background:${isDone ? "var(--emerald)" : col};"></div>
              </div>
            </div>
            <div class="lec-right">
              <span class="lec-count num ${isDone ? "done" : ""}">${done}/${qs.length}</span>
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
  const col = LEC_COLORS[(lec.id - 1) % LEC_COLORS.length];
  return `
    <div class="session-top">
      <button class="icon-btn" onclick="screen='tab'; render();" title="رجوع">${I.back}</button>
      <div style="flex:1; min-width:0;">
        <div style="font-size:0.76rem; color:${col}; font-weight:700;">المحاضرة ${lec.id} من 8</div>
        <h1 style="font-size:1.15rem; font-weight:700; line-height:1.3;">${esc(lec.ar)}</h1>
      </div>
    </div>

    <div class="card summary-hero">
      <button class="btn btn-primary btn-full" onclick="startSession({title:'المحاضرة ${lec.id}: ${esc(lec.ar)}', questions:getLecQs(${lec.id}), lecId:${lec.id}, autoRetry:true, shuffleQs:false, shuffleOpts:true})">
        <span>ابدأ حل أسئلة المحاضرة (${qs.length} سؤال)</span>
        ${I.next}
      </button>

      <div style="font-size:0.82rem; font-weight:700; color:var(--muted); margin-top:20px;">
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
          <span style="white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${esc(sess.title)}</span>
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
        ${!sess.isExam && sess.streak >= 3 ? `<span class="pill pill-amber num">🔥 ${sess.streak}</span>` : ""}
        ${sess.isExam ? `<span class="pill num">${answered}/${total}</span>` : ""}
      </div>

      <h2 class="q-text">${highlightKw(q.q, q.trigger, !sess.isExam && !!ans)}</h2>

      ${q.type === "mcq" ? `
        <div class="opts">
          ${it.opts.map(o => {
            let cls = "";
            let mark = "";
            if (sess.isExam) {
              if (ans && ans.chosen === o.key) cls = "selected";
            } else if (ans) {
              if (o.key === it.correctKey) { cls = "correct"; mark = `<span style="color:var(--emerald)">${I.check}</span>`; }
              else if (o.key === ans.chosen) { cls = "wrong"; mark = `<span style="color:var(--rose)">${I.x}</span>`; }
              else cls = "dim";
            }
            return `
              <button class="opt ${cls}" ${!sess.isExam && ans ? "disabled" : ""} onclick="chooseAnswer('${o.key}')">
                <span class="opt-left">
                  <span class="opt-letter">${o.key}</span>
                  <span>${esc(o.text)}</span>
                </span>
                ${mark}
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
          <div class="answer-note-head" style="color:${ans.correct ? "var(--emerald)" : "var(--rose)"};">
            ${ans.correct ? I.check : I.x}
            <span>${ans.timedOut ? "الوقت خلص!" : ans.correct ? "إجابة صح — اتثبّتت!" : "غلط — هيرجعلك في آخر الجولة عشان تثبّته"}</span>
          </div>
          ${q.wrongPart ? `
            <div class="answer-fix">
              <span class="del">✘ ${esc(q.wrongPart)}</span>
              <span>→</span>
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
            <span>${isLast ? "عرض النتيجة" : "السؤال التالي"}</span>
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
  const r = 46;
  const circ = 2 * Math.PI * r;
  const stroke = pct >= 80 ? "var(--emerald)" : pct >= 55 ? "var(--primary)" : "var(--rose)";

  return `
    <div class="card result-card">
      <div class="result-ring">
        <svg viewBox="0 0 110 110">
          <circle cx="55" cy="55" r="${r}" fill="none" stroke="var(--soft)" stroke-width="9" />
          <circle cx="55" cy="55" r="${r}" fill="none" stroke="${stroke}" stroke-width="9" stroke-linecap="round"
            stroke-dasharray="${circ}" stroke-dashoffset="${circ * (1 - pct / 100)}" />
        </svg>
        <div class="result-ring-in">
          <span class="result-pct num" style="color:${stroke};">${pct}%</span>
          <span class="num" style="font-size:0.76rem; color:var(--muted); margin-top:2px;">${sess.firstTryRight}/${sess.initialTotal}</span>
        </div>
      </div>

      <h1 style="font-size:1.3rem; font-weight:700; margin-bottom:5px;">
        ${sess.autoRetry && !sess.isExam ? "قفّلت الجولة بالكامل" : pct >= 85 ? "أداء ممتاز جداً" : "شغل حلو — ثبّت الغلطات وكمّل"}
      </h1>
      <p style="font-size:0.86rem; color:var(--muted); margin-bottom:22px;">
        ${esc(sess.title)} • الوقت: <strong class="num">${formatTime(sec)}</strong>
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
      <div class="section-head">
        <h2>مراجعة الأخطاء</h2>
        <span>${sess.wrongQs.length} سؤال</span>
      </div>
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
          <div style="font-size:0.84rem; color:var(--muted); margin-top:8px;">${esc(q.ar)}</div>
        </div>
      `).join("")}
    ` : ""}
  `;
}

function renderCardsTab() {
  const q = fc.queue.length > 0 ? QUESTIONS.find(x => x.id === fc.queue[0]) : null;
  const pct = fc.total > 0 ? Math.min(100, Math.round((fc.done / fc.total) * 100)) : 100;
  const isFalse = q && q.type === "tf" && q.ans === "False";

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

    <div class="session-bar" style="margin-bottom:16px;">
      <div class="session-bar-fill" style="width:${pct}%;"></div>
    </div>

    ${!q ? `
      <div class="card result-card">
        <h2 style="font-size:1.22rem; font-weight:700; color:var(--emerald); margin-bottom:10px;">أتممت كل البطاقات دي!</h2>
        <button class="btn btn-primary" onclick="initCards('all'); render();">راجع الـ 100 بطاقة من الأول</button>
      </div>
    ` : `
      <div class="fc-scene">
        <div class="fc-flipper ${fc.flipped ? "flipped" : ""}" onclick="flipCard()">
          <!-- Front Face -->
          <div class="fc-face fc-front">
            <div class="q-head">
              <span class="pill pill-blue num">Q${q.id}</span>
              <span class="pill">${q.type === "mcq" ? "اختياري" : "صح وغلط"} • م${q.lecture}</span>
            </div>
            <div class="q-text" style="margin:12px 0;">${esc(q.q)}</div>
            <div class="fc-tap-hint">${I.flip}<span>اضغط على الكارت لقلبه وإظهار الإجابة</span></div>
          </div>

          <!-- Back Face -->
          <div class="fc-face fc-back">
            <div>
              <div class="q-head" style="margin-bottom:12px;">
                <span class="pill pill-green">الإجابة الصح</span>
                <span class="pill num">Q${q.id}</span>
              </div>
              <div class="fc-ans-box ${isFalse ? "is-false" : ""}">
                ${q.type === "mcq" ? `✔ ${esc(q.options[q.ans])}` : (q.ans === "True" ? "✔ TRUE (صح)" : "✘ FALSE (غلط)")}
              </div>
              ${q.wrongPart ? `
                <div class="answer-fix" style="margin-bottom:10px;">
                  <span class="del">✘ ${esc(q.wrongPart)}</span>
                  <span>→</span>
                  <span class="ins">✔ ${esc(q.rightPart)}</span>
                </div>
              ` : ""}
              <div class="answer-ar">${esc(q.ar)}</div>
            </div>
            <div style="font-size:0.76rem; color:var(--muted); text-align:center; margin-top:12px;">قيّم حفظك من الزرارين تحت</div>
          </div>
        </div>
      </div>

      ${fc.flipped ? `
        <div class="fc-actions">
          <button class="btn btn-danger" onclick="rateCard(false)">${I.refresh}<span>لسه — كرره</span></button>
          <button class="btn btn-success" onclick="rateCard(true)">${I.check}<span>حفظته</span></button>
        </div>
      ` : ""}
    `}
  `;
}

function renderPlayTab() {
  const wrongCount = save.wrongIds.length;
  return `
    ${wrongCount > 0 ? `
      <button class="card ch-card" style="width:100%; margin-bottom:13px; border-color:color-mix(in srgb, var(--rose) 38%, transparent);"
        onclick="startSession({title:'تثبيت أخطائي (${wrongCount} سؤال)', questions:QUESTIONS.filter(q=>save.wrongIds.includes(q.id)), autoRetry:true, shuffleQs:true, shuffleOpts:true})">
        <div class="ch-top">
          <div class="ch-icon" style="background:var(--rose-soft); color:var(--rose);">${I.refresh}</div>
          <span class="pill pill-red">${wrongCount} سؤال</span>
        </div>
        <h3>تثبيت أخطائي</h3>
        <p>حل الأسئلة اللي غلطت فيها بس وهتتعادلك تلقائياً لحد ما تصفرهم كلهم.</p>
      </button>
    ` : ""}

    <div class="challenge-grid">
      <button class="card ch-card" onclick="startSession({title:'الامتحان الشامل (100 سؤال)', questions:QUESTIONS, autoRetry:false, shuffleQs:true, shuffleOpts:true, isExam:true})">
        <div class="ch-top">
          <div class="ch-icon" style="background:var(--primary-soft); color:var(--primary);">${I.exam}</div>
          <span class="pill pill-blue num">${save.bestExam > 0 ? `أعلى: ${save.bestExam}%` : "100 سؤال"}</span>
        </div>
        <h3>امتحان شامل</h3>
        <p>كل البنك بترتيب عشوائي ولخبطة اختيارات — التصحيح بعد التسليم.</p>
      </button>

      <button class="card ch-card" onclick="startSession({title:'فخاخ الصح والغلط (50 سؤال)', questions:QUESTIONS.filter(q=>q.type==='tf'), autoRetry:true, shuffleQs:true, shuffleOpts:false})">
        <div class="ch-top">
          <div class="ch-icon" style="background:var(--amber-soft); color:var(--amber);">${I.shield}</div>
          <span class="pill pill-amber">50 سؤال</span>
        </div>
        <h3>فخاخ الصح والغلط</h3>
        <p>كل الـ 50 سؤال صح وغلط مع كشف الكلمة المتغيّرة وتصحيحها فوراً.</p>
      </button>

      <button class="card ch-card" onclick="startMatch('all')">
        <div class="ch-top">
          <div class="ch-icon" style="background:var(--emerald-soft); color:var(--emerald);">${I.link}</div>
          <span class="pill pill-green">جولات من 5</span>
        </div>
        <h3>توصيل الكلمة بالإجابة</h3>
        <p>أسرع تمرين لتثبيت الربط الفوري بين الكلمة المفتاحية وإجابتها.</p>
      </button>

      <button class="card ch-card" onclick="startSession({title:'سباق السرعة (20 سؤال)', questions:shuffle(QUESTIONS).slice(0,20), autoRetry:false, shuffleQs:false, shuffleOpts:true, blitzSec:15})">
        <div class="ch-top">
          <div class="ch-icon" style="background:var(--rose-soft); color:var(--rose);">${I.play}</div>
          <span class="pill pill-red num">${save.bestBlitz > 0 ? `أعلى: ${save.bestBlitz}/20` : "15 ثانية"}</span>
        </div>
        <h3>سباق السرعة</h3>
        <p>20 سؤال سريع بوقت 15 ثانية للسؤال لتقوية سرعة الاستدعاء.</p>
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
      <div style="flex:1; min-width:0;">
        <div style="font-weight:700; font-size:0.96rem;">توصيل الكلمة بالإجابة</div>
        <div style="font-size:0.76rem; color:var(--muted);">جولة <span class="num">${Math.min(match.round + 1, totalRounds)}/${totalRounds}</span> • أخطاء: <span class="num">${match.mistakes}</span></div>
      </div>
      <select class="select-clean" style="min-height:38px; font-size:0.8rem;" onchange="startMatch(this.value)">
        <option value="all" ${match.filter === "all" ? "selected" : ""}>الكل (100)</option>
        ${LECTURES.map(l => `<option value="lec-${l.id}" ${match.filter === `lec-${l.id}` ? "selected" : ""}>م${l.id}</option>`).join("")}
      </select>
    </div>

    ${done ? `
      <div class="card result-card">
        <h2 style="font-size:1.25rem; font-weight:700; color:var(--emerald); margin-bottom:8px;">ممتاز! وصّلت الكل بنجاح</h2>
        <p style="font-size:0.86rem; color:var(--muted); margin-bottom:20px;">إجمالي الأخطاء: <strong class="num">${match.mistakes}</strong></p>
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

    <div class="no-print" style="text-align:center; margin-top:28px;">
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
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:9px;">
          <div style="display:flex; gap:6px;">
            <span class="pill pill-blue num">Q${q.id}</span>
            <span class="pill">م${q.lecture} • ${q.type === "mcq" ? "اختياري" : "صح وغلط"}</span>
          </div>
          ${save.mastered[q.id] ? `<span class="pill pill-green">محفوظ ✓</span>` : ""}
        </div>
        <div class="ltr" style="font-weight:700; font-size:0.94rem; line-height:1.54;">${highlightKw(q.q, q.trigger, show)}</div>
        ${show ? `
          <div class="bank-ans-line ${isFalse ? "is-false" : ""}">
            ${q.type === "mcq" ? `✔ ${esc(q.options[q.ans])}` : (q.ans === "True" ? "✔ TRUE" : `✘ FALSE — ${esc(q.rightPart)}`)}
          </div>
          <div style="font-size:0.83rem; color:var(--muted); margin-top:8px; line-height:1.55;">${esc(q.ar)}</div>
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
        <div class="cram-head">
          <span>${lec.id}. ${esc(lec.ar)}</span>
          <span class="pill num">${qs.length}</span>
        </div>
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
