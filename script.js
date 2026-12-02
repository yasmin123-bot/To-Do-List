const STORAGE_KEY = "daymark.tasks.v1";
const FOCUS_KEY = "daymark.focus.v1";
const COMPLETION_NOTICE_KEY = "daymark.justCompleted.v1";

const today = new Date();
const todayKey = toDateKey(today);
const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const emptyState = document.getElementById("emptyState");
const emptyTitle = document.getElementById("emptyTitle");
const emptyCopy = document.getElementById("emptyCopy");
const clearCompletedButton = document.getElementById("clearCompleted");
const calendarGrid = document.getElementById("calendarGrid");
const filterButtons = [...document.querySelectorAll("[data-filter]")];
let activeFilter = "all";
let selectedDate = todayKey;
let currentMonth = new Date(today.getFullYear(), today.getMonth(), 1);
let tasks = loadTasks();
let toastTimeout = null;
let confettiTimeout = null;

function toDateKey(date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}
function fromDateKey(key) {
  const [year, month, day] = key.split("-").map(Number);
  return new Date(year, month - 1, day);
}
function isDateKey(value) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  return toDateKey(fromDateKey(value)) === value;
}
function formatDate(key, options) {
  return new Intl.DateTimeFormat(window.DoviaPrefs?.locale?.() || "en", options).format(fromDateKey(key));
}
function loadTasks() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    if (!Array.isArray(saved)) return [];
    return saved.filter((task) => task && typeof task.id === "string" && typeof task.text === "string")
      .map((task) => ({ id: task.id, text: task.text.slice(0, 160), completed: Boolean(task.completed), date: isDateKey(task.date) ? task.date : todayKey }));
  } catch { return []; }
}
function saveTasks() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks)); }
  catch { document.querySelector(".saved-label").textContent = "Storage unavailable"; }
}
function makeIcon(pathMarkup) {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 24 24"); svg.setAttribute("fill", "none"); svg.setAttribute("aria-hidden", "true");
  const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
  path.setAttribute("d", pathMarkup); path.setAttribute("stroke", "currentColor"); path.setAttribute("stroke-width", "2");
  path.setAttribute("stroke-linecap", "round"); path.setAttribute("stroke-linejoin", "round"); svg.append(path);
  return svg;
}
function readFocusSession() {
  try {
    const value = JSON.parse(localStorage.getItem(FOCUS_KEY) || "null");
    return value && typeof value.taskId === "string" ? value : null;
  } catch { return null; }
}
function clearFocusFor(taskId) {
  const session = readFocusSession();
  if (session?.taskId === taskId) {
    try { localStorage.removeItem(FOCUS_KEY); } catch {}
  }
}
function renderCalendar() {
  document.getElementById("monthLabel").textContent = new Intl.DateTimeFormat(window.DoviaPrefs?.locale?.() || "en", { month: "long", year: "numeric" }).format(currentMonth);
  const taskCounts = new Map();
  for (const task of tasks) taskCounts.set(task.date, (taskCounts.get(task.date) || 0) + 1);
  const first = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), 1);
  const offset = (first.getDay() + 6) % 7;
  const start = new Date(first); start.setDate(start.getDate() - offset);
  calendarGrid.replaceChildren();
  for (let index = 0; index < 42; index += 1) {
    const date = new Date(start); date.setDate(start.getDate() + index);
    const key = toDateKey(date); const current = date.getMonth() === currentMonth.getMonth();
    const todayCell = key === todayKey; const selected = key === selectedDate; const count = taskCounts.get(key) || 0;
    const button = document.createElement("button"); button.type = "button"; button.className = "calendar-day";
    if (!current) button.classList.add("is-outside-month"); if (todayCell) button.classList.add("is-today"); if (selected) button.classList.add("is-selected");
    button.dataset.calendarDate = key; button.setAttribute("aria-pressed", String(selected));
    const prefs = window.DoviaPrefs;
    const currentLanguage = prefs?.language?.() || "en";
    const parts = [formatDate(key, { weekday: "long", month: "long", day: "numeric", year: "numeric" })];
    if (todayCell) parts.push(prefs?.t?.("today") || "today");
    if (count) parts.push(`${new Intl.NumberFormat(prefs?.locale?.() || "en").format(count)} ${prefs?.t?.(count === 1 ? "task" : "tasks") || (count === 1 ? "task" : "tasks")}`);
    button.setAttribute("aria-label", parts.join(currentLanguage === "ar" ? "، " : ", "));
    const number = document.createElement("span"); number.className = "calendar-day__number"; number.textContent = String(date.getDate()); button.append(number);
    if (count) { const dot = document.createElement("span"); dot.className = "calendar-day__dot"; dot.setAttribute("aria-hidden", "true"); button.append(dot); }
    calendarGrid.append(button);
  }
  document.getElementById("selectedDateLabel").textContent = selectedDate === todayKey
    ? `today · ${formatDate(selectedDate, { month: "short", day: "numeric" })}`
    : formatDate(selectedDate, { weekday: "short", month: "short", day: "numeric" });
}
function renderTasks() {
  const dayTasks = tasks.filter((task) => task.date === selectedDate);
  const completedCount = dayTasks.filter((task) => task.completed).length;
  const activeCount = dayTasks.length - completedCount;
  const percentage = dayTasks.length ? Math.round(completedCount / dayTasks.length * 100) : 0;
  const visible = dayTasks.filter((task) => activeFilter === "active" ? !task.completed : activeFilter === "completed" ? task.completed : true);
  const selectedLabel = selectedDate === todayKey ? "Today" : formatDate(selectedDate, { weekday: "long", month: "long", day: "numeric" });
  const todayDateLabel = document.getElementById("todayDate");
  if (todayDateLabel) todayDateLabel.textContent = selectedLabel.toUpperCase();
  document.getElementById("tasksHeading").textContent = selectedDate === todayKey ? "Let’s make today count." : `Plan for ${formatDate(selectedDate, { weekday: "long", month: "short", day: "numeric" })}`;
  document.getElementById("listHeading").textContent = selectedDate === todayKey ? "Today’s tasks" : `Tasks for ${formatDate(selectedDate, { weekday: "short", month: "short", day: "numeric" })}`;
  document.getElementById("taskDateLabel").textContent = selectedDate === todayKey ? "YOUR LIST · TODAY" : `YOUR LIST · ${formatDate(selectedDate, { month: "short", day: "numeric" }).toUpperCase()}`;
  document.getElementById("totalCount").textContent = String(dayTasks.length);
  document.getElementById("taskTotalLabel").textContent = dayTasks.length === 1 ? "task" : "tasks";
  document.getElementById("allCount").textContent = String(dayTasks.length);
  document.getElementById("activeCount").textContent = String(activeCount);
  document.getElementById("completedCount").textContent = String(completedCount);
  document.getElementById("progressFill").style.width = `${percentage}%`;
  document.getElementById("progressTrack").setAttribute("aria-valuenow", String(percentage));
  document.getElementById("progressPercent").textContent = `${percentage}%`;
  document.getElementById("progressDetail").textContent = dayTasks.length ? `${completedCount} of ${dayTasks.length} ${dayTasks.length === 1 ? "task" : "tasks"} complete` : "Add a task to begin";
  document.getElementById("progressSummary").textContent = dayTasks.length ? (percentage === 100 ? "Look at you go." : activeCount === 1 ? "One last thing." : "Keep your pace.") : "A fresh start.";
  clearCompletedButton.hidden = completedCount === 0;
  const focusSession = readFocusSession();
  taskList.replaceChildren();
  for (const task of visible) {
    const entry = document.createElement("li"); entry.className = "task-entry"; entry.dataset.taskId = task.id;
    const row = document.createElement("div"); row.className = `task-row${task.completed ? " is-completed" : ""}`;
    const check = document.createElement("button"); check.type = "button"; check.className = "task-check"; check.dataset.action = "toggle";
    check.setAttribute("role", "checkbox"); check.setAttribute("aria-checked", String(task.completed));
    check.setAttribute("aria-label", `${task.completed ? "Mark as to do" : "Mark as done"}: ${task.text}`); check.append(makeIcon("m5 12 4 4L19 6"));
    const label = document.createElement(task.completed ? "span" : "a"); label.className = "task-text"; label.textContent = task.text;
    if (!task.completed) {
      label.href = `focus.html?task=${encodeURIComponent(task.id)}`;
      label.classList.add("task-text--link");
      label.setAttribute("aria-label", `Open the focus timer for ${task.text}`);
      const focus = document.createElement("button"); focus.type = "button"; focus.className = "focus-button"; focus.dataset.action = "focus";
      focus.setAttribute("aria-label", `${focusSession?.taskId === task.id && ["running", "paused"].includes(focusSession.status) ? "Return to" : "Open"} focus session for ${task.text}`);
      focus.append(makeIcon("M12 7v5l3 2m6-2a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"));
      const focusText = document.createElement("span"); focusText.textContent = focusSession?.taskId === task.id && ["running", "paused"].includes(focusSession.status) ? "Return to focus" : "Focus";
      focus.append(focusText); row.append(check, label, focus);
    } else row.append(check, label);
    const remove = document.createElement("button"); remove.type = "button"; remove.className = "delete-button"; remove.dataset.action = "delete";
    remove.setAttribute("aria-label", `Delete task: ${task.text}`); remove.append(makeIcon("M4 7h16M10 11v6m4-6v6M5.5 7l1 13h11l1-13M9 7V4h6v3"));
    row.append(remove); entry.append(row); taskList.append(entry);
  }
  const none = dayTasks.length === 0; const filtered = !none && visible.length === 0;
  emptyState.hidden = !none && !filtered; taskList.hidden = none || filtered;
  if (none) { emptyTitle.textContent = selectedDate === todayKey ? "Nothing planned for today" : "Nothing planned for this day"; emptyCopy.textContent = "Add a task and it will appear on this date."; }
  else if (activeFilter === "active") { emptyTitle.textContent = "All caught up"; emptyCopy.textContent = "There are no tasks left to do on this day."; }
  else { emptyTitle.textContent = "No completed tasks yet"; emptyCopy.textContent = "Finish a task and it will find its way here."; }
}
function selectDate(key) {
  if (!isDateKey(key)) return;
  selectedDate = key; const date = fromDateKey(key); currentMonth = new Date(date.getFullYear(), date.getMonth(), 1); setFilter("all"); renderCalendar();
}
function setFilter(filter) {
  activeFilter = filter;
  filterButtons.forEach((button) => { const selected = button.dataset.filter === filter; button.classList.toggle("is-active", selected); button.setAttribute("aria-pressed", String(selected)); });
  renderTasks();
}
function launchConfetti() {
  const layer = document.getElementById("confettiLayer");
  if (!layer || window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
  clearTimeout(confettiTimeout); layer.replaceChildren();
  const palette = ["--green", "--clay", "--green-pale", "--ink"];
  for (let index = 0; index < 42; index += 1) {
    const piece = document.createElement("span"); piece.className = `confetti-piece confetti-piece--${index % 4}`;
    piece.style.setProperty("--x", `${Math.random() * 100}%`); piece.style.setProperty("--drift", `${Math.round(Math.random() * 150 - 75)}px`);
    piece.style.setProperty("--delay", `${(Math.random() * .35).toFixed(2)}s`); piece.style.setProperty("--duration", `${(1.55 + Math.random() * .8).toFixed(2)}s`);
    piece.style.setProperty("--piece-width", `${5 + Math.round(Math.random() * 5)}px`); piece.style.backgroundColor = `var(${palette[index % palette.length]})`; layer.append(piece);
  }
  confettiTimeout = setTimeout(() => layer.replaceChildren(), 3000);
}
function showToast(title, message, celebrate = false) {
  const toast = document.getElementById("celebrationToast"); clearTimeout(toastTimeout);
  document.getElementById("celebrationTitle").textContent = title; document.getElementById("celebrationMessage").textContent = message;
  toast.hidden = false; toast.classList.remove("is-visible"); requestAnimationFrame(() => toast.classList.add("is-visible"));
  if (celebrate) launchConfetti();
  toastTimeout = setTimeout(() => { toast.classList.remove("is-visible"); setTimeout(() => { toast.hidden = true; }, 220); }, 5200);
}
function isDayComplete(dayKey) {
  const dayTasks = tasks.filter((task) => task.date === dayKey);
  return dayTasks.length > 0 && dayTasks.every((task) => task.completed);
}
function showDailyWin() {
  const screen = document.getElementById("dailyWinScreen");
  if (!screen) return;
  const name = window.DoviaProfile?.getName?.();
  const completedCount = tasks.filter((task) => task.date === todayKey && task.completed).length;
  document.getElementById("dailyWinTitle").textContent = name ? `You did it, ${name}!` : "You did it!";
  document.getElementById("dailyWinMessage").textContent = "One more win. One step ahead.";
  document.getElementById("dailyWinDetail").textContent = `${completedCount} ${completedCount === 1 ? "task completed" : "tasks completed"} today. Take a moment to feel proud.`;
  screen.hidden = false;
  launchConfetti();
  document.getElementById("dailyWinContinue")?.focus({ preventScroll: true });
}
document.getElementById("dailyWinContinue")?.addEventListener("click", () => {
  document.getElementById("dailyWinScreen").hidden = true;
  const heading = document.getElementById("listHeading");
  heading?.focus({ preventScroll: true });
});
document.getElementById("dailyWinScreen")?.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    document.getElementById("dailyWinScreen").hidden = true;
    document.getElementById("listHeading")?.focus({ preventScroll: true });
  }
});
function consumeCompletionNotice() {
  try {
    const notice = JSON.parse(localStorage.getItem(COMPLETION_NOTICE_KEY) || "null");
    if (!notice || typeof notice.taskId !== "string") return;
    localStorage.removeItem(COMPLETION_NOTICE_KEY);
    const task = tasks.find((item) => item.id === notice.taskId);
    if (task) setTimeout(() => {
      if (task.date === todayKey && isDayComplete(todayKey)) showDailyWin();
      else showToast("Focus session complete", `“${task.text}” is checked off. You did it!`, true);
    }, 450);
  } catch {}
}
function syncTasksFromStorage() {
  const updated = loadTasks();
  if (JSON.stringify(updated) !== JSON.stringify(tasks)) { tasks = updated; renderCalendar(); renderTasks(); }
  consumeCompletionNotice();
}

