const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const emptyMessage = document.getElementById("emptyMessage");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

document.getElementById("today").textContent =
  new Date().toLocaleDateString("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric"
  });

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function updateSummary() {
  const completed = tasks.filter(task => task.completed).length;
  document.getElementById("totalCount").textContent = tasks.length;
  document.getElementById("completedCount").textContent = completed;
  document.getElementById("pendingCount").textContent = tasks.length - completed;
  document.getElementById("taskCountLabel").textContent =
    `${tasks.length} ${tasks.length === 1 ? "task" : "tasks"}`;
  emptyMessage.hidden = tasks.length > 0;
}

function renderTasks() {
  taskList.innerHTML = "";

  tasks.forEach(task => {
    const item = document.createElement("li");
    item.className = `task-item${task.completed ? " completed" : ""}`;

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.completed;
    checkbox.setAttribute("aria-label", `Mark ${task.title} as completed`);
    checkbox.addEventListener("change", () => {
      task.completed = checkbox.checked;
      saveTasks();
      renderTasks();
    });

    const title = document.createElement("span");
    title.className = "task-text";
    title.textContent = task.title;

    const deleteButton = document.createElement("button");
    deleteButton.className = "delete-button";
    deleteButton.type = "button";
    deleteButton.textContent = "Delete";
    deleteButton.addEventListener("click", () => {
      tasks = tasks.filter(currentTask => currentTask.id !== task.id);
      saveTasks();
      renderTasks();
    });

    // item.append(checkbox, title, deleteButton);
    const priorityBadge = document.createElement("span");
    priorityBadge.className =
  ` priority priority-${(task.priority || "Medium").toLowerCase()}`;
    priorityBadge.textContent = task.priority || "Medium";

    item.append(checkbox, title, priorityBadge, deleteButton);
    taskList.appendChild(item);
  });

  updateSummary();
}

taskForm.addEventListener("submit", event => {
  event.preventDefault();
  const title = taskInput.value.trim();

  if (!title) return;

  // tasks.push({
  //   id: Date.now(),
  //   title,
  //   completed: false
  // });

  const priority = document.getElementById("taskPriority").value;

  tasks.push({
   id: Date.now(),
   title,
   priority,
   completed: false
});

  saveTasks();
  renderTasks();
  taskForm.reset();
  taskInput.focus();
});

renderTasks();
