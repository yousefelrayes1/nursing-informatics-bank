/* ==========================================================================
   Nursing Informatics 100-Question Bank — 6-Mode Memorization Engine
   ========================================================================== */

const STORAGE_KEY = "ni_mastery_bank_v1";

// ---------- Utility Helpers ----------
function esc(str) {
  return String(str ?? "")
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

function highlightTrigger(text, trigger, enabled) {
  if (!enabled || !trigger) return esc(text);
  const idx = text.toLowerCase().indexOf(trigger.toLowerCase());
  if (idx === -1) return esc(text);
  const before = text.slice(0, idx);
  const match = text.slice(idx, idx + trigger.length);
  const after = text.slice(idx + trigger.length);
  return `${esc(before)}<mark class="kw">${esc(match)}</mark>${esc(after)}`;
}

function getLecture(id) {
  return LECTURES.find(l => l.id === id);
}

function getQuestionsByLecture(lid) {
  return QUESTIONS.filter(q => q.lecture === lid);
}

function getCorrectText(q) {
  if (q.type === "mcq") return `${q.ans}. ${q.options[q.ans]}`;
  return q.ans === "True" ? "True (صح)" : "False (خطأ)";
}

// ---------- Subtle Web Audio SFX ----------
let audioCtx = null;
function playTone(freq, dur = 0.08, type = "sine", vol = 0.06, delay = 0) {
  if (!save.sound) return;
  try {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return;
    if (!audioCtx) audioCtx = new Ctx();
    if (audioCtx.state === "suspended") audioCtx.resume();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    const t = audioCtx.currentTime + delay;
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t);
    gain.gain.setValueAtTime(vol, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + dur);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(t);
    osc.stop(t + dur);
  } catch {}
}
function sfxOk() { playTone(587, 0.08, "triangle", 0.06, 0); playTone(880, 0.12, "triangle", 0.06, 0.07); }
function sfxBad() { playTone(230, 0.14, "sawtooth", 0.045, 0); playTone(185, 0.15, "sawtooth", 0.04, 0.09); }
function sfxClick() { playTone(520, 0.035, "sine", 0.03, 0); }
function sfxWin() { playTone(523, 0.09, "triangle", 0.06, 0); playTone(659, 0.09, "triangle", 0.06, 0.09); playTone(784, 0.16, "triangle", 0.07, 0.18); }

// ---------- Icons (Clean Minimal Stroke SVGs) ----------
const ICONS = {
  book: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>`,
  layers: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>`,
  cards: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="14" height="16" rx="2"/><path d="M7 5V3a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-2"/></svg>`,
  link: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>`,
  shield: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>`,
  zap: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`,
  exam: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="9" y1="15" x2="15" y2="15"/><line x1="9" y1="11" x2="15" y2="11"/></svg>`,
  list: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></svg>`,
  search: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>`,
  star: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
  starFill: `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
  check: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`,
  x: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`,
  arrowRight: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>`,
  arrowLeft: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>`,
  sun: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>`,
  moon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`,
  volOn: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>`,
  volOff: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>`,
  grid: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>`,
  eye: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>`,
  eyeOff: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>`,
  sliders: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/></svg>`,
  flag: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/></svg>`,
  info: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>`,
  refresh: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg>`,
  printer: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>`,
  highlight: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 11-6 6v3h9l3-3"/><path d="m22 12-4.6 4.6a2 2 0 0 1-2.8 0l-5.2-5.2a2 2 0 0 1 0-2.8L14 4"/></svg>`
};

// ---------- Persistent Storage ----------
function defaultSave() {
  return {
    mastered: {},
    wrongIds: [],
    starred: [],
    sound: true,
    showKeywords: true,
    theme: "",
    stats: {
      answered: 0,
      correct: 0,
      bestBlitz: 0,
      bestExamPct: 0,
      matchRounds: 0
    }
  };
}

