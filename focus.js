const TASKS_KEY = "daymark.tasks.v1";
const THEME_KEY = "daymark.theme.v1";
const FOCUS_KEY = "daymark.focus.v1";
const COMPLETION_NOTICE_KEY = "daymark.justCompleted.v1";
const taskId = new URLSearchParams(window.location.search).get("task");
const focusContent = document.querySelector(".focus-content");
const focusError = document.getElementById("focusError");
const timerClock = document.getElementById("timerClock");
const timerFace = document.getElementById("timerFace");
const focusStatus = document.getElementById("focusStatus");
const startPauseButton = document.getElementById("startPause");
const endSessionButton = document.getElementById("endSession");
const durationPicker = document.getElementById("durationPicker");
const customMinutes = document.getElementById("customMinutes");
const completionScreen = document.getElementById("completionScreen");
const themeToggle = document.getElementById("themeToggle");
let tasks = loadTasks();
let task = tasks.find((item) => item.id === taskId) || null;
let session = loadSession();
let timerInterval = null;
let celebrationTimeout = null;

function loadTasks() {
  try {
    const stored = JSON.parse(localStorage.getItem(TASKS_KEY) || "[]");
    return Array.isArray(stored) ? stored.filter((item) => item && typeof item.id === "string" && typeof item.text === "string") : [];
  } catch { return []; }
}
function loadSession() {
  try {
    const value = JSON.parse(localStorage.getItem(FOCUS_KEY) || "null");
    if (!value || typeof value.taskId !== "string" || !Number.isInteger(value.durationMinutes) || !Number.isInteger(value.remainingSeconds)) return null;
    if (!["idle", "running", "paused", "complete"].includes(value.status)) return null;
    return value;
  } catch { return null; }
}
function saveSession() {
  if (!session) return;
  try { localStorage.setItem(FOCUS_KEY, JSON.stringify(session)); } catch {}
}
function formatClock(total) {
  const safe = Math.max(0, Math.floor(total));
  return `${String(Math.floor(safe / 60)).padStart(2, "0")}:${String(safe % 60).padStart(2, "0")}`;
}
function paintTheme(theme, persist = true) {
  const dark = theme === "dark";
  document.documentElement.dataset.theme = dark ? "dark" : "light";
  themeToggle.setAttribute("aria-pressed", String(dark));
  themeToggle.setAttribute("aria-label", `Switch to ${dark ? "light" : "dark"} mode`);
  document.getElementById("themeLabel").textContent = `${dark ? "Light" : "Dark"} mode`;
  themeToggle.querySelector("path").setAttribute("d", dark
    ? "M12 3v2m0 14v2m-9-9h2m14 0h2M5.64 5.64l1.42 1.42m9.88 9.88 1.42 1.42m0-12.72-1.42 1.42m-9.88 9.88-1.42-1.42M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z"
    : "M20.3 15.2A8.5 8.5 0 0 1 8.8 3.7 8.5 8.5 0 1 0 20.3 15.2Z");
  document.querySelector('meta[name="theme-color"]').content = dark ? "#191d19" : "#f6f5ef";
  if (persist) { try { localStorage.setItem(THEME_KEY, dark ? "dark" : "light"); } catch {} }
}
function showError(title, copy, link = "./") {
  focusContent.hidden = true;
  focusError.hidden = false;
  document.getElementById("errorTitle").textContent = title;
  document.getElementById("errorCopy").textContent = copy;
  document.getElementById("errorLink").href = link;
}
function setDuration(minutes) {
  if (!Number.isInteger(minutes) || minutes < 1 || minutes > 180 || !session || ["running", "paused"].includes(session.status)) return;
  session.durationMinutes = minutes;
  session.remainingSeconds = minutes * 60;
  session.status = "idle";
  session.endTime = null;
  saveSession();
  renderTimer();
}
function renderDurationOptions() {
  const locked = ["running", "paused"].includes(session.status);
  durationPicker.querySelectorAll(".duration-option").forEach((button) => {
    const selected = Number(button.dataset.minutes) === session.durationMinutes;
    button.classList.toggle("is-selected", selected);
    button.setAttribute("aria-pressed", String(selected));
    button.disabled = locked;
  });
  customMinutes.value = String(session.durationMinutes);
  customMinutes.disabled = locked;
  document.getElementById("setCustom").disabled = locked;
}
function renderTimer() {
  if (!session) return;
  timerClock.textContent = formatClock(session.remainingSeconds);
  const full = Math.max(1, session.durationMinutes * 60);
  const elapsed = Math.max(0, full - session.remainingSeconds);
  const progress = Math.min(1, elapsed / full);
  timerFace.style.setProperty("--timer-progress", `${progress * 360}deg`);
  const captions = { idle: "MINUTES : SECONDS", running: "STAY WITH THIS MOMENT", paused: "SESSION PAUSED", complete: "SESSION COMPLETE" };
  document.getElementById("timerCaption").textContent = captions[session.status] || captions.idle;
  const statuses = {
    idle: "Choose a session length to begin.",
    running: "You’re doing just fine. Keep going, one breath at a time.",
    paused: "Paused. Take a breath, then return when you’re ready.",
    complete: "Your focus session is complete. Your task is checked off.",
  };
  focusStatus.textContent = statuses[session.status] || statuses.idle;
  startPauseButton.textContent = session.status === "running" ? "Pause session" : session.status === "paused" ? "Resume focus" : "Start focus";
  startPauseButton.disabled = session.status === "complete";
  endSessionButton.hidden = !["running", "paused"].includes(session.status);
  renderDurationOptions();
}
function startTimer() {
  if (!session || session.status === "complete") return;
  if (session.status === "paused") {
    session.endTime = Date.now() + session.remainingSeconds * 1000;
  } else {
    session.remainingSeconds = session.durationMinutes * 60;
    session.endTime = Date.now() + session.remainingSeconds * 1000;
  }
  session.status = "running";
  saveSession(); renderTimer();
  clearInterval(timerInterval); timerInterval = window.setInterval(tick, 250);
}
function pauseTimer() {
  if (!session || session.status !== "running") return;
  session.remainingSeconds = Math.max(0, Math.ceil((session.endTime - Date.now()) / 1000));
  if (!session.remainingSeconds) { finishSession(); return; }
  session.status = "paused"; session.endTime = null;
  clearInterval(timerInterval); timerInterval = null; saveSession(); renderTimer();
}
function tick() {
  if (!session || session.status !== "running") return;
  const remaining = Math.max(0, Math.ceil((session.endTime - Date.now()) / 1000));
  if (remaining !== session.remainingSeconds) {
    session.remainingSeconds = remaining;
    saveSession(); renderTimer();
  }
  if (remaining <= 0) finishSession();
}
function finishSession() {
  if (!session || session.status === "complete") return;
  clearInterval(timerInterval); timerInterval = null;
  session.remainingSeconds = 0; session.endTime = null; session.status = "complete";
  const storedTasks = loadTasks();
  const completedTask = storedTasks.find((item) => item.id === session.taskId);
  if (completedTask) {
    completedTask.completed = true;
    try { localStorage.setItem(TASKS_KEY, JSON.stringify(storedTasks)); } catch {}
    tasks = storedTasks; task = completedTask;
    try { localStorage.setItem(COMPLETION_NOTICE_KEY, JSON.stringify({ taskId: task.id, at: Date.now() })); } catch {}
  }
  saveSession(); renderTimer(); showCelebration();
}
function launchConfetti() {
  const layer = document.getElementById("focusConfetti");
  if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
  layer.replaceChildren();
  const colors = ["var(--green)", "var(--clay)", "var(--green-pale)", "var(--ink)"];
  for (let index = 0; index < 66; index += 1) {
    const piece = document.createElement("span"); piece.className = "focus-confetti-piece";
    piece.style.setProperty("--x", `${Math.random() * 100}%`);
    piece.style.setProperty("--w", `${5 + Math.round(Math.random() * 6)}px`);
    piece.style.setProperty("--drift", `${Math.round(Math.random() * 180 - 90)}px`);
    piece.style.setProperty("--delay", `${(Math.random() * .4).toFixed(2)}s`);
    piece.style.setProperty("--duration", `${(2.1 + Math.random() * 1.4).toFixed(2)}s`);
    piece.style.setProperty("--piece-color", colors[index % colors.length]);
    layer.append(piece);
  }
  clearTimeout(celebrationTimeout);
  celebrationTimeout = window.setTimeout(() => layer.replaceChildren(), 4000);
}
function showCelebration() {
  const name = window.DoviaProfile?.getName() || "";
  document.getElementById("completionCheer").textContent = name ? `برافو يا ${name}!` : "برافو!";
  document.getElementById("completionMessage").textContent = "You showed up for yourself. That matters. Take a moment to feel proud.";
  document.getElementById("completionTask").textContent = task ? `Task completed: “${task.text}”` : "Your task is complete.";
  completionScreen.hidden = false;
  launchConfetti();
  completionScreen.querySelector(".completion-return").focus({ preventScroll: true });
}
function endSession() {
  if (!session) return;
  clearInterval(timerInterval); timerInterval = null;
  session.status = "idle"; session.remainingSeconds = session.durationMinutes * 60; session.endTime = null;
  saveSession(); renderTimer();
}

