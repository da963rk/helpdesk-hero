// Helpdesk Hero — standalone static version for the public GitHub package.
// Concept, direction and testing: Kenan Alessa.
// Implementation with AI assistance (Muse / "Nori"), stated openly.
// No audio files are shipped (licensing); pronunciation uses the device
// speechSynthesis voices when available. Progress stays in this browser.

const state = {
  xp: Number(localStorage.getItem("hh-xp") || 0),
  questions: [],
  glossary: [],
  current: null,
};

const $ = (s) => document.querySelector(s);
// ---------- language selector (Deutsch / English / العربية) ----------
// Always visible in the header. Choice is saved in localStorage and
// restored on reload. Arabic switches the whole UI to RTL. Learning
// content adapts: explanations are shown in the chosen UI language
// first (Arabic explanations stay available in every language).
const STRINGS = {
  de: {
    subtitle: "IT · Fachdeutsch · Technical English — mit arabischen Erklärungen",
    navQuiz: "🎫 Tickets & Fragen", navGlossary: "📖 Glossar",
    navTerminal: "⌨️ Terminal-Training", navAbout: "ℹ️ Über das Projekt",
    loading: "Lade Inhalte …",
    glossarySearch: "Begriff suchen — Deutsch, English, عربي …",
    terminalPlaceholder: "Befehl eingeben, z. B. help",
    terminalHint: "Sichere Simulation: Es wird nichts auf deinem Gerät verändert. Geprüft wird der Systemzustand, nicht ein exakter Text.",
    aboutTitle: "Über Helpdesk Hero",
    aboutBody: "Helpdesk Hero ist ein Lernspiel für arabischsprachige Menschen, die sich in Deutschland auf eine Ausbildung als Fachinformatiker/in (Systemintegration) vorbereiten: Helpdesk-Tickets, IT-Grundlagen, Fachdeutsch, technisches Englisch, ein Story-Modus über zwei Wochen, Mini-Spiele und Terminal-Training.",
    aboutOrigin: "Entstehung: Idee, Richtung und Tests von Kenan Alessa. Die technische Umsetzung entstand mit KI-Unterstützung (Muse / „Nori“). Das wird hier offen gesagt, damit das Projekt nicht als handgeschriebener Code dargestellt wird.",
    aboutAudio: "Aussprache: Dieses Repository enthält keine Audiodateien (Lizenzgründe). Die App nutzt die Sprachausgabe des Geräts, wenn eine deutsche oder englische Stimme vorhanden ist.",
    aboutLang: "Sprache: Oben kannst du jederzeit zwischen Deutsch, English und العربية wechseln. Die Auswahl wird gespeichert und bleibt nach dem Neuladen erhalten.",
    footer: "Konzept & Tests: Kenan Alessa · Umsetzung mit KI-Unterstützung · Keine Lizenz gewählt — siehe README",
    noQuestions: "Keine Fragen geladen. Starte die Seite über einen Webserver (siehe README), damit data/content.json geladen werden kann.",
    correct: "✅ Richtig! +10 XP", wrong: "❌ Nicht ganz.", next: "Nächste Frage →",
    noHits: "Keine Treffer.",
    termWelcome: "Helpdesk Hero Terminal-Training — sichere Simulation. Tippe help.",
    termDone: "🎉 Alle Aufgaben geschafft! Sandbox: Tippe help für alle Befehle.",
    termTaskDone: "✅ Aufgabe geschafft! +15 XP",
    tasks: [
      "Aufgabe 1: Zeige, in welchem Verzeichnis du bist. (Tipp: pwd)",
      "Aufgabe 2: Liste alle Dateien im aktuellen Verzeichnis. (Tipp: ls)",
      "Aufgabe 3: Lies die Datei notizen.txt. (Tipp: cat)",
      "Aufgabe 4: Die Datei dokumente/passwoerter.txt ist für alle lesbar. Schränke die Rechte ein, z. B. chmod 600.",
      "Aufgabe 5: Erstelle eine Sicherungskopie: cp notizen.txt backup/notizen.txt",
    ],
  },
  en: {
    subtitle: "IT · Professional German · Technical English — with Arabic explanations",
    navQuiz: "🎫 Tickets & Questions", navGlossary: "📖 Glossary",
    navTerminal: "⌨️ Terminal Training", navAbout: "ℹ️ About the project",
    loading: "Loading content …",
    glossarySearch: "Search a term — Deutsch, English, عربي …",
    terminalPlaceholder: "Type a command, e.g. help",
    terminalHint: "Safe simulation: nothing on your device is changed. The system state is checked, not one exact text.",
    aboutTitle: "About Helpdesk Hero",
    aboutBody: "Helpdesk Hero is a learning game for Arabic speakers in Germany preparing for an IT apprenticeship (Fachinformatiker, system integration): helpdesk tickets, IT basics, professional German, technical English, a two-week story mode, mini-games and terminal training.",
    aboutOrigin: "Origin: idea, direction and testing by Kenan Alessa. The technical implementation was built with AI assistance (Muse / “Nori”). This is stated openly so the project is not presented as hand-written code.",
    aboutAudio: "Pronunciation: this repository contains no audio files (licensing reasons). The app uses the device's speech output when a German or English voice is available.",
    aboutLang: "Language: switch between Deutsch, English and العربية at the top at any time. Your choice is saved and stays after reloading.",
    footer: "Concept & testing: Kenan Alessa · Built with AI assistance · No licence chosen — see README",
    noQuestions: "No questions loaded. Serve the page through a web server (see README) so data/content.json can load.",
    correct: "✅ Correct! +10 XP", wrong: "❌ Not quite.", next: "Next question →",
    noHits: "No matches.",
    termWelcome: "Helpdesk Hero Terminal Training — safe simulation. Type help.",
    termDone: "🎉 All tasks done! Sandbox: type help for all commands.",
    termTaskDone: "✅ Task done! +15 XP",
    tasks: [
      "Task 1: Show which directory you are in. (Hint: pwd)",
      "Task 2: List all files in the current directory. (Hint: ls)",
      "Task 3: Read the file notizen.txt. (Hint: cat)",
      "Task 4: dokumente/passwoerter.txt is readable by everyone. Restrict its permissions, e.g. chmod 600.",
      "Task 5: Make a backup copy: cp notizen.txt backup/notizen.txt",
    ],
  },
  ar: {
    subtitle: "تقنية المعلومات · ألمانية مهنية · إنجليزية تقنية — مع شروحات بالعربية",
    navQuiz: "🎫 التذاكر والأسئلة", navGlossary: "📖 المعجم",
    navTerminal: "⌨️ تدريب الطرفية", navAbout: "ℹ️ عن المشروع",
    loading: "جارٍ تحميل المحتوى …",
    glossarySearch: "ابحث عن مصطلح — Deutsch, English, عربي …",
    terminalPlaceholder: "اكتب أمراً، مثلاً help",
    terminalHint: "محاكاة آمنة: لا يتغير شيء على جهازك. يتم التحقق من حالة النظام وليس من نص واحد محدد.",
    aboutTitle: "عن Helpdesk Hero",
    aboutBody: "Helpdesk Hero لعبة تعليمية للناطقين بالعربية في ألمانيا الذين يستعدون لتدريب مهني في تقنية المعلومات (Fachinformatiker، تكامل الأنظمة): تذاكر دعم فني، أساسيات تقنية المعلومات، ألمانية مهنية، إنجليزية تقنية، طور قصة من أسبوعين، ألعاب مصغرة وتدريب طرفية.",
    aboutOrigin: "النشأة: الفكرة والتوجيه والاختبار من كنان العيسى. التنفيذ التقني تم بمساعدة ذكاء اصطناعي (Muse / «Nori»). يُذكر هذا بصراحة حتى لا يُقدَّم المشروع ككود مكتوب يدوياً.",
    aboutAudio: "النطق: هذا المستودع لا يحتوي ملفات صوتية (أسباب ترخيص). تستخدم اللعبة نطق الجهاز عند توفر صوت ألماني أو إنجليزي.",
    aboutLang: "اللغة: يمكنك التبديل في الأعلى في أي وقت بين Deutsch وEnglish والعربية. اختيارك يُحفظ ويبقى بعد إعادة التحميل.",
    footer: "الفكرة والاختبار: كنان العيسى · التنفيذ بمساعدة ذكاء اصطناعي · لم يُختَر ترخيص — انظر README",
    noQuestions: "لم تُحمَّل أسئلة. شغّل الصفحة عبر خادم ويب (انظر README) حتى يتم تحميل data/content.json.",
    correct: "✅ صحيح! +10 XP", wrong: "❌ ليس تماماً.", next: "السؤال التالي ←",
    noHits: "لا نتائج.",
    termWelcome: "تدريب طرفية Helpdesk Hero — محاكاة آمنة. اكتب help.",
    termDone: "🎉 أنجزت كل المهام! وضع حر: اكتب help لعرض كل الأوامر.",
    termTaskDone: "✅ أنجزت المهمة! +15 XP",
    tasks: [
      "المهمة 1: اعرض المجلد الذي أنت فيه. (تلميح: pwd)",
      "المهمة 2: اعرض كل الملفات في المجلد الحالي. (تلميح: ls)",
      "المهمة 3: اقرأ ملف notizen.txt. (تلميح: cat)",
      "المهمة 4: ملف dokumente/passwoerter.txt مقروء من الجميع. قيّد صلاحياته، مثلاً chmod 600.",
      "المهمة 5: أنشئ نسخة احتياطية: cp notizen.txt backup/notizen.txt",
    ],
  },
};
let lang = localStorage.getItem("hh-lang") || "de";
if (!STRINGS[lang]) lang = "de";
const t = () => STRINGS[lang];