let topbarUpdateQueued = false;
function syncTopbarBackground() {
  const topbar = document.getElementById("top");
  if (!topbar) return;
  const boundary = topbar.getBoundingClientRect().bottom + 1;
  const sections = [...document.querySelectorAll("main > section")];
  const visibleSection = sections.find((section) => {
    const bounds = section.getBoundingClientRect();
    return bounds.top <= boundary && bounds.bottom > boundary;
  });
  let background = visibleSection ? getComputedStyle(visibleSection).backgroundColor : "";
  if (!background || background === "transparent" || /^rgba\([^)]*,\s*0(?:\.0+)?\)$/.test(background)) {
    const bodyBackground = getComputedStyle(document.body).backgroundColor;
    background = bodyBackground && bodyBackground !== "transparent" && !/^rgba\([^)]*,\s*0(?:\.0+)?\)$/.test(bodyBackground)
      ? bodyBackground
      : getComputedStyle(document.documentElement).backgroundColor || "rgb(244, 241, 232)";
  }
  topbar.style.setProperty("--topbar-current-bg", background);
  const channels = background.match(/[\d.]+/g)?.slice(0, 3).map(Number) || [];
  if (channels.length === 3) {
    const linear = channels.map((channel) => {
      const value = channel / 255;
      return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
    });
    const luminance = .2126 * linear[0] + .7152 * linear[1] + .0722 * linear[2];
    topbar.dataset.surface = luminance < .22 ? "strong" : "base";
  }
}
function queueTopbarBackgroundSync() {
  if (topbarUpdateQueued) return;
  topbarUpdateQueued = true;
  requestAnimationFrame(() => {
    topbarUpdateQueued = false;
    syncTopbarBackground();
  });
}
window.addEventListener("scroll", queueTopbarBackgroundSync, { passive: true });
window.addEventListener("resize", queueTopbarBackgroundSync);
window.addEventListener("dovia:onboarding-complete", queueTopbarBackgroundSync);

