const form = document.getElementById("todo-form");
const todoInput = document.getElementById("todo-input");
const dateInput = document.getElementById("date-input");
const todoList = document.getElementById("todo-list");
const deleteAllBtn = document.getElementById("delete-all");

let todos = [];

// Render Todos ke Table
function renderTodos() {
  todoList.innerHTML = "";

  if (todos.length === 0) {
    todoList.innerHTML = `<tr><td colspan="4" class="empty">No task found</td></tr>`;
    return;
  }

  todos.forEach((todo, index) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${todo.task}</td>
      <td>${todo.date}</td>
      <td>${todo.completed ? "Done" : "Pending"}</td>
      <td>
        <button onclick="toggleStatus(${index})">Toggle</button>
        <button onclick="deleteTodo(${index})">Delete</button>
      </td>
    `;
    todoList.appendChild(row);
  });
}

// Add Task
form.addEventListener("submit", function(e) {
  e.preventDefault();
  const task = todoInput.value.trim();
  const date = dateInput.value;

  if (task === "" || date === "") {
    alert("Please enter a task and a date!");
    return;
  }

  todos.push({ task, date, completed: false });
  renderTodos();
  form.reset();
});

// Delete Task
function deleteTodo(index) {
  todos.splice(index, 1);
  renderTodos();
}

// Toggle Status
function toggleStatus(index) {
  todos[index].completed = !todos[index].completed;
  renderTodos();
}

// Delete All
deleteAllBtn.addEventListener("click", function() {
  todos = [];
  renderTodos();
});

// Initial render
renderTodos();