function applyLang(next) {
  lang = STRINGS[next] ? next : "de";
  localStorage.setItem("hh-lang", lang);
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const v = t()[el.dataset.i18n];
    if (v) el.textContent = v;
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const v = t()[el.dataset.i18nPlaceholder];
    if (v) el.placeholder = v;
  });
  document.querySelectorAll(".lang-switch button").forEach((b) =>
    b.classList.toggle("active", b.dataset.lang === lang));
  if (typeof showTask === "function") showTask();
  if (typeof renderGlossary === "function")
    renderGlossary(document.getElementById("glossary-search")?.value || "");
}
document.querySelectorAll(".lang-switch button").forEach((b) =>
  b.addEventListener("click", () => applyLang(b.dataset.lang)));



function saveXp() {
  localStorage.setItem("hh-xp", String(state.xp));
  $("#xp").textContent = `XP: ${state.xp}`;
}

function speak(text, lang) {
  if (!("speechSynthesis" in window)) return;
  const voices = speechSynthesis.getVoices();
  const voice = voices.find((v) => v.lang && v.lang.toLowerCase().startsWith(lang));
  if (!voice) return; // Never read German/English with a wrong-language voice.
  const u = new SpeechSynthesisUtterance(text);
  u.voice = voice;
  u.lang = voice.lang;
  u.rate = 0.9;
  speechSynthesis.cancel();
  speechSynthesis.speak(u);
}