function addTaskFromInput() {
  const text = taskInput.value.trim();
  if (!text) { taskInput.focus(); return false; }
  const taskId = globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`;
  tasks.unshift({ id: taskId, text, completed: false, date: selectedDate });
  taskInput.value = "";
  setFilter("all");
  saveTasks();
  renderCalendar();
  taskInput.focus();
  return true;
}
taskForm.addEventListener("submit", (event) => { event.preventDefault(); addTaskFromInput(); });
taskInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter" && !event.isComposing) { event.preventDefault(); addTaskFromInput(); }
});
taskForm.querySelector('button[type="submit"]')?.addEventListener("click", (event) => {
  event.preventDefault();
  addTaskFromInput();
});
filterButtons.forEach((button) => button.addEventListener("click", () => setFilter(button.dataset.filter)));
calendarGrid.addEventListener("click", (event) => { const button = event.target.closest("button[data-calendar-date]"); if (button) selectDate(button.dataset.calendarDate); });
document.getElementById("prevMonth").addEventListener("click", () => { currentMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1); renderCalendar(); });
document.getElementById("nextMonth").addEventListener("click", () => { currentMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1); renderCalendar(); });
document.getElementById("todayButton").addEventListener("click", () => selectDate(todayKey));
taskList.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-action]"); if (!button) return;
  const entry = button.closest("[data-task-id]"); const task = tasks.find((item) => item.id === entry?.dataset.taskId); if (!task) return;
  if (button.dataset.action === "focus") { window.location.href = `focus.html?task=${encodeURIComponent(task.id)}`; return; }
  if (button.dataset.action === "toggle") {
    const wasTodayComplete = isDayComplete(todayKey);
    task.completed = !task.completed;
    if (task.completed) {
      window.DoviaSounds?.taskComplete();
      clearFocusFor(task.id); saveTasks(); renderCalendar(); renderTasks();
      if (task.date === todayKey && !wasTodayComplete && isDayComplete(todayKey)) showDailyWin();
      else showToast("Done and dusted!", `You completed “${task.text}”. Take a moment to feel proud.`, true);
      return;
    }
  } else if (button.dataset.action === "delete") { clearFocusFor(task.id); tasks = tasks.filter((item) => item.id !== task.id); }
  else return;
  saveTasks(); renderCalendar(); renderTasks();
});
clearCompletedButton.addEventListener("click", () => {
  const removed = tasks.filter((task) => task.date === selectedDate && task.completed);
  removed.forEach((task) => clearFocusFor(task.id));
  tasks = tasks.filter((task) => task.date !== selectedDate || !task.completed); saveTasks(); renderCalendar(); renderTasks();
});
document.getElementById("dismissToast").addEventListener("click", () => {
  const toast = document.getElementById("celebrationToast"); clearTimeout(toastTimeout); toastTimeout = null; toast.classList.remove("is-visible"); setTimeout(() => { toast.hidden = true; }, 220);
});
syncTopbarBackground(); renderCalendar(); renderTasks(); consumeCompletionNotice();
let renderedLanguage = window.DoviaPrefs?.language?.() || "en";
window.addEventListener("dovia:preferences-change", (event) => {
  queueTopbarBackgroundSync();
  const nextLanguage = event.detail?.language || window.DoviaPrefs?.language?.() || "en";
  if (nextLanguage !== renderedLanguage) {
    renderedLanguage = nextLanguage;
    renderCalendar();
    renderTasks();
  }
});
window.addEventListener("pageshow", syncTasksFromStorage);
window.addEventListener("storage", (event) => { if (event.key === STORAGE_KEY || event.key === COMPLETION_NOTICE_KEY || event.key === FOCUS_KEY) syncTasksFromStorage(); });