if (!taskId) {
  showError("Choose a task to focus on.", "Return to your planner and open a focus session from one of your tasks.");
} else if (!task) {
  showError("We couldn’t find that task.", "It may have been removed. Head back to your planner and choose another task.");
} else if (task.completed && !(session?.taskId === taskId && session.status === "complete")) {
  showError("That task is already complete.", "Wonderful work. Choose another task whenever you’re ready.");
} else {
  document.getElementById("focusTask").textContent = task.text;
  const activeOther = session && session.taskId !== taskId && ["running", "paused"].includes(session.status);
  if (activeOther) {
    const other = tasks.find((item) => item.id === session.taskId);
    showError("You already have a focus session open.", `Finish or pause “${other?.text || "your current task"}” first, then start another session.`, `focus.html?task=${encodeURIComponent(session.taskId)}`);
    document.getElementById("errorLink").textContent = "Return to active focus session";
  } else {
    if (!session || session.taskId !== taskId) session = { taskId, durationMinutes: 25, remainingSeconds: 25 * 60, status: "idle", endTime: null };
    if (session.status === "running") {
      session.remainingSeconds = Math.max(0, Math.ceil((session.endTime - Date.now()) / 1000));
      if (session.remainingSeconds === 0) finishSession();
      else { saveSession(); timerInterval = window.setInterval(tick, 250); }
    }
    if (session.status === "complete") showCelebration();
    renderTimer();
  }
}