// ---------- navigation ----------
document.querySelectorAll("nav button").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("nav button").forEach((b) => b.classList.toggle("active", b === btn));
    ["quiz", "glossary", "terminal", "about"].forEach((v) => {
      document.getElementById(`view-${v}`).hidden = v !== btn.dataset.view;
    });
  });
});

// ---------- quiz ----------
function nextQuestion() {
  const box = $("#quiz-box");
  if (!state.questions.length) {
    box.innerHTML = `<div class="card"><p>${t().noQuestions}</p></div>`;
    return;
  }
  state.current = state.questions[Math.floor(Math.random() * state.questions.length)];
  const q = state.current;
  const options = q.options
    .map((o, i) => `<button class="option" data-i="${i}">${o}</button>`)
    .join("");
  box.innerHTML = `<div class="card">
      <div class="category">${q.category || "Ticket"}</div>
      <h2>${q.message || q.question || ""}</h2>
      ${q.from ? `<p class="from">${q.from}</p>` : ""}
      ${q.taskAr ? `<p dir="rtl" lang="ar">${q.taskAr}</p>` : ""}
      <div class="options">${options}</div>
      <div class="explain" hidden></div>
    </div>`;
  box.querySelectorAll(".option").forEach((btn) => {
    btn.addEventListener("click", () => answer(Number(btn.dataset.i), btn));
  });
}

function answer(i, btn) {
  const q = state.current;
  const correct = i === (q.correctIndex ?? q.answerIndex);
  document.querySelectorAll(".option").forEach((b, j) => {
    b.disabled = true;
    if (j === (q.correctIndex ?? q.answerIndex)) b.classList.add("correct");
  });
  if (!correct) btn.classList.add("wrong");
  if (correct) { state.xp += 10; saveXp(); }
  const ex = document.querySelector(".explain");
  ex.hidden = false;
  ex.innerHTML = `<p>${correct ? t().correct : t().wrong}</p>
    ${lang === "ar"
      ? `${q.explanationAr ? `<p dir="rtl" lang="ar">${q.explanationAr}</p>` : ""}${q.explanationDe ? `<p>${q.explanationDe}</p>` : ""}`
      : `${q.explanationDe ? `<p>${q.explanationDe}</p>` : ""}${q.explanationAr ? `<p dir="rtl" lang="ar">${q.explanationAr}</p>` : ""}`}
    <button class="next" id="next-q">${t().next}</button>`;
  $("#next-q").addEventListener("click", nextQuestion);
}

// ---------- glossary ----------
function renderGlossary(filter = "") {
  const list = $("#glossary-list");
  const f = filter.trim().toLowerCase();
  const rows = state.glossary
    .filter((t) => !f || [t.de, t.en, t.ar, t.term, t.meaningAr].some((x) => (x || "").toLowerCase().includes(f)))
    .slice(0, 200)
    .map((t) => {
      const term = t.term || t.de || t.en || "";
      const termLang = t.lang || (t.de ? "de" : "en");
      const meaning = t.meaningAr || t.ar || "";
      return `<div class="term">
        <span><strong>${term}</strong> <em>(${termLang})</em> · <span lang="ar">${meaning}</span></span>
        <span><button title="Anhören / Listen" data-say="${term}" data-lang="${termLang}">🔊</button></span>
      </div>`;
    })
    .join("");
  list.innerHTML = rows || `<p>${t().noHits}</p>`;
  list.querySelectorAll("button[data-say]").forEach((b) =>
    b.addEventListener("click", () => speak(b.dataset.say, b.dataset.lang)));
}
$("#glossary-search").addEventListener("input", (e) => renderGlossary(e.target.value));

