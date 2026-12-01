const STORAGE_KEY = "daymark.tasks.v1";

const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const emptyState = document.getElementById("emptyState");
const emptyTitle = document.getElementById("emptyTitle");
const emptyCopy = document.getElementById("emptyCopy");
const clearCompletedButton = document.getElementById("clearCompleted");
const filterButtons = [...document.querySelectorAll("[data-filter]")];
let activeFilter = "all";
let tasks = loadTasks();

function loadTasks() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    if (!Array.isArray(saved)) return [];
    return saved
      .filter((task) => task && typeof task.id === "string" && typeof task.text === "string")
      .map((task) => ({ id: task.id, text: task.text.slice(0, 160), completed: Boolean(task.completed) }));
  } catch {
    return [];
  }
}

function saveTasks() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch {
    document.querySelector(".saved-label").textContent = "Storage unavailable";
  }
}

function makeIcon(pathMarkup) {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("fill", "none");
  svg.setAttribute("aria-hidden", "true");
  const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
  path.setAttribute("d", pathMarkup);
  path.setAttribute("stroke", "currentColor");
  path.setAttribute("stroke-width", "2");
  path.setAttribute("stroke-linecap", "round");
  path.setAttribute("stroke-linejoin", "round");
  svg.append(path);
  return svg;
}

function renderTasks() {
  const completedCount = tasks.filter((task) => task.completed).length;
  const activeCount = tasks.length - completedCount;
  const percentage = tasks.length ? Math.round((completedCount / tasks.length) * 100) : 0;
  const visibleTasks = tasks.filter((task) => {
    if (activeFilter === "active") return !task.completed;
    if (activeFilter === "completed") return task.completed;
    return true;
  });

  document.getElementById("totalCount").textContent = String(tasks.length);
  document.getElementById("taskTotalLabel").textContent = tasks.length === 1 ? "task" : "tasks";
  document.getElementById("allCount").textContent = String(tasks.length);
  document.getElementById("activeCount").textContent = String(activeCount);
  document.getElementById("completedCount").textContent = String(completedCount);
  document.getElementById("progressFill").style.width = `${percentage}%`;
  document.getElementById("progressTrack").setAttribute("aria-valuenow", String(percentage));
  document.getElementById("progressPercent").textContent = `${percentage}%`;
  document.getElementById("progressDetail").textContent = tasks.length
    ? `${completedCount} of ${tasks.length} ${tasks.length === 1 ? "task" : "tasks"} complete`
    : "Add a task to begin";
  document.getElementById("progressSummary").textContent = tasks.length
    ? (percentage === 100 ? "Look at you go." : activeCount === 1 ? "One last thing." : "Keep your pace.")
    : "A fresh start.";
  clearCompletedButton.hidden = completedCount === 0;

  taskList.replaceChildren();
  for (const task of visibleTasks) {
    const row = document.createElement("li");
    row.className = `task-row${task.completed ? " is-completed" : ""}`;
    row.dataset.taskId = task.id;

    const checkButton = document.createElement("button");
    checkButton.type = "button";
    checkButton.className = "task-check";
    checkButton.dataset.action = "toggle";
    checkButton.setAttribute("role", "checkbox");
    checkButton.setAttribute("aria-checked", String(task.completed));
    checkButton.setAttribute("aria-label", `${task.completed ? "Mark as to do" : "Mark as done"}: ${task.text}`);
    checkButton.append(makeIcon("m5 12 4 4L19 6"));

    const label = document.createElement("span");
    label.className = "task-text";
    label.textContent = task.text;

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.className = "delete-button";
    deleteButton.dataset.action = "delete";
    deleteButton.setAttribute("aria-label", `Delete task: ${task.text}`);
    deleteButton.append(makeIcon("M4 7h16M10 11v6m4-6v6M5.5 7l1 13h11l1-13M9 7V4h6v3"));

    row.append(checkButton, label, deleteButton);
    taskList.append(row);
  }

  const noTasksAtAll = tasks.length === 0;
  const noTasksForFilter = !noTasksAtAll && visibleTasks.length === 0;
  emptyState.hidden = !noTasksAtAll && !noTasksForFilter;
  taskList.hidden = noTasksAtAll || noTasksForFilter;
  if (noTasksAtAll) {
    emptyTitle.textContent = "Nothing on your list yet";
    emptyCopy.textContent = "Add one small thing and build from there.";
  } else if (activeFilter === "active") {
    emptyTitle.textContent = "All caught up";
    emptyCopy.textContent = "There are no tasks left to do.";
  } else {
    emptyTitle.textContent = "No completed tasks yet";
    emptyCopy.textContent = "Finish a task and it will find its way here.";
  }
}

function setFilter(filter) {
  activeFilter = filter;
  for (const button of filterButtons) {
    const selected = button.dataset.filter === filter;
    button.classList.toggle("is-active", selected);
    button.setAttribute("aria-pressed", String(selected));
  }
  renderTasks();
}

taskForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = taskInput.value.trim();
  if (!text) {
    taskInput.focus();
    return;
  }
  tasks.unshift({ id: crypto.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`, text, completed: false });
  taskInput.value = "";
  setFilter("all");
  saveTasks();
  taskInput.focus();
});

filterButtons.forEach((button) => {
  button.addEventListener("click", () => setFilter(button.dataset.filter));
});

taskList.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-action]");
  if (!button) return;
  const row = button.closest("[data-task-id]");
  const task = tasks.find((item) => item.id === row?.dataset.taskId);
  if (!task) return;

  if (button.dataset.action === "toggle") {
    task.completed = !task.completed;
  } else if (button.dataset.action === "delete") {
    tasks = tasks.filter((item) => item.id !== task.id);
  }
  saveTasks();
  renderTasks();
});

clearCompletedButton.addEventListener("click", () => {
  tasks = tasks.filter((task) => !task.completed);
  saveTasks();
  renderTasks();
});

const today = new Intl.DateTimeFormat("en", { weekday: "long", month: "long", day: "numeric" }).format(new Date());
document.getElementById("todayDate").textContent = today.toUpperCase();
renderTasks();