durationPicker.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-minutes]");
  if (button) setDuration(Number(button.dataset.minutes));
});
document.getElementById("setCustom").addEventListener("click", () => {
  const value = Number(customMinutes.value);
  if (!customMinutes.reportValidity()) return;
  if (!Number.isInteger(value) || value < 1 || value > 180) { customMinutes.setCustomValidity("Choose a duration from 1 to 180 minutes."); customMinutes.reportValidity(); customMinutes.setCustomValidity(""); return; }
  setDuration(value);
});
customMinutes.addEventListener("input", () => customMinutes.setCustomValidity(""));
startPauseButton.addEventListener("click", () => session?.status === "running" ? pauseTimer() : startTimer());
endSessionButton.addEventListener("click", endSession);
themeToggle.addEventListener("click", () => paintTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark"));
let savedTheme = "light"; try { savedTheme = localStorage.getItem(THEME_KEY) || document.documentElement.dataset.theme || "light"; } catch {}
paintTheme(savedTheme, false);
window.addEventListener("pagehide", () => { if (session?.status === "running") saveSession(); });
window.addEventListener("storage", (event) => {
  if (event.key === TASKS_KEY && taskId) {
    tasks = loadTasks(); task = tasks.find((item) => item.id === taskId) || null;
    if (!task || task.completed) { clearInterval(timerInterval); timerInterval = null; showError("This task is already complete.", "Your planner has been updated. Choose another task whenever you’re ready."); }
  }
});
