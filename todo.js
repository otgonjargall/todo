let tasks = [];
  let currentFilter = "all";

  const taskInput = document.getElementById("taskInput");
  const addBtn = document.getElementById("addBtn");
  const taskList = document.getElementById("taskList");
  const emptyState = document.getElementById("emptyState");
  const progressText = document.getElementById("progressText");
  const clearBtn = document.getElementById("clearBtn");
  const filterButtons = document.querySelectorAll(".filter-btn");
  const ringFill = document.getElementById("ringFill");
  const ringLabel = document.getElementById("ringLabel");
  const RING_CIRCUMFERENCE = 119.4;

  function addTask() {
    const text = taskInput.value.trim();
    if (!text) return;
    tasks.push({ id: Date.now(), text, completed: false });
    taskInput.value = "";
    render();
  }

  function toggleTask(id) {
    tasks = tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t);
    render();
  }

  function deleteTask(id) {
    tasks = tasks.filter(t => t.id !== id);
    render();
  }

  function clearCompleted() {
    tasks = tasks.filter(t => !t.completed);
    render();
  }

  function setFilter(filter) {
    currentFilter = filter;
    filterButtons.forEach(btn => {
      btn.classList.toggle("active", btn.dataset.filter === filter);
    });
    render();
  }

  function render() {
    let filtered = tasks;
    if (currentFilter === "active") filtered = tasks.filter(t => !t.completed);
    if (currentFilter === "completed") filtered = tasks.filter(t => t.completed);

    taskList.innerHTML = "";

    if (filtered.length === 0) {
      emptyState.style.display = "block";
    } else {
      emptyState.style.display = "none";
      filtered.forEach(task => {
        const row = document.createElement("div");
        row.className = "task-row";
        row.innerHTML = `
          <label class="task-label">
            <input type="checkbox" class="checkbox" ${task.completed ? "checked" : ""} />
            <span class="task-text ${task.completed ? "done" : ""}">${escapeHtml(task.text)}</span>
          </label>
          <button class="delete-btn">Delete</button>
        `;
        row.querySelector("input").addEventListener("change", () => toggleTask(task.id));
        row.querySelector(".delete-btn").addEventListener("click", () => deleteTask(task.id));
        taskList.appendChild(row);
      });
    }

    const completedCount = tasks.filter(t => t.completed).length;
    progressText.textContent = `${completedCount} of ${tasks.length} tasks completed`;

    const pct = tasks.length ? completedCount / tasks.length : 0;
    ringFill.setAttribute("stroke-dashoffset", RING_CIRCUMFERENCE * (1 - pct));
    ringLabel.textContent = `${Math.round(pct * 100)}%`;
  }

  function escapeHtml(str) {
    const div = document.createElement("div");
    div.textContent = str;
    return div.innerHTML;
  }

  addBtn.addEventListener("click", addTask);
  taskInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") addTask();
  });
  clearBtn.addEventListener("click", clearCompleted);
  filterButtons.forEach(btn => {
    btn.addEventListener("click", () => setFilter(btn.dataset.filter));
  });

  render();