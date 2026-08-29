// Simple To-Do app. Tasks are kept in one array and mirrored to localStorage
// after every change, so a reload restores exactly what was on screen.

const STORAGE_KEY = "todo.tasks";

const form = document.getElementById("task-form");
const input = document.getElementById("task-input");
const list = document.getElementById("task-list");
const counter = document.getElementById("counter");
const emptyState = document.getElementById("empty-state");
const meterFill = document.getElementById("meter-fill");
const progressPct = document.getElementById("progress-pct");

// Static markup, never user input — safe to assign as HTML.
const TRASH_ICON =
  '<svg viewBox="0 0 24 24" aria-hidden="true">' +
  '<path d="M3 6h18M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2"/>' +
  '<path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>' +
  '<path d="M10 11v6M14 11v6"/>' +
  "</svg>";

let tasks = loadTasks();
render();

/* ---------- storage ---------- */

function loadTasks() {
  
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY));
    // Guard against a hand-edited or corrupted value.
    return Array.isArray(stored) ? stored.filter(isValidTask) : [];
}

function saveTasks() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch {
    // Storage can be full or blocked (private mode). The app keeps working
    // for this session; only persistence is lost.
  }
}

function isValidTask(task) {
  return task && typeof task.id === "string" && typeof task.text === "string";
}

/* ---------- actions ---------- */

function addTask(text) {
  const trimmed = text.trim();
  if (trimmed === "") return false; // ignore blank or whitespace-only input

  tasks.push({ id: createId(), text: trimmed, completed: false });
  saveTasks();
  render();
  return true;
}

function toggleTask(id) {
  const task = tasks.find((t) => t.id === id);
  if (!task) return;

  task.completed = !task.completed;
  saveTasks();
  render();
}

function deleteTask(id) {
  tasks = tasks.filter((t) => t.id !== id);
  saveTasks();
  render();
}

function createId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}

/* ---------- rendering ---------- */

function render() {
  list.innerHTML = "";

  tasks.forEach((task) => {
    const item = document.createElement("li");
    item.className = task.completed ? "task-item completed" : "task-item";
    item.dataset.id = task.id;

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.completed;
    checkbox.setAttribute("aria-label", "Mark complete");

    const label = document.createElement("span");
    label.className = "task-text";
    // textContent, not innerHTML: a task like "<img onerror=...>" must show
    // as literal text rather than being parsed as markup.
    label.textContent = task.text;

    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "delete-btn";
    remove.innerHTML = TRASH_ICON;
    remove.setAttribute("aria-label", "Delete task");

    const srText = document.createElement("span");
    srText.className = "sr-only";
    srText.textContent = "Delete";
    remove.append(srText);

    item.append(checkbox, label, remove);
    list.append(item);
  });

  updateProgress();
}

function updateProgress() {
  const total = tasks.length;
  const done = tasks.filter((t) => t.completed).length;
  const pct = total === 0 ? 0 : Math.round((done / total) * 100);

  counter.textContent = total ? `${done} of ${total} completed` : "";
  meterFill.style.width = pct + "%";
  progressPct.textContent = pct + "%";
  emptyState.classList.toggle("hidden", total > 0);
}

/* ---------- events ---------- */

form.addEventListener("submit", (event) => {
  event.preventDefault();
  addTask(input.value);
  input.value = "";
  input.focus();
});

// One listener on the list handles every row, including rows added later.
// closest() is used so a click landing on the icon inside the button, or on
// any future nested element, still resolves to the right control.
list.addEventListener("click", (event) => {
  const item = event.target.closest(".task-item");
  if (!item) return;

  if (event.target.closest(".delete-btn")) {
    deleteTask(item.dataset.id);
  } else if (event.target.closest('input[type="checkbox"]')) {
    toggleTask(item.dataset.id);
  }
});
