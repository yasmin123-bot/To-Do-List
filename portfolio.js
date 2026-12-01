(() => {
  const KEYS = {
    tasks: "daymark.tasks.v1",
    theme: "daymark.theme.v1",
    completedDays: "daymark.completedDays.v1",
    name: "daymark.profileName.v1",
    avatar: "daymark.profileAvatar.v1",
  };
  const read = (key, fallback = "") => {
    try { return localStorage.getItem(key) ?? fallback; } catch { return fallback; }
  };
  const dateKey = (date) => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
  const parseDateKey = (key) => {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(key || "")) return null;
    const [year, month, day] = key.split("-").map(Number);
    const date = new Date(year, month - 1, day);
    return dateKey(date) === key ? date : null;
  };
  const today = new Date();
  const todayKey = dateKey(today);
  const formatDate = (key, options = { month: "short", day: "numeric" }) => {
    const date = parseDateKey(key);
    return date ? new Intl.DateTimeFormat("en", options).format(date) : "Date unavailable";
  };
  const loadTasks = () => {
    try {
      const value = JSON.parse(read(KEYS.tasks, "[]"));
      if (!Array.isArray(value)) return [];
      return value.filter((task) => task && typeof task.id === "string" && typeof task.text === "string" && parseDateKey(task.date))
        .map((task) => ({ id: task.id, text: task.text.slice(0, 160), completed: Boolean(task.completed), date: task.date }));
    } catch { return []; }
  };
  const loadCompletionDays = () => {
    try {
      const value = JSON.parse(read(KEYS.completedDays, "[]"));
      return new Set(Array.isArray(value) ? value.filter((key) => parseDateKey(key)) : []);
    } catch { return new Set(); }
  };
  const countDaysStreak = (days) => {
    const cursor = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    if (!days.has(todayKey)) cursor.setDate(cursor.getDate() - 1);
    let count = 0;
    while (days.has(dateKey(cursor))) { count += 1; cursor.setDate(cursor.getDate() - 1); }
    return count;
  };
  const appendIcon = (parent, d) => {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 24 24"); svg.setAttribute("fill", "none"); svg.setAttribute("aria-hidden", "true");
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("d", d); path.setAttribute("stroke", "currentColor"); path.setAttribute("stroke-width", "2");
    path.setAttribute("stroke-linecap", "round"); path.setAttribute("stroke-linejoin", "round"); svg.append(path); parent.append(svg);
  };
  const escapeLabel = (value) => String(value || "").trim();

  function renderProfile() {
    const name = escapeLabel(window.DoviaProfile?.getName?.() || read(KEYS.name, "").trim()) || "Your name";
    const avatarId = window.DoviaProfile?.getAvatar?.() || read(KEYS.avatar, "");
    const avatarLabel = window.DoviaProfile?.getAvatarLabel?.(avatarId) || "No character selected";
    document.getElementById("headingName").textContent = name === "Your name" ? "friend" : name;
    document.getElementById("profileName").textContent = name;
    document.getElementById("profileCharacter").textContent = avatarLabel;
    const picture = document.getElementById("profileAvatar");
    const imageSource = window.DoviaProfile?.getAvatarSrc?.(avatarId) || "";
    picture.setAttribute("aria-label", imageSource ? `Selected character: ${avatarLabel}` : `Profile initial for ${name}; this is not a character portrait.`);
    const oldImage = picture.querySelector("img");
    if (oldImage) oldImage.remove();
    picture.classList.remove("has-image");
    const placeholder = document.getElementById("avatarPlaceholder");
    placeholder.hidden = false;
    placeholder.textContent = name === "Your name" ? "D" : [...name][0].toUpperCase();
    const avatarNote = document.getElementById("avatarNote");
    if (avatarNote) avatarNote.textContent = imageSource ? "Your selected character photo." : "Add a character photo from Edit profile to display it here.";
    if (imageSource) {
      const image = document.createElement("img");
      image.src = imageSource;
      image.alt = `${name}’s selected DOVIA character, ${avatarLabel}`;
      image.addEventListener("load", () => {
        picture.classList.add("has-image");
        document.getElementById("avatarPlaceholder").hidden = true;
      }, { once: true });
      image.addEventListener("error", () => image.remove(), { once: true });
      picture.prepend(image);
    }
    const button = document.getElementById("profileButton");
    if (button) button.setAttribute("aria-label", `Edit profile for ${name}`);
  }

  function renderActivity(tasks) {
    const dates = Array.from({ length: 7 }, (_, index) => {
      const date = new Date(today.getFullYear(), today.getMonth(), today.getDate() - (6 - index));
      return dateKey(date);
    });
    const counts = new Map(dates.map((date) => [date, 0]));
    tasks.forEach((task) => { if (task.completed && counts.has(task.date)) counts.set(task.date, counts.get(task.date) + 1); });
    const max = Math.max(1, ...counts.values());
    const root = document.getElementById("activityChart");
    root.replaceChildren();
    dates.forEach((key) => {
      const count = counts.get(key);
      const day = document.createElement("div");
      day.className = `activity-day${key === todayKey ? " is-today" : ""}`;
      day.setAttribute("aria-label", `${formatDate(key, { weekday: "long", month: "long", day: "numeric" })}: ${count} ${count === 1 ? "completed task" : "completed tasks"}`);
      const value = document.createElement("span"); value.className = "activity-day__count"; value.textContent = count ? String(count) : "·";
      const track = document.createElement("span"); track.className = "activity-day__track";
      const bar = document.createElement("span"); bar.className = "activity-day__bar";
      bar.style.height = count ? `${Math.max(12, Math.round(count / max * 100))}%` : "3px";
      track.append(bar);
      const label = document.createElement("span"); label.className = "activity-day__label";
      label.textContent = formatDate(key, { weekday: "short" }).slice(0, 2);
      day.append(value, track, label); root.append(day);
    });
    const total = [...counts.values()].reduce((sum, count) => sum + count, 0);
    document.getElementById("activityTotal").textContent = `${total} ${total === 1 ? "task completed" : "tasks completed"}`;
    root.setAttribute("aria-label", `Completed tasks over the last seven days: ${[...counts.values()].join(", ")}`);
  }

  function renderRecent(doneTasks) {
    const list = document.getElementById("recentList");
    const empty = document.getElementById("recentEmpty");
    const recent = [...doneTasks].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 4);
    list.replaceChildren();
    empty.hidden = recent.length > 0;
    list.hidden = recent.length === 0;
    document.getElementById("recentCount").textContent = `${doneTasks.length} ${doneTasks.length === 1 ? "task" : "tasks"}`;
    for (const task of recent) {
      const item = document.createElement("li"); item.className = "recent-item";
      const check = document.createElement("span"); check.className = "recent-item__check"; appendIcon(check, "m5 12 4 4L19 6");
      const copy = document.createElement("span"); copy.className = "recent-item__copy";
      const label = document.createElement("span"); label.className = "recent-item__name"; label.textContent = task.text;
      const date = document.createElement("span"); date.className = "recent-item__date"; date.textContent = formatDate(task.date, { weekday: "short", month: "short", day: "numeric" });
      copy.append(label, date); item.append(check, copy); list.append(item);
    }
  }

  function renderRewards(doneTasks, streak, completionDays) {
    const completedCount = doneTasks.length;
    const completedDates = new Set(doneTasks.map((task) => task.date));
    const recordDays = new Set([...completionDays, ...completedDates]);
    const rewards = [
      { title: "First small win", goal: "Complete your first task", progress: completedCount, target: 1, mark: "1" },
      { title: "Five-day rhythm", goal: "Complete a task 5 days in a row", progress: streak, target: 5, mark: "5" },
      { title: "A dozen done", goal: "Complete 12 saved tasks", progress: completedCount, target: 12, mark: "12" },
      { title: "A week of wins", goal: "Complete tasks on 7 different days", progress: recordDays.size, target: 7, mark: "7" },
    ];
    const root = document.getElementById("rewardsList"); root.replaceChildren();
    rewards.forEach((reward) => {
      const earned = reward.progress >= reward.target;
      const item = document.createElement("article"); item.className = `reward-item${earned ? " is-earned" : ""}`;
      const mark = document.createElement("span"); mark.className = "reward-item__mark"; mark.textContent = earned ? "✓" : reward.mark;
      const copy = document.createElement("span"); copy.className = "reward-item__copy";
      const title = document.createElement("strong"); title.textContent = reward.title;
      const goal = document.createElement("span"); goal.textContent = reward.goal;
      const status = document.createElement("span"); status.className = "reward-item__status"; status.textContent = earned ? "Earned" : `${Math.min(reward.progress, reward.target)} / ${reward.target}`;
      copy.append(title, goal); item.append(mark, copy, status); root.append(item);
    });
  }

  function render() {
    const tasks = loadTasks();
    const doneTasks = tasks.filter((task) => task.completed);
    const completionDays = loadCompletionDays();
    doneTasks.forEach((task) => completionDays.add(task.date));
    const activeStreak = countDaysStreak(completionDays);
    const completionRate = tasks.length ? Math.round(doneTasks.length / tasks.length * 100) : 0;
    const todayTasks = tasks.filter((task) => task.date === todayKey);
    const todayDone = todayTasks.filter((task) => task.completed).length;
    const todayRate = todayTasks.length ? Math.round(todayDone / todayTasks.length * 100) : 0;

    document.getElementById("portfolioDate").textContent = new Intl.DateTimeFormat("en", { weekday: "long", month: "long", day: "numeric" }).format(today).toUpperCase();
    document.getElementById("todayPanelDate").textContent = formatDate(todayKey, { month: "short", day: "numeric" });
    document.getElementById("statCompleted").textContent = String(doneTasks.length);
    const level = Math.floor(doneTasks.length / 5) + 1;
    document.getElementById("statLevel").textContent = `Level ${level}`;
    document.getElementById("statLevelHint").textContent = `${doneTasks.length % 5} / 5 tasks to Level ${level + 1}`;
    document.getElementById("statRate").textContent = `${completionRate}%`;
    document.getElementById("statRateHint").textContent = tasks.length ? `From ${tasks.length} saved ${tasks.length === 1 ? "task" : "tasks"}` : "No saved tasks yet";
    const streakStat = document.getElementById("statStreak");
    const streakUnit = document.createElement("small");
    streakUnit.textContent = activeStreak === 1 ? "day" : "days";
    streakStat.replaceChildren(document.createTextNode(`${activeStreak} `), streakUnit);
    document.getElementById("statStreakHint").textContent = activeStreak ? "You’re building a rhythm" : "Your next step starts today";
    document.getElementById("todayProgressTrack").setAttribute("aria-valuenow", String(todayRate));
    document.getElementById("todayProgressFill").style.width = `${todayRate}%`;
    document.getElementById("todayProgressText").textContent = `${todayDone} / ${todayTasks.length}`;
    document.getElementById("todayMessage").textContent = todayTasks.length === 0
      ? "A fresh page is waiting for you."
      : todayDone === todayTasks.length
        ? "You made room for everything planned today. Lovely work."
        : `${todayTasks.length - todayDone} ${todayTasks.length - todayDone === 1 ? "small step" : "small steps"} still on your list.`;

    renderProfile(); renderActivity(tasks); renderRecent(doneTasks); renderRewards(doneTasks, activeStreak, completionDays);
  }

  function applyTheme(theme, persist = true) {
    const dark = theme === "dark";
    document.documentElement.dataset.theme = dark ? "dark" : "light";
    const toggle = document.getElementById("themeToggle");
    toggle.setAttribute("aria-pressed", String(dark));
    toggle.setAttribute("aria-label", `Switch to ${dark ? "light" : "dark"} mode`);
    document.getElementById("themeLabel").textContent = `${dark ? "Light" : "Dark"} mode`;
    toggle.querySelector("path").setAttribute("d", dark
      ? "M12 3v2m0 14v2m-9-9h2m14 0h2M5.64 5.64l1.42 1.42m9.88 9.88 1.42 1.42m0-12.72-1.42 1.42m-9.88 9.88-1.42-1.42M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z"
      : "M20.3 15.2A8.5 8.5 0 0 1 8.8 3.7 8.5 8.5 0 1 0 20.3 15.2Z");
    document.querySelector('meta[name="theme-color"]').content = dark ? "#052F27" : "#F4F1E8";
    if (persist) { try { localStorage.setItem(KEYS.theme, dark ? "dark" : "light"); } catch {} }
  }

  let savedTheme = "light";
  try { savedTheme = localStorage.getItem(KEYS.theme) || document.documentElement.dataset.theme || "light"; } catch {}
  applyTheme(savedTheme, false);
  document.getElementById("themeToggle").addEventListener("click", () => applyTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark"));
  window.addEventListener("storage", (event) => {
    if ([KEYS.tasks, KEYS.completedDays, KEYS.name, KEYS.avatar].includes(event.key)) render();
    if (event.key === KEYS.theme && event.newValue) applyTheme(event.newValue, false);
  });
  window.addEventListener("pageshow", render);
  window.addEventListener("dovia:profile-updated", render);
  render();
})();