// ---------- terminal training (safe simulation) ----------
const sim = {
  cwd: "/home/hero",
  files: {
    "/home/hero": ["dokumente", "notizen.txt", "backup"],
    "/home/hero/dokumente": ["bericht.txt", "passwoerter.txt"],
    "/home/hero/backup": [],
  },
  contents: {
    "notizen.txt": "WLAN-Passwort steht im Router-Menü. Backup jeden Freitag!",
    "bericht.txt": "Serverausfall am Freitag, 14:02 Uhr. Ursache: volle Festplatte.",
    "passwoerter.txt": "(Datei mit zu offenen Rechten — Aufgabe: Rechte einschränken!)",
  },
  perms: { "passwoerter.txt": "644" },
  taskIndex: 0,
};
const tasks = [
  { check: (c) => c === "pwd" },
  { check: (c) => c === "ls" || c.startsWith("ls ") },
  { check: (c) => c === "cat notizen.txt" },
  { check: () => sim.perms["passwoerter.txt"] === "600" },
  { check: () => sim.files["/home/hero/backup"].includes("notizen.txt") },
];
function termPrint(line) {
  const out = $("#terminal-out");
  out.textContent += line + "\n";
  out.scrollTop = out.scrollHeight;
}
function showTask() {
  const task = tasks[sim.taskIndex];
  $("#terminal-task").textContent = task ? t().tasks[sim.taskIndex] : t().termDone;
}
function runCommand(raw) {
  const cmd = raw.trim();
  termPrint(`hero@helpdesk:~$ ${cmd}`);
  const [name, ...args] = cmd.split(/\s+/);
  if (name === "help") termPrint("Befehle: pwd, ls, cd <ordner>, cat <datei>, cp <quelle> <ziel>, chmod <rechte> <datei>, clear, help");
  else if (name === "pwd") termPrint(sim.cwd);
  else if (name === "ls") termPrint((sim.files[sim.cwd] || []).join("  ") || "(leer)");
  else if (name === "cd") {
    const target = args[0] === ".." ? "/home/hero" : `${sim.cwd}/${args[0]}`;
    if (sim.files[target]) { sim.cwd = target; termPrint(sim.cwd); }
    else termPrint(`cd: ${args[0]}: Kein solches Verzeichnis`);
  } else if (name === "cat") {
    const f = (args[0] || "").split("/").pop();
    termPrint(sim.contents[f] || `cat: ${args[0]}: Datei nicht gefunden`);
  } else if (name === "cp") {
    const src = (args[0] || "").split("/").pop();
    const dstDir = (args[1] || "").includes("backup") ? "/home/hero/backup" : sim.cwd;
    if (sim.contents[src]) { sim.files[dstDir].push(src); termPrint("Kopiert."); }
    else termPrint(`cp: ${args[0]}: Datei nicht gefunden`);
  } else if (name === "chmod") {
    const f = (args[1] || "").split("/").pop();
    if (f in sim.perms && /^[0-7]{3}$/.test(args[0] || "")) { sim.perms[f] = args[0]; termPrint(`Rechte von ${f}: ${args[0]}`); }
    else termPrint("chmod: Verwendung: chmod 600 <datei>");
  } else if (name === "clear") $("#terminal-out").textContent = "";
  else if (cmd) termPrint(`${name}: Befehl nicht gefunden. Tippe help.`);
  const task = tasks[sim.taskIndex];
  if (task && task.check(cmd)) {
    state.xp += 15; saveXp();
    termPrint(t().termTaskDone);
    sim.taskIndex += 1;
    showTask();
  }
}
$("#terminal-form").addEventListener("submit", (e) => {
  e.preventDefault();
  runCommand($("#terminal-in").value);
  $("#terminal-in").value = "";
});

// ---------- load content ----------
async function load() {
  applyLang(lang);
  saveXp();
  showTask();
  termPrint(t().termWelcome);
  try {
    const res = await fetch("data/content.json");
    if (!res.ok) throw new Error(res.status);
    const data = await res.json();
    state.questions = data.questions || [];
    state.glossary = data.glossary || [];
  } catch {
    state.questions = [];
    state.glossary = [];
  }
  nextQuestion();
  renderGlossary();
}
load();