let save = defaultSave();
try {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (raw) {
    const parsed = JSON.parse(raw);
    save = {
      ...defaultSave(),
      ...parsed,
      stats: { ...defaultSave().stats, ...(parsed.stats || {}) }
    };
  }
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

function isDarkNow() {
  if (save.theme === "dark") return true;
  if (save.theme === "light") return false;
  return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
}

function toggleTheme() {
  save.theme = isDarkNow() ? "light" : "dark";
  applyTheme();
  persist();
  sfxClick();
  render();
}

function toggleSound() {
  save.sound = !save.sound;
  persist();
  if (save.sound) sfxClick();
  render();
}

function toggleKeywords() {
  save.showKeywords = !save.showKeywords;
  persist();
  sfxClick();
  render();
}

function toggleStar(qid) {
  const idx = save.starred.indexOf(qid);
  if (idx >= 0) save.starred.splice(idx, 1);
  else save.starred.push(qid);
  persist();
  sfxClick();
  render();
}

function markResult(qid, isCorrect) {
  save.stats.answered += 1;
  if (isCorrect) {
    save.stats.correct += 1;
    save.mastered[qid] = true;
    save.wrongIds = save.wrongIds.filter(id => id !== qid);
  } else {
    delete save.mastered[qid];
    if (!save.wrongIds.includes(qid)) save.wrongIds.push(qid);
  }
  persist();
}

// ---------- App State ----------
let view = "home"; // home | lecture-prep | quiz | summary | flashcards | match | exam-setup | bank | cram
let activeLectureId = 1;
let settingsOpen = false;
let mapOpen = false;

// Quiz / Drill / Blitz / Exam session
let session = null;
let timerHandle = null;

// Flashcards state
let fc = {
  filter: "all", // all | unmastered | wrong | starred | lec-1..lec-8
  queue: [],
  doneCount: 0,
  totalInitial: 0,
  revealed: false,
  hintShown: false
};

// Match game state
let matchState = {
  filter: "all", // all | lec-1..lec-8
  pool: [],
  roundIdx: 0,
  leftItems: [],
  rightItems: [],
  selectedLeft: null,
  selectedRight: null,
  matchedIds: {},
  wrongPair: null,
  mistakes: 0,
  totalMatched: 0,
  startedAt: 0
};

// Exam setup state
let examConfig = {
  scope: "all100", // all100 | mcq50 | tf50 | quick30
  shuffleQs: true,
  shuffleOpts: true,
  timed: true
};

// Bank & Cram state
let bankState = {
  search: "",
  typeFilter: "all", // all | mcq | tf | wrong | starred | todo | verified
  lectureFilter: "all",
  hideAnswers: false,
  revealed: {}
};

let cramState = {
  lectureFilter: "all",
  hideAnswers: false,
  revealed: {}
};

function clearTimers() {
  if (timerHandle) {
    clearInterval(timerHandle);
    timerHandle = null;
  }
}

function goHome() {
  clearTimers();
  mapOpen = false;
  view = "home";
  render();
  window.scrollTo(0, 0);
}

// ---------- Prepare Quiz Entries (with optional option shuffling) ----------
function prepareQuizItem(q, shuffleOptions) {
  if (q.type === "tf") {
    return { q, correctKey: q.ans, displayOptions: null };
  }
  const origEntries = ["A", "B", "C", "D"].map(k => ({ origKey: k, text: q.options[k] }));
  const arranged = shuffleOptions ? shuffle(origEntries) : origEntries;
  const letters = ["A", "B", "C", "D"];
  let correctKey = "A";
  const displayOptions = arranged.map((item, idx) => {
    const newKey = letters[idx];
    if (item.origKey === q.ans) correctKey = newKey;
    return { key: newKey, text: item.text };
  });
  return { q, correctKey, displayOptions };
}

// ---------- Launch Modes ----------
function openLecturePrep(lid) {
  clearTimers();
  activeLectureId = lid;
  view = "lecture-prep";
  render();
  window.scrollTo(0, 0);
}

function startQuiz({ mode, title, questions, lectureId = null, shuffleQs = false, shuffleOpts = false, isBlitz = false, isExam = false, examMinutes = 60 }) {
  clearTimers();
  if (!questions || questions.length === 0) return;
  const qList = shuffleQs ? shuffle(questions) : questions.slice();
  const list = qList.map(q => prepareQuizItem(q, shuffleOpts));

  session = {
    mode,
    title,
    lectureId,
    list,
    idx: 0,
    answers: {}, // idx -> { chosen, correct, timedOut }
    flagged: {}, // idx -> true (exam mode)
    streak: 0,
    maxStreak: 0,
    isBlitz,
    isExam,
    shuffleOpts,
    blitzLeft: 15,
    examLeft: isExam && examMinutes > 0 ? examMinutes * 60 : 0,
    examTimed: isExam && examMinutes > 0,
    startedAt: Date.now(),
    finishedAt: null
  };

  mapOpen = false;
  view = "quiz";
  render();
  window.scrollTo(0, 0);

  if (isBlitz) startBlitzClock();
  if (session.examTimed) startExamClock();
}

function startBlitzClock() {
  clearTimers();
  if (!session || !session.isBlitz) return;
  session.blitzLeft = 15;
  timerHandle = setInterval(() => {
    if (!session || view !== "quiz" || session.answers[session.idx]) return;
    session.blitzLeft = Math.max(0, +(session.blitzLeft - 0.1).toFixed(1));
    const txt = document.getElementById("blitz-txt");
    const bar = document.getElementById("blitz-bar");
    if (txt) txt.textContent = `${Math.ceil(session.blitzLeft)}ث`;
    if (bar) {
      bar.style.width = `${(session.blitzLeft / 15) * 100}%`;
      bar.style.background = session.blitzLeft <= 5 ? "var(--error)" : session.blitzLeft <= 9 ? "var(--warning)" : "var(--primary)";
    }
    if (session.blitzLeft <= 0) {
      submitAnswer("__TIMEOUT__", true);
    }
  }, 100);
}

function startExamClock() {
  clearTimers();
  timerHandle = setInterval(() => {
    if (!session || view !== "quiz" || !session.examTimed) return;
    session.examLeft = Math.max(0, session.examLeft - 1);
    const el = document.getElementById("exam-clock");
    if (el) {
      el.textContent = formatTime(session.examLeft);
      if (session.examLeft <= 300) el.style.color = "var(--error)";
    }
    if (session.examLeft <= 0) {
      finishSession();
    }
  }, 1000);
}

function submitAnswer(chosen, timedOut = false) {
  if (!session) return;
  const item = session.list[session.idx];
  const isCorrect = !timedOut && chosen === item.correctKey;

  if (session.isExam) {
    // Exam mode: allow choosing & changing answers freely until Submit!
    session.answers[session.idx] = { chosen, correct: isCorrect, timedOut: false };
    sfxClick();
    render();
    return;
  }

  if (session.answers[session.idx]) return;
  session.answers[session.idx] = { chosen, correct: isCorrect, timedOut };
  markResult(item.q.id, isCorrect);

  if (isCorrect) {
    session.streak += 1;
    if (session.streak > session.maxStreak) session.maxStreak = session.streak;
    sfxOk();
  } else {
    session.streak = 0;
    sfxBad();
  }
  render();
}

function nextQuestion() {
  if (!session) return;
  if (session.idx < session.list.length - 1) {
    session.idx += 1;
    render();
    if (session.isBlitz && !session.answers[session.idx]) startBlitzClock();
    window.scrollTo({ top: 0, behavior: "smooth" });
  } else {
    finishSession();
  }
}

function prevQuestion() {
  if (!session || session.idx === 0) return;
  session.idx -= 1;
  render();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function jumpTo(i) {
  if (!session) return;
  session.idx = i;
  mapOpen = false;
  render();
  if (session.isBlitz && !session.answers[session.idx]) startBlitzClock();
}

function toggleExamFlag() {
  if (!session) return;
  session.flagged[session.idx] = !session.flagged[session.idx];
  sfxClick();
  render();
}

function finishSession() {
  clearTimers();
  if (!session) return;
  session.finishedAt = Date.now();

  // In Exam mode, record all answers into global mastery state now!
  if (session.isExam) {
    let correctCount = 0;
    session.list.forEach((entry, i) => {
      const a = session.answers[i];
      const ok = !!(a && a.correct);
      if (ok) correctCount++;
      markResult(entry.q.id, ok);
    });
    const pct = Math.round((correctCount / session.list.length) * 100);
    if (pct > save.stats.bestExamPct) {
      save.stats.bestExamPct = pct;
      persist();
    }
  } else if (session.isBlitz) {
    const okCount = Object.values(session.answers).filter(a => a.correct).length;
    if (okCount > save.stats.bestBlitz) {
      save.stats.bestBlitz = okCount;
      persist();
    }
  }

  const total = session.list.length;
  const okCount = Object.values(session.answers).filter(a => a.correct).length;
  if (total > 0 && okCount / total >= 0.8) sfxWin();

  mapOpen = false;
  view = "summary";
  render();
  window.scrollTo(0, 0);
}

function retrySessionMistakes() {
  if (!session) return;
  const missedQs = session.list
    .filter((_, i) => !session.answers[i] || !session.answers[i].correct)
    .map(entry => entry.q);
  if (missedQs.length === 0) return;
  startQuiz({
    mode: "mistakes",
    title: `تثبيت الأخطاء (${missedQs.length} سؤال)`,
    questions: missedQs,
    lectureId: session.lectureId,
    shuffleQs: true,
    shuffleOpts: true
  });
}

// ---------- Mode Launchers ----------
function startLectureDrill(lid, shuffleOpts = false) {
  const lec = getLecture(lid);
  const qs = getQuestionsByLecture(lid);
  startQuiz({
    mode: "lecture",
    title: `المحاضرة ${lid}: ${lec.ar}`,
    questions: qs,
    lectureId: lid,
    shuffleQs: false,
    shuffleOpts
  });
}

function startTrapHunter() {
  const tfs = QUESTIONS.filter(q => q.type === "tf");
  startQuiz({
    mode: "trap",
    title: "صائد فخاخ الصح والغلط (50 سؤال)",
    questions: tfs,
    shuffleQs: true,
    shuffleOpts: false
  });
}

function startBlitz() {
  // Prioritize unmastered and mistakes first, then pad to 20 from the rest
  const priority = QUESTIONS.filter(q => save.wrongIds.includes(q.id) || !save.mastered[q.id]);
  const rest = QUESTIONS.filter(q => !priority.includes(q));
  const pool = [...shuffle(priority), ...shuffle(rest)].slice(0, 20);
  startQuiz({
    mode: "blitz",
    title: "سباق السرعة (20 سؤال × 15 ثانية)",
    questions: pool,
    shuffleQs: false,
    shuffleOpts: true,
    isBlitz: true
  });
}

function startMistakesDrill() {
  const qs = QUESTIONS.filter(q => save.wrongIds.includes(q.id));
  if (qs.length === 0) return;
  startQuiz({
    mode: "mistakes",
    title: `تثبيت الأخطاء (${qs.length} سؤال)`,
    questions: qs,
    shuffleQs: true,
    shuffleOpts: true
  });
}

function openExamSetup() {
  clearTimers();
  view = "exam-setup";
  render();
  window.scrollTo(0, 0);
}

function launchExam() {
  let qs = QUESTIONS.slice();
  let title = "الامتحان الشامل (100 سؤال)";
  let mins = 60;
  if (examConfig.scope === "mcq50") {
    qs = QUESTIONS.filter(q => q.type === "mcq");
    title = "امتحان الاختيار من متعدد (50 سؤال)";
    mins = 35;
  } else if (examConfig.scope === "tf50") {
    qs = QUESTIONS.filter(q => q.type === "tf");
    title = "امتحان الصح والغلط (50 سؤال)";
    mins = 25;
  } else if (examConfig.scope === "quick30") {
    qs = shuffle(QUESTIONS).slice(0, 30);
    title = "امتحان تجريبي سريع (30 سؤال)";
    mins = 20;
  }
  startQuiz({
    mode: "exam",
    title,
    questions: qs,
    shuffleQs: examConfig.shuffleQs,
    shuffleOpts: examConfig.shuffleOpts,
    isExam: true,
    examMinutes: examConfig.timed ? mins : 0
  });
}

// ---------- Flashcards (Leitner Spaced Repetition) ----------
function getDeckByFilter(filter) {
  if (filter === "all") return QUESTIONS.slice();
  if (filter === "unmastered") return QUESTIONS.filter(q => !save.mastered[q.id]);
  if (filter === "wrong") return QUESTIONS.filter(q => save.wrongIds.includes(q.id));
  if (filter === "starred") return QUESTIONS.filter(q => save.starred.includes(q.id));
  if (filter.startsWith("lec-")) {
    const lid = Number(filter.slice(4));
    return getQuestionsByLecture(lid);
  }
  return QUESTIONS.slice();
}

function openFlashcards(filter = "all") {
  clearTimers();
  fc.filter = filter;
  const deck = getDeckByFilter(filter);
  fc.queue = deck.map(q => q.id);
  fc.doneCount = 0;
  fc.totalInitial = deck.length;
  fc.revealed = false;
  fc.hintShown = false;
  view = "flashcards";
  render();
  window.scrollTo(0, 0);
}

function rateFlashcard(rating) {
  if (fc.queue.length === 0) return;
  const qid = fc.queue.shift();
  if (rating === "easy") {
    save.mastered[qid] = true;
    save.wrongIds = save.wrongIds.filter(id => id !== qid);
    fc.doneCount += 1;
    sfxOk();
  } else if (rating === "mid") {
    delete save.mastered[qid];
    const pos = Math.min(7, fc.queue.length);
    fc.queue.splice(pos, 0, qid);
    sfxClick();
  } else {
    delete save.mastered[qid];
    if (!save.wrongIds.includes(qid)) save.wrongIds.push(qid);
    const pos = Math.min(3, fc.queue.length);
    fc.queue.splice(pos, 0, qid);
    sfxBad();
  }
  persist();
  fc.revealed = false;
  fc.hintShown = false;
  if (fc.queue.length === 0) sfxWin();
  render();
}

// ---------- Keyword-to-Answer Match Game ----------
function openMatchGame(filter = "all") {
  clearTimers();
  matchState.filter = filter;
  let qs = filter.startsWith("lec-")
    ? getQuestionsByLecture(Number(filter.slice(4)))
    : QUESTIONS.slice();
  matchState.pool = shuffle(qs);
  matchState.roundIdx = 0;
  matchState.mistakes = 0;
  matchState.totalMatched = 0;
  matchState.startedAt = Date.now();
  setupMatchRound();
  view = "match";
  render();
  window.scrollTo(0, 0);
}

function setupMatchRound() {
  const start = matchState.roundIdx * 5;
  const slice = matchState.pool.slice(start, start + 5);
  matchState.leftItems = slice.map(q => ({ id: q.id, text: q.cueLeft, q }));
  matchState.rightItems = shuffle(slice.map(q => ({ id: q.id, text: q.cueRight, q })));
  matchState.selectedLeft = null;
  matchState.selectedRight = null;
  matchState.matchedIds = {};
  matchState.wrongPair = null;
}

function selectMatchTile(side, qid) {
  if (matchState.matchedIds[qid]) return;
  matchState.wrongPair = null;
  if (side === "left") {
    matchState.selectedLeft = matchState.selectedLeft === qid ? null : qid;
  } else {
    matchState.selectedRight = matchState.selectedRight === qid ? null : qid;
  }
  sfxClick();

  if (matchState.selectedLeft !== null && matchState.selectedRight !== null) {
    if (matchState.selectedLeft === matchState.selectedRight) {
      const id = matchState.selectedLeft;
      matchState.matchedIds[id] = true;
      matchState.totalMatched += 1;
      matchState.selectedLeft = null;
      matchState.selectedRight = null;
      sfxOk();
      // Check if round completed
      if (Object.keys(matchState.matchedIds).length === matchState.leftItems.length) {
        save.stats.matchRounds += 1;
        persist();
        setTimeout(() => {
          if (view !== "match") return;
          if ((matchState.roundIdx + 1) * 5 < matchState.pool.length) {
            matchState.roundIdx += 1;
            setupMatchRound();
            render();
          } else {
            sfxWin();
            render();
          }
        }, 420);
      }
    } else {
      matchState.mistakes += 1;
      matchState.wrongPair = { left: matchState.selectedLeft, right: matchState.selectedRight };
      matchState.selectedLeft = null;
      matchState.selectedRight = null;
      sfxBad();
    }
  }
  render();
}

// ---------- Bank & Cram Views ----------
function openBank(typeFilter = "all") {
  clearTimers();
  bankState.typeFilter = typeFilter;
  view = "bank";
  render();
  window.scrollTo(0, 0);
}

function openCram() {
  clearTimers();
  view = "cram";
  render();
  window.scrollTo(0, 0);
}

function getFilteredBank() {
  const term = bankState.search.trim().toLowerCase();
  return QUESTIONS.filter(q => {
    if (bankState.lectureFilter !== "all" && q.lecture !== Number(bankState.lectureFilter)) return false;
    if (bankState.typeFilter === "mcq" && q.type !== "mcq") return false;
    if (bankState.typeFilter === "tf" && q.type !== "tf") return false;
    if (bankState.typeFilter === "wrong" && !save.wrongIds.includes(q.id)) return false;
    if (bankState.typeFilter === "starred" && !save.starred.includes(q.id)) return false;
    if (bankState.typeFilter === "todo" && save.mastered[q.id]) return false;
    if (bankState.typeFilter === "verified" && !q.verifiedNote) return false;
    if (!term) return true;
    const hay = [
      `q${q.id}`, String(q.id), q.q, q.ans, q.cueLeft, q.cueRight, q.ar,
      ...(q.options ? Object.values(q.options) : [])
    ].join(" ").toLowerCase();
    return hay.includes(term);
  });
}

function drillFilteredBank() {
  const list = getFilteredBank();
  if (list.length === 0) return;
  startQuiz({
    mode: "custom",
    title: `تدريب مخصص (${list.length} سؤال)`,
    questions: list,
    shuffleQs: true,
    shuffleOpts: true
  });
}

// ---------- Reset Progress ----------
function resetAllProgress() {
  if (!confirm("متأكد إنك عايز تصفّر تقدم الحفظ والأخطاء وتبدأ من الأول؟")) return;
  const keepTheme = save.theme;
  const keepSound = save.sound;
  save = defaultSave();
  save.theme = keepTheme;
  save.sound = keepSound;
  persist();
  settingsOpen = false;
  goHome();
}

// ---------- Keyboard Shortcuts ----------
document.addEventListener("keydown", e => {
  if (e.target && (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA" || e.target.tagName === "SELECT")) return;
  if (settingsOpen || mapOpen) {
    if (e.key === "Escape") { settingsOpen = false; mapOpen = false; render(); }
    return;
  }

  if (view === "quiz" && session) {
    const item = session.list[session.idx];
    const q = item.q;
    const ans = session.answers[session.idx];
    if (q.type === "mcq") {
      const idx = ["1", "2", "3", "4"].indexOf(e.key);
      if (idx >= 0 && (session.isExam || !ans)) {
        e.preventDefault();
        submitAnswer(item.displayOptions[idx].key);
        return;
      }
      const upper = e.key.toUpperCase();
      if (["A", "B", "C", "D"].includes(upper) && (session.isExam || !ans)) {
        e.preventDefault();
        submitAnswer(upper);
        return;
      }
    } else {
      if ((e.key === "1" || e.key.toLowerCase() === "t") && (session.isExam || !ans)) {
        e.preventDefault();
        submitAnswer("True");
        return;
      }
      if ((e.key === "2" || e.key.toLowerCase() === "f") && (session.isExam || !ans)) {
        e.preventDefault();
        submitAnswer("False");
        return;
      }
    }
    if (e.key === "Enter" && (ans || session.isExam)) {
      e.preventDefault();
      nextQuestion();
      return;
    }
    if (e.key.toLowerCase() === "s") {
      e.preventDefault();
      toggleStar(q.id);
    }
  } else if (view === "flashcards" && fc.queue.length > 0) {
    if (e.key === " " || e.key === "Enter") {
      e.preventDefault();
      if (!fc.revealed) { fc.revealed = true; sfxClick(); render(); }
    } else if (fc.revealed) {
      if (e.key === "1") rateFlashcard("hard");
      else if (e.key === "2") rateFlashcard("mid");
      else if (e.key === "3") rateFlashcard("easy");
    }
  }
});

// ==========================================================================
// RENDERERS
// ==========================================================================

function renderTopBar(showBack = false, backLabel = "الرئيسية") {
  const masteredCount = Object.keys(save.mastered).length;
  return `
    <header class="topbar">
      <div class="brand-group">
        ${showBack ? `
          <button class="back-btn" onclick="goHome()">
            ${ICONS.arrowRight}
            <span>${esc(backLabel)}</span>
          </button>
        ` : `
          <div class="brand-mark">${ICONS.book}</div>
          <div style="min-width:0">
            <div class="brand-title">المعلوماتية التمريضية</div>
            <div class="brand-sub">بنك الـ 100 سؤال الكامل • 8 محاضرات</div>
          </div>
        `}
      </div>
      <div class="topbar-actions">
        <div class="mastery-pill tabular" dir="ltr" title="الأسئلة المحفوظة">
          <span>${masteredCount} / 100</span>
        </div>
        <button class="icon-btn ${save.sound ? "active" : ""}" onclick="toggleSound()" title="${save.sound ? "كتم الصوت" : "تشغيل الصوت"}" aria-label="الصوت">
          ${save.sound ? ICONS.volOn : ICONS.volOff}
        </button>
        <button class="icon-btn" onclick="toggleTheme()" title="الوضع الفاتح / الداكن" aria-label="تبديل السمة">
          ${isDarkNow() ? ICONS.sun : ICONS.moon}
        </button>
        <button class="icon-btn" onclick="settingsOpen=true; render();" title="الإعدادات والإحصائيات" aria-label="الإعدادات">
          ${ICONS.sliders}
        </button>
      </div>
    </header>
  `;
}

function renderHome() {
  const masteredCount = Object.keys(save.mastered).length;
  const wrongCount = save.wrongIds.length;
  const starCount = save.starred.length;
  const newCount = Math.max(0, 100 - masteredCount - wrongCount);
  const pct = Math.round((masteredCount / 100) * 100);

  // Smart next-step recommendation
  let nextLabel = "ابدأ الحفظ — المحاضرة 1";
  let nextAction = "openLecturePrep(1)";
  if (wrongCount > 0) {
    nextLabel = `ثبّت أخطائك فوراً (${wrongCount} سؤال)`;
    nextAction = "startMistakesDrill()";
  } else if (masteredCount < 100) {
    const nextLec = LECTURES.find(l => getQuestionsByLecture(l.id).some(q => !save.mastered[q.id]));
    if (nextLec) {
      nextLabel = `${masteredCount === 0 ? "ابدأ الحفظ" : "كمّل الحفظ"} — المحاضرة ${nextLec.id}: ${nextLec.ar}`;
      nextAction = `openLecturePrep(${nextLec.id})`;
    }
  } else {
    nextLabel = "حفظت الـ 100 سؤال! ادخل الشامل الآن";
    nextAction = "openExamSetup()";
  }

  const r = 46;
  const circ = 2 * Math.PI * r;

  return `
    ${renderTopBar(false)}

    <section class="hero">
      <div class="hero-grid">
        <div>
          <h1>حفظ ومراجعة بنك أسئلة المعلوماتية التمريضية</h1>
          <p class="hero-desc">
            كل الـ <strong>100 سؤال بالنص</strong> (50 اختياري + 50 صح وغلط) عبر الـ 8 محاضرات — متصمم بـ 6 طرق حفظ وتدريب متكاملة وتقدمك بيتحفظ تلقائياً على جهازك لحد ما تخرج حافظ البنك 100%.
          </p>
          <div class="stat-strip tabular">
            <span class="stat-chip"><span class="stat-dot" style="background:var(--success)"></span>محفوظ: ${masteredCount}</span>
            <span class="stat-chip"><span class="stat-dot" style="background:var(--error)"></span>محتاج تثبيت: ${wrongCount}</span>
            <span class="stat-chip"><span class="stat-dot" style="background:var(--border-strong)"></span>لسه جديد: ${newCount}</span>
            <span class="stat-chip"><span class="stat-dot" style="background:var(--warning)"></span>نجوم: ${starCount}</span>
          </div>
          <div class="hero-cta-row">
            <button class="btn btn-primary" onclick="${nextAction}">
              <span>${esc(nextLabel)}</span>
              ${ICONS.arrowLeft}
            </button>
            <button class="btn btn-secondary" onclick="openExamSetup()">
              ${ICONS.exam}
              <span>محاكي الامتحان الشامل</span>
            </button>
          </div>
        </div>

        <div class="ring-box">
          <div class="ring-wrap">
            <svg viewBox="0 0 110 110">
              <circle cx="55" cy="55" r="${r}" fill="none" stroke="var(--surface-soft)" stroke-width="10" />
              <circle cx="55" cy="55" r="${r}" fill="none" stroke="${pct === 100 ? "var(--success)" : "var(--primary)"}" stroke-width="10" stroke-linecap="round"
                stroke-dasharray="${circ}" stroke-dashoffset="${circ * (1 - pct / 100)}"
                style="transition: stroke-dashoffset 0.5s ease;" />
            </svg>
            <div class="ring-center tabular">
              <span class="ring-pct">${pct}%</span>
              <span class="ring-sub" dir="ltr">${masteredCount} / 100</span>
            </div>
          </div>
          <div style="font-size:0.76rem; color:var(--ink-muted); font-weight:700;">نسبة حفظ البنك</div>
        </div>
      </div>
    </section>

    <div class="sec-head">
      <h2>طرق الحفظ والتدريب الستة</h2>
      <span class="sec-hint">نوّع بين الطرق عشان المعلومة تثبت 100%</span>
    </div>

    <section class="modes-grid">
      <button class="mode-card" onclick="openLecturePrep(${(LECTURES.find(l => getQuestionsByLecture(l.id).some(q => !save.mastered[q.id])) || LECTURES[0]).id})">
        <div class="mode-top">
          <div class="mode-icon" style="background:var(--primary-soft); color:var(--primary);">${ICONS.layers}</div>
          <span class="mode-badge">8 محاضرات</span>
        </div>
        <h3>1. مسار الحفظ بالمحاضرات</h3>
        <p>ابدأ بملخص سريع لأهم نقاط المحاضرة، وبعدها تدريب تفاعلي بتظليل الكلمة المفتاحية وشرح بالعربي وإعادة للأخطاء فوراً.</p>
        <span class="mode-go">ابدأ المسار ${ICONS.arrowLeft}</span>
      </button>

      <button class="mode-card" onclick="openFlashcards('${masteredCount < 100 ? "unmastered" : "all"}')">
        <div class="mode-top">
          <div class="mode-icon" style="background:var(--accent-soft); color:var(--accent);">${ICONS.cards}</div>
          <span class="mode-badge">تكرار متباعد</span>
        </div>
        <h3>2. بطاقات التسميع الذكية</h3>
        <p>اقلب الكارت واختبر نفسك قبل ما تشوف الإجابة — اللي لسه مش حافظه يرجعلك بعد 3 كروت تلقائياً لحد ما تحفظه تماماً.</p>
        <span class="mode-go">افتح البطاقات ${ICONS.arrowLeft}</span>
      </button>

      <button class="mode-card" onclick="openMatchGame('all')">
        <div class="mode-top">
          <div class="mode-icon" style="background:var(--success-soft); color:var(--success);">${ICONS.link}</div>
          <span class="mode-badge">جولات من 5</span>
        </div>
        <h3>3. ربط الكلمة المفتاحية بالإجابة</h3>
        <p>وصّل الكلمة المفتاحية بإجابتها الصح بأسرع وقت في جولات سريعة من 5 أزواج — أقوى تمرين لتثبيت التمييز الفوري في الامتحان.</p>
        <span class="mode-go">ابدأ التوصيل ${ICONS.arrowLeft}</span>
      </button>

      <button class="mode-card" onclick="startTrapHunter()">
        <div class="mode-top">
          <div class="mode-icon" style="background:var(--warning-soft); color:var(--warning);">${ICONS.shield}</div>
          <span class="mode-badge">50 سؤال T/F</span>
        </div>
        <h3>4. صائد فخاخ الصح والغلط</h3>
        <p>تدريب مكثّف على كل أسئلة الصح والغلط، وأول ما يطلع سؤال غلط يظهرلك فوراً الكلمة المتغيّرة وتصحيحها باللون الأخضر.</p>
        <span class="mode-go">تدرّب على الفخاخ ${ICONS.arrowLeft}</span>
      </button>

      <button class="mode-card" onclick="startBlitz()">
        <div class="mode-top">
          <div class="mode-icon" style="background:var(--error-soft); color:var(--error);">${ICONS.zap}</div>
          <span class="mode-badge tabular">${save.stats.bestBlitz > 0 ? `أفضل: ${save.stats.bestBlitz}/20` : "15 ثانية"}</span>
        </div>
        <h3>5. سباق السرعة والتركيز</h3>
        <p>20 سؤال سريع بـ 15 ثانية لكل سؤال (بيركّز على الأسئلة اللي لسه محتاجة تثبيت) عشان تختبر سرعة استدعائك تحت ضغط الوقت.</p>
        <span class="mode-go">ابدأ السباق ${ICONS.arrowLeft}</span>
      </button>

      <button class="mode-card" onclick="openExamSetup()">
        <div class="mode-top">
          <div class="mode-icon" style="background:var(--primary-soft); color:var(--primary);">${ICONS.exam}</div>
          <span class="mode-badge tabular">${save.stats.bestExamPct > 0 ? `أعلى: ${save.stats.bestExamPct}%` : "بدون تلميحات"}</span>
        </div>
        <h3>6. محاكي الامتحان الشامل</h3>
        <p>امتحان كامل بالـ 100 سؤال بدون إظهار الإجابات أثناء الحل، مع خلط الأسئلة والاختيارات وتقرير دقيق لكل محاضرة.</p>
        <span class="mode-go">جهّز الامتحان ${ICONS.arrowLeft}</span>
      </button>
    </section>

    <section class="ref-strip">
      <button class="ref-card" onclick="openBank('all')">
        <div class="ref-left">
          <div class="mode-icon" style="background:var(--surface-soft); color:var(--primary);">${ICONS.search}</div>
          <div>
            <h3>البنك الكامل + وضع التسميع (100 سؤال)</h3>
            <p>بحث فوري، فلترة بالمحاضرة أو الأخطاء، وإخفاء الإجابات لتسميع أي سؤال بالضغط عليه.</p>
          </div>
        </div>
        <span style="color:var(--primary)">${ICONS.arrowLeft}</span>
      </button>

      <button class="ref-card" onclick="openCram()">
        <div class="ref-left">
          <div class="mode-icon" style="background:var(--surface-soft); color:var(--accent);">${ICONS.list}</div>
          <div>
            <h3>ورقة الحفظ السريع (100 سطر)</h3>
            <p>كل سؤال في سطر واحد بس مع وضع إخفاء الإجابات للمراجعة قبل اللجنة في 10 دقايق.</p>
          </div>
        </div>
        <span style="color:var(--primary)">${ICONS.arrowLeft}</span>
      </button>
    </section>

    <div class="sec-head">
      <h2>المحاضرات الثمانية بالتفصيل</h2>
      <span class="sec-hint">اختار أي محاضرة وابدأها مباشرة</span>
    </div>

    <section class="lectures-grid">
      ${LECTURES.map(lec => {
        const lqs = getQuestionsByLecture(lec.id);
        const lMcq = lqs.filter(q => q.type === "mcq").length;
        const lTf = lqs.filter(q => q.type === "tf").length;
        const lDone = lqs.filter(q => save.mastered[q.id]).length;
        const lPct = Math.round((lDone / lqs.length) * 100);
        return `
          <article class="lec-card">
            <div class="lec-head">
              <div class="lec-num tabular">${lec.id}</div>
              <div class="lec-titles">
                <div class="lec-en">${esc(lec.en)}</div>
                <div class="lec-ar">${esc(lec.ar)}</div>
              </div>
              <span class="lec-count tabular" dir="ltr">${lDone}/${lqs.length}</span>
            </div>
            <div style="display:flex; align-items:center; justify-content:space-between; font-size:0.74rem; color:var(--ink-muted);">
              <span>${lMcq} اختياري • ${lTf} صح وغلط</span>
              <span class="tabular" style="font-weight:700; color:${lPct === 100 ? "var(--success)" : "var(--ink-muted)"}">${lPct}%</span>
            </div>
            <div class="progress-track">
              <div class="progress-fill" style="width:${lPct}%; background:${lPct === 100 ? "var(--success)" : "var(--primary)"};"></div>
            </div>
            <div class="lec-actions">
              <button class="lec-btn primary" onclick="openLecturePrep(${lec.id})">ملخص + تدريب</button>
              <button class="lec-btn" onclick="openFlashcards('lec-${lec.id}')">بطاقات</button>
              <button class="lec-btn" onclick="openMatchGame('lec-${lec.id}')">ربط</button>
            </div>
          </article>
        `;
      }).join("")}
    </section>

    <div class="notice-bar">
      <div class="notice-icon">${ICONS.info}</div>
      <div>
        <strong style="color:var(--ink); display:block; margin-bottom:2px;">ملاحظة مراجعة علمية من السلايدات الرسمية:</strong>
        تمت مراجعة كل الـ 100 سؤال حرفياً على سلايدات المادة، والتأكد من صحة الإجابات في 6 أسئلة صح وغلط (<span class="ltr-inline" style="font-weight:800; color:var(--ink);">Q61, Q67, Q76, Q78, Q83, Q89</span>) وإضافة توضيح السلايد تحت كل سؤال بعد ما تجاوبه (وتقدر تفلترهم من <button onclick="openBank('verified')" style="color:var(--primary); font-weight:800; text-decoration:underline;">البنك الكامل</button>).
      </div>
    </div>

    <footer class="site-footer">
      بنك أسئلة المعلوماتية التمريضية (100 سؤال) • يعمل على الموبايل والكمبيوتر بدون تسجيل دخول • تقدمك محفوظ تلقائياً.
    </footer>
  `;
}

function renderLecturePrep() {
  const lec = getLecture(activeLectureId);
  const lqs = getQuestionsByLecture(lec.id);
  const lMcq = lqs.filter(q => q.type === "mcq").length;
  const lTf = lqs.filter(q => q.type === "tf").length;
  const lDone = lqs.filter(q => save.mastered[q.id]).length;

  return `
    ${renderTopBar(true, "الرئيسية")}

    <div class="card" style="padding:22px 24px; max-width:780px; margin:0 auto;">
      <div style="display:flex; align-items:flex-start; justify-content:space-between; gap:12px; flex-wrap:wrap; margin-bottom:14px;">
        <div>
          <span class="badge badge-primary" style="margin-bottom:8px;">المحاضرة ${lec.id} من 8</span>
          <h1 class="ltr" style="font-size:1.35rem; font-weight:800; margin-bottom:2px;">${esc(lec.en)}</h1>
          <div style="color:var(--ink-muted); font-size:0.9rem; font-weight:700;">${esc(lec.ar)} • ${lMcq} اختياري + ${lTf} صح وغلط (${lDone}/${lqs.length} محفوظ)</div>
        </div>
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          <button class="btn btn-primary" onclick="startLectureDrill(${lec.id}, false)">
            <span>ابدأ تدريب المحاضرة (${lqs.length})</span>
            ${ICONS.arrowLeft}
          </button>
        </div>
      </div>

      <div style="font-size:0.84rem; font-weight:800; color:var(--primary); margin-top:6px;">
        ملخص سريع قبل التدريب — اقرأ النقاط دي في 30 ثانية:
      </div>

      <div class="summary-list">
        ${lec.summary.map(s => `
          <div class="summary-item">
            <div class="summary-en">${esc(s.en)}</div>
            <div class="summary-ar">${esc(s.ar)}</div>
          </div>
        `).join("")}
      </div>

      <div style="display:flex; flex-wrap:wrap; gap:10px; justify-content:space-between; align-items:center; padding-top:14px; border-top:1px solid var(--border);">
        <div style="display:flex; flex-wrap:wrap; gap:8px;">
          <button class="btn btn-primary" onclick="startLectureDrill(${lec.id}, false)">
            <span>تدريب بالترتيب</span>
            ${ICONS.arrowLeft}
          </button>
          <button class="btn btn-secondary" onclick="startLectureDrill(${lec.id}, true)">
            <span>تدريب بخلط الاختيارات</span>
          </button>
          <button class="btn btn-secondary btn-sm" onclick="openFlashcards('lec-${lec.id}')">بطاقات</button>
          <button class="btn btn-secondary btn-sm" onclick="openMatchGame('lec-${lec.id}')">لعبة الربط</button>
        </div>
        <div style="display:flex; gap:6px;">
          ${lec.id > 1 ? `<button class="btn btn-secondary btn-sm" onclick="openLecturePrep(${lec.id - 1})">السابقة</button>` : ""}
          ${lec.id < 8 ? `<button class="btn btn-secondary btn-sm" onclick="openLecturePrep(${lec.id + 1})">التالية</button>` : ""}
        </div>
      </div>
    </div>
  `;
}

function renderQuiz() {
  const item = session.list[session.idx];
  const q = item.q;
  const total = session.list.length;
  const ans = session.answers[session.idx];
  const isStarred = save.starred.includes(q.id);
  const lec = getLecture(q.lecture);
  const answeredCount = Object.keys(session.answers).length;
  const pct = Math.round((answeredCount / total) * 100);
  const isLast = session.idx === total - 1;
  const showKwNow = !session.isExam && (save.showKeywords || !!ans);

  return `
    <div class="hud-strip">
      <div class="hud-row">
        <div class="hud-title-wrap">
          <button class="icon-btn" onclick="goHome()" title="رجوع للرئيسية">${ICONS.arrowRight}</button>
          <div style="min-width:0">
            <div class="hud-title">${esc(session.title)}</div>
            <div class="hud-sub tabular">سؤال ${session.idx + 1} من ${total} • أُجيب <span dir="ltr">${answeredCount}/${total}</span></div>
          </div>
        </div>
        <div class="hud-pills">
          ${session.isExam && session.examTimed ? `
            <span id="exam-clock" class="mastery-pill tabular" style="color:${session.examLeft <= 300 ? "var(--error)" : "var(--ink)"};">${formatTime(session.examLeft)}</span>
          ` : ""}
          ${!session.isExam && session.streak >= 2 ? `
            <span class="streak-pill tabular">🔥 ${session.streak}</span>
          ` : ""}
          ${!session.isExam ? `
            <button class="icon-btn ${save.showKeywords ? "active" : ""}" onclick="toggleKeywords()" title="تظليل الكلمة المفتاحية">
              ${ICONS.highlight}
            </button>
          ` : ""}
          <button class="icon-btn" onclick="mapOpen=true; render();" title="خريطة الأسئلة">${ICONS.grid}</button>
          <button class="icon-btn ${save.sound ? "active" : ""}" onclick="toggleSound()" title="الصوت">${save.sound ? ICONS.volOn : ICONS.volOff}</button>
        </div>
      </div>

      <div class="progress-track">
        <div class="progress-fill" style="width:${pct}%;"></div>
      </div>

      ${session.isBlitz ? `
        <div class="timer-row">
          <span id="blitz-txt" class="timer-txt tabular">${Math.ceil(session.blitzLeft)}ث</span>
          <div class="progress-track" style="flex:1; height:6px;">
            <div id="blitz-bar" class="progress-fill" style="width:${(session.blitzLeft / 15) * 100}%; transition: width 0.1s linear;"></div>
          </div>
        </div>
      ` : ""}
    </div>

    <main class="q-card">
      <div class="q-meta">
        <div class="badges-row">
          <span class="badge badge-primary ltr-inline tabular">Q${q.id}</span>
          <span class="badge badge-soft ltr-inline">${q.type === "mcq" ? "MCQ" : "True / False"}</span>
          <span class="badge badge-soft">م${q.lecture}: ${esc(lec.ar)}</span>
          ${!session.isExam && ans && q.verifiedNote ? `<span class="badge badge-warning">مُراجَع من السلايد</span>` : ""}
        </div>
        <div style="display:flex; gap:6px;">
          ${session.isExam ? `
            <button class="icon-btn ${session.flagged[session.idx] ? "active" : ""}" onclick="toggleExamFlag()" title="تحديد للمراجعة قبل التسليم" style="${session.flagged[session.idx] ? "color:var(--warning); border-color:var(--warning); background:var(--warning-soft);" : ""}">
              ${ICONS.flag}
            </button>
          ` : ""}
          <button class="icon-btn" onclick="toggleStar(${q.id})" title="حفظ بنجمة" style="color:${isStarred ? "var(--warning)" : "var(--ink-muted)"}">
            ${isStarred ? ICONS.starFill : ICONS.star}
          </button>
        </div>
      </div>

      <h2 class="q-stem">${highlightTrigger(q.q, q.trigger, showKwNow)}</h2>

      ${q.type === "mcq" ? `
        <div class="options-stack">
          ${item.displayOptions.map(opt => {
            let cls = "";
            let endIcon = "";
            if (session.isExam) {
              if (ans && ans.chosen === opt.key) cls = "is-selected";
            } else if (ans) {
              if (opt.key === item.correctKey) {
                cls = "is-correct";
                endIcon = `<span style="color:var(--success)">${ICONS.check}</span>`;
              } else if (opt.key === ans.chosen && !ans.correct) {
                cls = "is-wrong";
                endIcon = `<span style="color:var(--error)">${ICONS.x}</span>`;
              } else {
                cls = "is-dim";
              }
            }
            return `
              <button class="opt-btn ${cls}" ${!session.isExam && ans ? "disabled" : ""} onclick="submitAnswer('${opt.key}')">
                <div class="opt-main">
                  <span class="opt-key">${opt.key}</span>
                  <span class="opt-text">${esc(opt.text)}</span>
                </div>
                ${endIcon}
              </button>
            `;
          }).join("")}
        </div>
      ` : `
        <div class="tf-grid">
          ${["True", "False"].map((val, i) => {
            const arLabel = val === "True" ? "صح" : "غلط";
            let cls = "";
            let endIcon = "";
            if (session.isExam) {
              if (ans && ans.chosen === val) cls = "is-selected";
            } else if (ans) {
              if (val === item.correctKey) {
                cls = "is-correct";
                endIcon = `<span style="color:var(--success)">${ICONS.check}</span>`;
              } else if (val === ans.chosen && !ans.correct) {
                cls = "is-wrong";
                endIcon = `<span style="color:var(--error)">${ICONS.x}</span>`;
              } else {
                cls = "is-dim";
              }
            }
            return `
              <button class="tf-btn ${cls}" ${!session.isExam && ans ? "disabled" : ""} onclick="submitAnswer('${val}')">
                <div style="display:flex; align-items:center; gap:7px;">
                  <span class="tf-en">${val}</span>
                  ${endIcon}
                </div>
                <span class="tf-ar">${arLabel} • اضغط ${i + 1}</span>
              </button>
            `;
          }).join("")}
        </div>
      `}

      ${!session.isExam && ans ? `
        <div class="feedback-box ${ans.correct ? "ok" : "bad"}">
          <div class="feedback-title" style="color:${ans.correct ? "var(--success)" : "var(--error)"}">
            <span>${ans.timedOut ? "انتهى الوقت!" : ans.correct ? "إجابة ممتازة — اتثبّتت في الذاكرة!" : "خلي بالك من السؤال ده — ثبّت الإجابة الصح:"}</span>
            <span class="badge ${ans.correct ? "badge-success" : "badge-error"}">${ans.correct ? "محفوظ ✓" : "أُضيف للأخطاء"}</span>
          </div>

          ${!ans.correct ? `
            <div style="font-size:0.86rem; font-weight:700; margin-bottom:6px;">
              الإجابة الصح:
              <span class="ltr-inline" style="color:var(--success); font-weight:800;">
                ${q.type === "mcq"
                  ? `${item.correctKey}. ${esc(item.displayOptions.find(o => o.key === item.correctKey).text)}`
                  : esc(q.ans)}
              </span>
            </div>
          ` : ""}

          ${q.wrongPart ? `
            <div class="trap-fix">
              <span class="trap-wrong">✘ ${esc(q.wrongPart)}</span>
              <span>→</span>
              <span class="trap-right">✔ ${esc(q.rightPart)}</span>
            </div>
          ` : ""}

          <div class="cue-bar">🔑 ${esc(q.cueLeft)} → ${esc(q.cueRight)}</div>
          <div class="ar-explain">${esc(q.ar)}</div>

          ${q.verifiedNote ? `<div class="verified-box"><strong>تنبيه السلايد:</strong> ${esc(q.verifiedNote)}</div>` : ""}
        </div>
      ` : ""}

      <div class="q-footer">
        <div style="display:flex; align-items:center; gap:10px;">
          <button class="btn btn-secondary btn-sm" onclick="prevQuestion()" ${session.idx === 0 ? "disabled" : ""}>السابق</button>
          <span class="kbd-hint">${q.type === "mcq" ? "1–4 للاختيار" : "1 صح • 2 غلط"} • Enter للتالي • S للنجمة</span>
        </div>

        <div style="display:flex; gap:8px;">
          ${session.isExam ? `
            ${!isLast ? `<button class="btn btn-primary btn-sm" onclick="nextQuestion()">التالي ${ICONS.arrowLeft}</button>` : ""}
            <button class="btn ${answeredCount === total ? "btn-success" : "btn-secondary"} btn-sm" onclick="if(${answeredCount} < ${total} && !confirm('لسه فيه ${total - answeredCount} سؤال متجاوبوش — تسليم الامتحان دلوقتي؟')) return; finishSession();">
              تسليم الامتحان (${answeredCount}/${total})
            </button>
          ` : ans ? `
            <button class="btn btn-primary" onclick="nextQuestion()">
              <span>${isLast ? "اعرض النتيجة" : "السؤال التالي"}</span>
              ${ICONS.arrowLeft}
            </button>
          ` : `
            <button class="btn btn-secondary btn-sm" onclick="${isLast ? "finishSession()" : "nextQuestion()"}">${isLast ? "إنهاء" : "تخطي"}</button>
          `}
        </div>
      </div>
    </main>

    ${mapOpen ? renderQuestionMapModal() : ""}
  `;
}

function renderQuestionMapModal() {
  const total = session.list.length;
  return `
    <div class="modal-backdrop" onclick="if(event.target===this){mapOpen=false; render();}">
      <div class="modal-panel">
        <div class="modal-head">
          <div>
            <div style="font-weight:800; font-size:1rem;">خريطة الأسئلة (${total})</div>
            <div style="font-size:0.76rem; color:var(--ink-muted);">اضغط على أي رقم للانتقال فوراً</div>
          </div>
          <button class="icon-btn" onclick="mapOpen=false; render();">${ICONS.x}</button>
        </div>
        <div class="map-grid">
          ${session.list.map((entry, i) => {
            const a = session.answers[i];
            let cls = "";
            if (session.isExam) {
              if (a) cls = "answered";
            } else {
              if (a && a.correct) cls = "ok";
              else if (a && !a.correct) cls = "bad";
            }
            if (session.flagged[i]) cls += " flagged";
            if (i === session.idx) cls += " current";
            return `<button class="map-cell ${cls}" onclick="jumpTo(${i})">${entry.q.id}</button>`;
          }).join("")}
        </div>
        <div style="display:flex; align-items:center; justify-content:space-between; padding-top:12px; border-top:1px solid var(--border); gap:8px;">
          <span style="font-size:0.75rem; color:var(--ink-muted);">تمت الإجابة: ${Object.keys(session.answers).length} / ${total}</span>
          <button class="btn btn-primary btn-sm" onclick="finishSession()">إنهاء وعرض النتيجة</button>
        </div>
      </div>
    </div>
  `;
}

function renderSummary() {
  const total = session.list.length;
  const correctCount = session.list.filter((_, i) => session.answers[i] && session.answers[i].correct).length;
  const wrongEntries = session.list
    .map((entry, i) => ({ entry, ans: session.answers[i] }))
    .filter(({ ans }) => !ans || !ans.correct);
  const pct = total ? Math.round((correctCount / total) * 100) : 0;
  const elapsed = Math.max(1, Math.round(((session.finishedAt || Date.now()) - session.startedAt) / 1000));

  let verdict = "بداية قوية — ثبّت الأخطاء دلوقتي وهتقفلها!";
  let ringColor = "var(--warning)";
  if (pct === 100) { verdict = "100% — مقفّل الجولة بدون ولا غلطة!"; ringColor = "var(--success)"; }
  else if (pct >= 85) { verdict = "ممتاز جداً! فاضل لمسة صغيرة على الـ 100%"; ringColor = "var(--success)"; }
  else if (pct < 60) { verdict = "ولا يهمك — عيد الأخطاء وهتلاقيها ثبتت فوراً"; ringColor = "var(--error)"; }

  // Per-lecture breakdown if more than 1 lecture in session
  const lecIds = [...new Set(session.list.map(e => e.q.lecture))].sort((a, b) => a - b);
  const r = 46;
  const circ = 2 * Math.PI * r;

  return `
    ${renderTopBar(true, "الرئيسية")}

    <section class="summary-hero">
      <div class="ring-wrap" style="margin:0 auto 12px;">
        <svg viewBox="0 0 110 110">
          <circle cx="55" cy="55" r="${r}" fill="none" stroke="var(--surface-soft)" stroke-width="10" />
          <circle cx="55" cy="55" r="${r}" fill="none" stroke="${ringColor}" stroke-width="10" stroke-linecap="round"
            stroke-dasharray="${circ}" stroke-dashoffset="${circ * (1 - pct / 100)}" />
        </svg>
        <div class="ring-center tabular">
          <span class="ring-pct">${pct}%</span>
          <span class="ring-sub" dir="ltr">${correctCount} / ${total}</span>
        </div>
      </div>

      <h1 style="font-size:1.35rem; font-weight:900; margin-bottom:4px;">${verdict}</h1>
      <p style="font-size:0.86rem; color:var(--ink-muted);">${esc(session.title)}</p>

      <div class="mini-stats tabular">
        <div class="mini-stat">
          <div class="mini-stat-val" style="color:var(--success);">${correctCount}</div>
          <div class="mini-stat-lbl">إجابات صح</div>
        </div>
        <div class="mini-stat">
          <div class="mini-stat-val" style="color:var(--error);">${wrongEntries.length}</div>
          <div class="mini-stat-lbl">محتاج تثبيت</div>
        </div>
        <div class="mini-stat">
          <div class="mini-stat-val">${formatTime(elapsed)}</div>
          <div class="mini-stat-lbl">الوقت</div>
        </div>
      </div>

      <div style="display:flex; flex-wrap:wrap; justify-content:center; gap:10px;">
        ${wrongEntries.length > 0 ? `
          <button class="btn btn-danger" onclick="retrySessionMistakes()">
            ${ICONS.refresh}
            <span>ثبّت الأخطاء بس (${wrongEntries.length}) لحد 100%</span>
          </button>
        ` : ""}
        ${session.lectureId && session.lectureId < 8 ? `
          <button class="btn btn-primary" onclick="openLecturePrep(${session.lectureId + 1})">
            <span>المحاضرة التالية (${session.lectureId + 1})</span>
            ${ICONS.arrowLeft}
          </button>
        ` : `
          <button class="btn btn-primary" onclick="startQuiz({mode:session.mode, title:session.title, questions:session.list.map(x=>x.q), lectureId:session.lectureId, shuffleQs:true, shuffleOpts:true, isBlitz:session.isBlitz, isExam:session.isExam})">
            أعد الجولة بترتيب جديد
          </button>
        `}
        <button class="btn btn-secondary" onclick="goHome()">الرئيسية</button>
      </div>
    </section>

    ${lecIds.length > 1 ? `
      <div style="max-width:760px; margin:0 auto;">
        <div class="sec-head">
          <h2>تحليل مستواك حسب المحاضرة</h2>
        </div>
      </div>
      <section class="breakdown-grid">
        ${lecIds.map(lid => {
          const lec = getLecture(lid);
          const entries = session.list.map((e, i) => ({ e, a: session.answers[i] })).filter(x => x.e.q.lecture === lid);
          const ok = entries.filter(x => x.a && x.a.correct).length;
          const lp = Math.round((ok / entries.length) * 100);
          return `
            <div class="breakdown-item">
              <div>
                <strong>م${lid}: ${esc(lec.ar)}</strong>
                <div style="font-size:0.74rem; color:var(--ink-muted);" class="ltr">${esc(lec.en)}</div>
              </div>
              <span class="badge tabular ${lp === 100 ? "badge-success" : lp >= 70 ? "badge-warning" : "badge-error"}">${ok}/${entries.length} (${lp}%)</span>
            </div>
          `;
        }).join("")}
      </section>
    ` : ""}

    ${wrongEntries.length > 0 ? `
      <section class="card" style="max-width:760px; margin:0 auto; padding:20px;">
        <h2 style="font-size:1rem; font-weight:800; color:var(--error); margin-bottom:14px;">مراجعة الأسئلة اللي غلطت فيها (${wrongEntries.length}):</h2>
        <div class="bank-list">
          ${wrongEntries.map(({ entry, ans }) => {
            const q = entry.q;
            const rightStr = q.type === "mcq"
              ? `${entry.correctKey}. ${entry.displayOptions.find(o => o.key === entry.correctKey).text}`
              : q.ans;
            const yourStr = !ans ? "متجاوبش" : ans.timedOut ? "انتهى الوقت" : q.type === "mcq"
              ? `${ans.chosen}. ${entry.displayOptions.find(o => o.key === ans.chosen)?.text || ""}`
              : ans.chosen;
            return `
              <div class="card-soft" style="padding:14px;">
                <div class="badges-row" style="margin-bottom:8px;">
                  <span class="badge badge-primary ltr-inline tabular">Q${q.id}</span>
                  <span class="badge badge-soft">م${q.lecture}: ${esc(getLecture(q.lecture).ar)}</span>
                </div>
                <div class="ltr" style="font-weight:700; font-size:0.93rem; margin-bottom:8px;">${highlightTrigger(q.q, q.trigger, true)}</div>
                <div style="font-size:0.82rem; display:flex; flex-direction:column; gap:4px;">
                  <div style="color:var(--error); font-weight:700;">إجابتك: <span class="ltr-inline">${esc(yourStr)}</span></div>
                  <div style="color:var(--success); font-weight:800;">الإجابة الصح: <span class="ltr-inline">${esc(rightStr)}</span></div>
                </div>
                ${q.wrongPart ? `
                  <div class="trap-fix"><span class="trap-wrong">✘ ${esc(q.wrongPart)}</span><span>→</span><span class="trap-right">✔ ${esc(q.rightPart)}</span></div>
                ` : ""}
                <div class="cue-bar">🔑 ${esc(q.cueLeft)} → ${esc(q.cueRight)}</div>
                <div class="ar-explain">${esc(q.ar)}</div>
              </div>
            `;
          }).join("")}
        </div>
      </section>
    ` : ""}
  `;
}

function renderFlashcards() {
  const filters = [
    { id: "all", label: "الكل (100)" },
    { id: "unmastered", label: `اللي لسه متحفظتش (${100 - Object.keys(save.mastered).length})` },
    { id: "wrong", label: `أخطائي (${save.wrongIds.length})` },
    { id: "starred", label: `النجوم (${save.starred.length})` },
    ...LECTURES.map(l => ({ id: `lec-${l.id}`, label: `م${l.id}: ${l.ar}` }))
  ];

  const remaining = fc.queue.length;
  const currentQ = remaining > 0 ? QUESTIONS.find(q => q.id === fc.queue[0]) : null;
  const pct = fc.totalInitial > 0 ? Math.min(100, Math.round((fc.doneCount / fc.totalInitial) * 100)) : 100;

  return `
    ${renderTopBar(true, "الرئيسية")}

    <div class="flash-stage">
      <div style="margin-bottom:12px;">
        <h1 style="font-size:1.25rem; font-weight:900; margin-bottom:4px;">بطاقات التسميع الذكية (التكرار المتباعد)</h1>
        <p style="font-size:0.82rem; color:var(--ink-muted);">اختبر نفسك في دماغك الأول، وبعدين اضغط على الكارت (أو Space) عشان تقلبه وتقيّم حفظك.</p>
      </div>

      <div class="chips-scroll">
        ${filters.map(f => `
          <button class="chip ${fc.filter === f.id ? "active" : ""}" onclick="openFlashcards('${f.id}')">${esc(f.label)}</button>
        `).join("")}
      </div>

      ${!currentQ ? `
        <div class="card" style="padding:36px 22px; text-align:center;">
          <h2 style="font-size:1.25rem; font-weight:900; color:var(--success); margin-bottom:6px;">
            ${fc.totalInitial === 0 ? "مفيش أسئلة في الفلتر ده حالياً!" : "برافو! خلّصت المجموعة دي بالكامل!"}
          </h2>
          <p style="font-size:0.86rem; color:var(--ink-muted); margin-bottom:18px;">
            ${fc.totalInitial === 0 ? "اختار مجموعة تانية من الفلاتر فوق أو راجع الكل." : "كل البطاقات في المجموعة دي اتعلّمت إنها محفوظة 100%."}
          </p>
          <div style="display:flex; gap:10px; justify-content:center; flex-wrap:wrap;">
            <button class="btn btn-primary" onclick="openFlashcards('all')">راجع كل الـ 100 بطاقة</button>
            <button class="btn btn-secondary" onclick="goHome()">الرئيسية</button>
          </div>
        </div>
      ` : `
        <div style="display:flex; align-items:center; justify-content:space-between; font-size:0.8rem; color:var(--ink-muted); margin-bottom:6px;" class="tabular">
          <span>تم إتقان: <strong>${fc.doneCount}</strong> من ${fc.totalInitial}</span>
          <span>باقي في الدور: <strong>${remaining}</strong> بطاقة</span>
        </div>
        <div class="progress-track" style="margin-bottom:16px;">
          <div class="progress-fill" style="width:${pct}%;"></div>
        </div>

        <div class="flash-card ${fc.revealed ? "revealed" : ""}" onclick="if(!fc.revealed){fc.revealed=true; sfxClick(); render();}">
          <div>
            <div class="q-meta" style="margin-bottom:8px;">
              <div class="badges-row">
                <span class="badge badge-primary ltr-inline tabular">Q${currentQ.id}</span>
                <span class="badge badge-soft ltr-inline">${currentQ.type === "mcq" ? "MCQ" : "True / False"}</span>
                <span class="badge badge-soft">م${currentQ.lecture}: ${esc(getLecture(currentQ.lecture).ar)}</span>
              </div>
              <button class="icon-btn" onclick="event.stopPropagation(); toggleStar(${currentQ.id});" style="color:${save.starred.includes(currentQ.id) ? "var(--warning)" : "var(--ink-muted)"}">
                ${save.starred.includes(currentQ.id) ? ICONS.starFill : ICONS.star}
              </button>
            </div>

            <div class="flash-prompt">
              ${highlightTrigger(currentQ.q, currentQ.trigger, fc.revealed || fc.hintShown)}
            </div>

            ${!fc.revealed ? `
              <div style="display:flex; align-items:center; justify-content:space-between; gap:10px; flex-wrap:wrap; margin-top:20px;">
                <button class="btn btn-secondary btn-sm" onclick="event.stopPropagation(); fc.hintShown=!fc.hintShown; sfxClick(); render();">
                  ${ICONS.highlight}
                  <span>${fc.hintShown ? "إخفاء التلميح" : "تلميح الكلمة المفتاحية"}</span>
                </button>
                <span style="font-size:0.82rem; font-weight:800; color:var(--primary);">اضغط على الكارت (أو Space) لإظهار الإجابة ←</span>
              </div>
            ` : `
              <div class="flash-answer-panel" onclick="event.stopPropagation();">
                <div class="flash-right-ans">
                  ${currentQ.type === "mcq"
                    ? `✔ ${esc(currentQ.options[currentQ.ans])}`
                    : (currentQ.ans === "True" ? "✔ TRUE (صح)" : "✘ FALSE (غلط)")}
                </div>
                ${currentQ.wrongPart ? `
                  <div class="trap-fix"><span class="trap-wrong">✘ ${esc(currentQ.wrongPart)}</span><span>→</span><span class="trap-right">✔ ${esc(currentQ.rightPart)}</span></div>
                ` : ""}
                <div class="cue-bar">🔑 ${esc(currentQ.cueLeft)} → ${esc(currentQ.cueRight)}</div>
                <div class="ar-explain">${esc(currentQ.ar)}</div>
                ${currentQ.verifiedNote ? `<div class="verified-box"><strong>تنبيه السلايد:</strong> ${esc(currentQ.verifiedNote)}</div>` : ""}
              </div>
            `}
          </div>
        </div>

        ${fc.revealed ? `
          <div class="rating-grid">
            <button class="rate-btn rate-hard" onclick="rateFlashcard('hard')">
              <span>لسه مش حافظه</span>
              <small>يرجعلك بعد 3 كروت (1)</small>
            </button>
            <button class="rate-btn rate-mid" onclick="rateFlashcard('mid')">
              <span>نص نص</span>
              <small>يرجعلك بعد 7 كروت (2)</small>
            </button>
            <button class="rate-btn rate-easy" onclick="rateFlashcard('easy')">
              <span>حفظته 100% ✓</span>
              <small>يتسجّل محفوظ (3)</small>
            </button>
          </div>
        ` : ""}
      `}
    </div>
  `;
}

function renderMatchGame() {
  const filters = [
    { id: "all", label: "الكل (100 سؤال)" },
    ...LECTURES.map(l => ({ id: `lec-${l.id}`, label: `م${l.id}: ${l.ar}` }))
  ];
  const totalRounds = Math.ceil(matchState.pool.length / 5);
  const allDone = matchState.totalMatched >= matchState.pool.length;
  const elapsed = Math.max(1, Math.round((Date.now() - matchState.startedAt) / 1000));

  return `
    ${renderTopBar(true, "الرئيسية")}

    <div style="margin-bottom:12px;">
      <h1 style="font-size:1.25rem; font-weight:900; margin-bottom:4px;">لعبة ربط الكلمة المفتاحية بالإجابة</h1>
      <p style="font-size:0.82rem; color:var(--ink-muted);">اضغط على الكلمة المفتاحية وبعدين اضغط على الإجابة المطابقة ليها — تمرين سريع لتثبيت الاسترجاع الفوري.</p>
    </div>

    <div class="chips-scroll">
      ${filters.map(f => `
        <button class="chip ${matchState.filter === f.id ? "active" : ""}" onclick="openMatchGame('${f.id}')">${esc(f.label)}</button>
      `).join("")}
    </div>

    ${allDone ? `
      <div class="card" style="padding:34px 22px; text-align:center; max-width:600px; margin:16px auto;">
        <h2 style="font-size:1.3rem; font-weight:900; color:var(--success); margin-bottom:6px;">ممتاز! وصّلت كل الـ ${matchState.pool.length} سؤال!</h2>
        <p style="font-size:0.86rem; color:var(--ink-muted); margin-bottom:18px;">
          الأخطاء: <strong>${matchState.mistakes}</strong> • الوقت: <strong>${formatTime(elapsed)}</strong>
        </p>
        <div style="display:flex; gap:10px; justify-content:center; flex-wrap:wrap;">
          <button class="btn btn-primary" onclick="openMatchGame('${matchState.filter}')">العب جولة جديدة بخلط جديد</button>
          <button class="btn btn-secondary" onclick="goHome()">الرئيسية</button>
        </div>
      </div>
    ` : `
      <div style="display:flex; align-items:center; justify-content:space-between; font-size:0.82rem; color:var(--ink-muted); margin-bottom:6px;" class="tabular">
        <span>الجولة <strong>${matchState.roundIdx + 1}</strong> من ${totalRounds}</span>
        <span>تم توصيل: <strong>${matchState.totalMatched}/${matchState.pool.length}</strong> • أخطاء: <strong style="color:var(--error)">${matchState.mistakes}</strong></span>
      </div>
      <div class="progress-track">
        <div class="progress-fill" style="width:${Math.round((matchState.totalMatched / matchState.pool.length) * 100)}%;"></div>
      </div>

      <div class="match-board">
        <div>
          <div class="match-col-title">
            <span>الكلمة المفتاحية / السؤال</span>
            <span class="badge badge-primary">1. اختار هنا</span>
          </div>
          <div class="match-stack">
            ${matchState.leftItems.map(item => {
              const matched = !!matchState.matchedIds[item.id];
              const selected = matchState.selectedLeft === item.id;
              const wrong = matchState.wrongPair && matchState.wrongPair.left === item.id;
              return `
                <button class="match-tile ${matched ? "matched" : selected ? "selected" : wrong ? "wrong-shake" : ""}"
                  ${matched ? "disabled" : ""} onclick="selectMatchTile('left', ${item.id})">
                  <span style="font-size:0.72rem; color:var(--primary); margin-right:6px;">Q${item.id}</span>
                  ${esc(item.text)}
                </button>
              `;
            }).join("")}
          </div>
        </div>

        <div>
          <div class="match-col-title">
            <span>الإجابة الصحيحة</span>
            <span class="badge badge-success">2. وصّل هنا</span>
          </div>
          <div class="match-stack">
            ${matchState.rightItems.map(item => {
              const matched = !!matchState.matchedIds[item.id];
              const selected = matchState.selectedRight === item.id;
              const wrong = matchState.wrongPair && matchState.wrongPair.right === item.id;
              return `
                <button class="match-tile ${matched ? "matched" : selected ? "selected" : wrong ? "wrong-shake" : ""}"
                  ${matched ? "disabled" : ""} onclick="selectMatchTile('right', ${item.id})">
                  ${esc(item.text)}
                </button>
              `;
            }).join("")}
          </div>
        </div>
      </div>
    `}
  `;
}

function renderExamSetup() {
  const scopes = [
    { id: "all100", title: "امتحان شامل — كل البنك (100 سؤال)", sub: "50 اختياري + 50 صح وغلط • 60 دقيقة" },
    { id: "mcq50", title: "اختيار من متعدد فقط (50 سؤال)", sub: "Q1 إلى Q50 • 35 دقيقة" },
    { id: "tf50", title: "صح وغلط فقط (50 سؤال)", sub: "Q51 إلى Q100 • 25 دقيقة" },
    { id: "quick30", title: "امتحان عشوائي سريع (30 سؤال)", sub: "30 سؤال مخلّط من كل المحاضرات • 20 دقيقة" }
  ];

  return `
    ${renderTopBar(true, "الرئيسية")}

    <section class="setup-card">
      <h1 style="font-size:1.3rem; font-weight:900; margin-bottom:4px;">إعداد محاكي الامتحان الشامل</h1>
      <p style="font-size:0.84rem; color:var(--ink-muted);">امتحان حقيقي بدون تلميحات أو كشف إجابات غير بعد التسليم — عشان تتأكد إنك حافظ كل سؤال 100%.</p>

      <div class="setup-options">
        ${scopes.map(sc => `
          <button class="setup-opt ${examConfig.scope === sc.id ? "active" : ""}" onclick="examConfig.scope='${sc.id}'; sfxClick(); render();">
            <strong>${sc.title}</strong>
            <span>${sc.sub}</span>
          </button>
        `).join("")}
      </div>

      <div class="toggle-row">
        <span>خلط ترتيب الأسئلة عشوائياً</span>
        <button class="chip ${examConfig.shuffleQs ? "active" : ""}" onclick="examConfig.shuffleQs=!examConfig.shuffleQs; render();">${examConfig.shuffleQs ? "مفعّل ✓" : "بالترتيب"}</button>
      </div>
      <div class="toggle-row">
        <span>خلط ترتيب الاختيارات (A / B / C / D) — يمنع حفظ الحرف بس</span>
        <button class="chip ${examConfig.shuffleOpts ? "active" : ""}" onclick="examConfig.shuffleOpts=!examConfig.shuffleOpts; render();">${examConfig.shuffleOpts ? "مفعّل ✓" : "متوقف"}</button>
      </div>
      <div class="toggle-row">
        <span>تشغيل مؤقّت الامتحان</span>
        <button class="chip ${examConfig.timed ? "active" : ""}" onclick="examConfig.timed=!examConfig.timed; render();">${examConfig.timed ? "مفعّل ✓" : "بدون وقت"}</button>
      </div>

      <div style="margin-top:18px; display:flex; gap:10px; flex-wrap:wrap;">
        <button class="btn btn-primary" style="flex:1;" onclick="launchExam()">
          <span>ابدأ الامتحان الآن</span>
          ${ICONS.arrowLeft}
        </button>
        <button class="btn btn-secondary" onclick="goHome()">إلغاء</button>
      </div>
    </section>
  `;
}

function renderBank() {
  const list = getFilteredBank();
  const typeTabs = [
    { id: "all", label: "الكل (100)" },
    { id: "mcq", label: "MCQ (50)" },
    { id: "tf", label: "T/F (50)" },
    { id: "todo", label: `لسه متحفظتش (${100 - Object.keys(save.mastered).length})` },
    { id: "wrong", label: `أخطائي (${save.wrongIds.length})` },
    { id: "starred", label: `النجوم (${save.starred.length})` },
    { id: "verified", label: "المُراجَعة من السلايد (6)" }
  ];

  return `
    ${renderTopBar(true, "الرئيسية")}

    <div style="display:flex; align-items:flex-end; justify-content:space-between; gap:10px; flex-wrap:wrap; margin-bottom:12px;">
      <div>
        <h1 style="font-size:1.25rem; font-weight:900; margin-bottom:2px;">البنك الكامل ووضع التسميع (100 سؤال)</h1>
        <p style="font-size:0.8rem; color:var(--ink-muted);">ابحث بأي كلمة إنجليزية أو عربية أو رقم سؤال (مثل <span class="ltr-inline">RTLS</span> أو <span class="ltr-inline">Q49</span>).</p>
      </div>
      ${list.length > 0 ? `
        <button class="btn btn-primary btn-sm" onclick="drillFilteredBank()">تدرّب على النتائج (${list.length})</button>
      ` : ""}
    </div>

    <div class="filter-bar">
      <input class="search-input" type="text" value="${esc(bankState.search)}"
        oninput="bankState.search=this.value; updateBankListOnly();"
        placeholder="ابحث في الـ 100 سؤال..." />
      <select class="search-input" style="flex:0 0 auto; min-width:170px;" onchange="bankState.lectureFilter=this.value; render();">
        <option value="all" ${bankState.lectureFilter === "all" ? "selected" : ""}>كل المحاضرات (1–8)</option>
        ${LECTURES.map(l => `<option value="${l.id}" ${bankState.lectureFilter === String(l.id) ? "selected" : ""}>م${l.id}: ${esc(l.ar)}</option>`).join("")}
      </select>
      <button class="btn ${bankState.hideAnswers ? "btn-primary" : "btn-secondary"} btn-sm" onclick="bankState.hideAnswers=!bankState.hideAnswers; bankState.revealed={}; render();">
        ${bankState.hideAnswers ? ICONS.eyeOff : ICONS.eye}
        <span>${bankState.hideAnswers ? "التسميع مفعّل (اضغط للكشف)" : "إخفاء الإجابات للتسميع"}</span>
      </button>
      <button class="btn ${save.showKeywords ? "btn-primary" : "btn-secondary"} btn-sm" onclick="toggleKeywords()">
        ${ICONS.highlight}
        <span>الكلمات المفتاحية</span>
      </button>
    </div>

    <div class="chips-scroll">
      ${typeTabs.map(t => `
        <button class="chip ${bankState.typeFilter === t.id ? "active" : ""}" onclick="bankState.typeFilter='${t.id}'; render();">${t.label}</button>
      `).join("")}
    </div>

    <div id="bank-results" class="bank-list">
      ${renderBankCards(list)}
    </div>
  `;
}

function renderBankCards(list) {
  if (list.length === 0) {
    return `<div class="card" style="padding:32px; text-align:center; color:var(--ink-muted);">مفيش أسئلة مطابقة للبحث أو الفلتر ده.</div>`;
  }
  return list.map(q => {
    const showAns = !bankState.hideAnswers || !!bankState.revealed[q.id];
    const isStarred = save.starred.includes(q.id);
    const isMastered = !!save.mastered[q.id];
    const isWrong = save.wrongIds.includes(q.id);
    return `
      <article class="bank-card" style="${bankState.hideAnswers ? "cursor:pointer;" : ""}"
        ${bankState.hideAnswers ? `onclick="bankState.revealed[${q.id}]=!bankState.revealed[${q.id}]; updateBankListOnly();"` : ""}>
        <div class="q-meta" style="margin-bottom:8px;">
          <div class="badges-row">
            <span class="badge badge-primary ltr-inline tabular">Q${q.id}</span>
            <span class="badge badge-soft ltr-inline">${q.type === "mcq" ? "MCQ" : "T/F"}</span>
            <span class="badge badge-soft">م${q.lecture}: ${esc(getLecture(q.lecture).ar)}</span>
            ${isMastered ? `<span class="badge badge-success">محفوظ ✓</span>` : isWrong ? `<span class="badge badge-error">محتاج تثبيت</span>` : ""}
            ${q.verifiedNote ? `<span class="badge badge-warning">مُراجَع من السلايد</span>` : ""}
          </div>
          <button class="icon-btn" style="width:32px; height:32px; color:${isStarred ? "var(--warning)" : "var(--ink-muted)"}"
            onclick="event.stopPropagation(); toggleStar(${q.id});">
            ${isStarred ? ICONS.starFill : ICONS.star}
          </button>
        </div>

        <div class="ltr" style="font-weight:700; font-size:0.96rem; line-height:1.55;">
          ${highlightTrigger(q.q, q.trigger, save.showKeywords)}
        </div>

        ${q.type === "mcq" ? `
          <div class="bank-opts">
            ${["A", "B", "C", "D"].map(k => {
              const isAns = showAns && k === q.ans;
              return `<div class="bank-opt ${isAns ? "is-ans" : ""}"><strong>${k}.</strong> ${esc(q.options[k])} ${isAns ? "✔" : ""}</div>`;
            }).join("")}
          </div>
        ` : `
          <div style="margin-top:10px;">
            ${showAns ? `
              <span class="badge ltr-inline ${q.ans === "True" ? "badge-success" : "badge-error"}" style="font-size:0.84rem; padding:4px 12px;">
                ${q.ans === "True" ? "TRUE ✔ (صح)" : "FALSE ✘ (غلط)"}
              </span>
            ` : `
              <span class="badge badge-soft">اضغط على السؤال لإظهار الإجابة</span>
            `}
          </div>
        `}

        ${showAns ? `
          ${q.wrongPart ? `
            <div class="trap-fix"><span class="trap-wrong">✘ ${esc(q.wrongPart)}</span><span>→</span><span class="trap-right">✔ ${esc(q.rightPart)}</span></div>
          ` : ""}
          <div class="cue-bar">🔑 ${esc(q.cueLeft)} → ${esc(q.cueRight)}</div>
          <div class="ar-explain">${esc(q.ar)}</div>
          ${q.verifiedNote ? `<div class="verified-box"><strong>تنبيه السلايد:</strong> ${esc(q.verifiedNote)}</div>` : ""}
        ` : ""}
      </article>
    `;
  }).join("");
}

function updateBankListOnly() {
  const el = document.getElementById("bank-results");
  if (el) el.innerHTML = renderBankCards(getFilteredBank());
}

function renderCram() {
  const targetLecs = cramState.lectureFilter === "all"
    ? LECTURES
    : LECTURES.filter(l => String(l.id) === cramState.lectureFilter);

  return `
    ${renderTopBar(true, "الرئيسية")}

    <div class="no-print" style="display:flex; align-items:flex-end; justify-content:space-between; gap:10px; flex-wrap:wrap; margin-bottom:14px;">
      <div>
        <h1 style="font-size:1.25rem; font-weight:900; margin-bottom:2px;">ورقة الحفظ السريع — كل الـ 100 سؤال في 100 سطر</h1>
        <p style="font-size:0.82rem; color:var(--ink-muted);">مثالية للمراجعة النهائية قبل الامتحان — شغّل «إخفاء الإجابات» واختبر نفسك في كل سطر بالضغط عليه!</p>
      </div>
      <div style="display:flex; gap:8px; flex-wrap:wrap;">
        <button class="btn ${cramState.hideAnswers ? "btn-primary" : "btn-secondary"} btn-sm"
          onclick="cramState.hideAnswers=!cramState.hideAnswers; cramState.revealed={}; render();">
          ${cramState.hideAnswers ? ICONS.eyeOff : ICONS.eye}
          <span>${cramState.hideAnswers ? "إظهار كل الإجابات" : "إخفاء الإجابات للتسميع"}</span>
        </button>
        <button class="btn btn-secondary btn-sm" onclick="window.print()">
          ${ICONS.printer}
          <span>طباعة / PDF</span>
        </button>
      </div>
    </div>

    <div class="chips-scroll no-print">
      <button class="chip ${cramState.lectureFilter === "all" ? "active" : ""}" onclick="cramState.lectureFilter='all'; render();">كل المحاضرات (100)</button>
      ${LECTURES.map(l => `
        <button class="chip ${cramState.lectureFilter === String(l.id) ? "active" : ""}" onclick="cramState.lectureFilter='${l.id}'; render();">م${l.id}: ${esc(l.ar)}</button>
      `).join("")}
    </div>

    ${targetLecs.map(lec => {
      const lqs = getQuestionsByLecture(lec.id);
      return `
        <section class="cram-lec-block">
          <div class="cram-lec-head">
            <strong style="font-size:0.9rem;">${lec.id}. ${esc(lec.ar)}</strong>
            <span class="ltr-inline" style="font-size:0.78rem; color:var(--ink-muted); font-weight:700;">${esc(lec.en)} (${lqs.length})</span>
          </div>
          ${lqs.map(q => {
            const show = !cramState.hideAnswers || !!cramState.revealed[q.id];
            const isFalse = q.type === "tf" && q.ans === "False";
            return `
              <div class="cram-row ${cramState.hideAnswers ? "clickable" : ""}"
                ${cramState.hideAnswers ? `onclick="cramState.revealed[${q.id}]=!cramState.revealed[${q.id}]; render();"` : ""}>
                <span class="cram-id tabular">Q${q.id}</span>
                <div class="cram-content">
                  <span class="cram-left">${esc(q.cueLeft)}</span>
                  ${show
                    ? `<span class="cram-right ${isFalse ? "is-false" : ""}">${esc(q.cueRight)}</span>`
                    : `<span class="cram-right masked">اضغط لإظهار الإجابة</span>`
                  }
                </div>
              </div>
            `;
          }).join("")}
        </section>
      `;
    }).join("")}
  `;
}

function renderSettingsModal() {
  const masteredCount = Object.keys(save.mastered).length;
  const acc = save.stats.answered > 0 ? Math.round((save.stats.correct / save.stats.answered) * 100) : 0;
  return `
    <div class="modal-backdrop" onclick="if(event.target===this){settingsOpen=false; render();}">
      <div class="modal-panel">
        <div class="modal-head">
          <div style="font-weight:800; font-size:1rem;">الإعدادات وإحصائيات الحفظ</div>
          <button class="icon-btn" onclick="settingsOpen=false; render();">${ICONS.x}</button>
        </div>

        <div class="mini-stats tabular" style="margin:6px 0 16px; max-width:none;">
          <div class="mini-stat">
            <div class="mini-stat-val" dir="ltr" style="color:var(--primary);">${masteredCount} / 100</div>
            <div class="mini-stat-lbl">محفوظ</div>
          </div>
          <div class="mini-stat">
            <div class="mini-stat-val" style="color:var(--success);">${acc}%</div>
            <div class="mini-stat-lbl">دقة إجاباتك</div>
          </div>
          <div class="mini-stat">
            <div class="mini-stat-val">${save.stats.answered}</div>
            <div class="mini-stat-lbl">مرات الحل</div>
          </div>
        </div>

        <div class="toggle-row">
          <span>المؤثرات الصوتية</span>
          <button class="chip ${save.sound ? "active" : ""}" onclick="toggleSound()">${save.sound ? "مفعّلة" : "صامت"}</button>
        </div>
        <div class="toggle-row">
          <span>تظليل الكلمات المفتاحية أثناء التدريب</span>
          <button class="chip ${save.showKeywords ? "active" : ""}" onclick="toggleKeywords()">${save.showKeywords ? "مفعّل" : "متوقف"}</button>
        </div>
        <div class="toggle-row">
          <span>الوضع الداكن / الفاتح</span>
          <button class="chip" onclick="toggleTheme()">${isDarkNow() ? "داكن" : "فاتح"}</button>
        </div>

        <div style="margin-top:14px; padding-top:14px; border-top:1px solid var(--border); display:flex; justify-content:space-between; gap:10px;">
          <button class="btn btn-danger btn-sm" onclick="resetAllProgress()">تصفير كل التقدم</button>
          <button class="btn btn-secondary btn-sm" onclick="settingsOpen=false; render();">إغلاق</button>
        </div>
      </div>
    </div>
  `;
}

// ---------- Main Render ----------
function render() {
  const root = document.getElementById("app");
  if (!root) return;
  let html = "";
  if (view === "home") html = renderHome();
  else if (view === "lecture-prep") html = renderLecturePrep();
  else if (view === "quiz") html = renderQuiz();
  else if (view === "summary") html = renderSummary();
  else if (view === "flashcards") html = renderFlashcards();
  else if (view === "match") html = renderMatchGame();
  else if (view === "exam-setup") html = renderExamSetup();
  else if (view === "bank") html = renderBank();
  else if (view === "cram") html = renderCram();

  if (settingsOpen) html += renderSettingsModal();
  root.innerHTML = html;
}

render();
