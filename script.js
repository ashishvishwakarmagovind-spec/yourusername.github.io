document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("todo-form");
  const input = document.getElementById("todo-input");
  const list = document.getElementById("todo-list");

  // Load tasks from localStorage on page load
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

  function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }

  function renderTasks() {
    list.innerHTML = "";

    tasks.forEach((task, index) => {
      const li = document.createElement("li");
      li.className = `todo-item ${task.completed ? "completed" : ""}`;

      li.innerHTML = `
        <span class="todo-text">${task.text}</span>
        <button class="delete-btn" data-index="${index}">Delete</button>
      `;

      // Toggle task complete when clicking text
      li.querySelector(".todo-text").addEventListener("click", () => {
        tasks[index].completed = !tasks[index].completed;
        saveTasks();
        renderTasks();
      });

      list.appendChild(li);
    });
  }

  // Add new task
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const taskText = input.value.trim();

    if (taskText === "") {
      alert("Please enter a task!");
      return;
    }

    tasks.push({
      text: taskText,
      completed: false
    });

    input.value = "";
    saveTasks();
    renderTasks();
  });

  // Delete task using event delegation
  list.addEventListener("click", (e) => {
    if (e.target.classList.contains("delete-btn")) {
      const index = e.target.getAttribute("data-index");
      tasks.splice(index, 1);
      saveTasks();
      renderTasks();
    }
  });

  renderTasks();
});