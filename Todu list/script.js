const form = document.getElementById('form');
const input = document.getElementById('input');
const todosUL = document.getElementById('todos');

const savedTodos = JSON.parse(localStorage.getItem('todos'));

if (savedTodos) {
  savedTodos.forEach(todo => addTodo(todo));
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  addTodo();
});

function addTodo(todo) {
  let todoText = input.value;

  if (todo) {
    todoText = todo.text;
  }

  if (todoText.trim() !== '') {
    const todoEl = document.createElement('li');
    todoEl.setAttribute('role', 'listitem');

    if (todo && todo.completed) {
      todoEl.classList.add('completed');
    }

    todoEl.innerText = todoText;

    // Toggle complete on left-click
    todoEl.addEventListener('click', () => {
      todoEl.classList.toggle('completed');
      updateLocalStorage();
    });

    // Delete on right-click
    todoEl.addEventListener('contextmenu', (e) => {
      e.preventDefault();
      todoEl.remove();
      updateLocalStorage();
    });

    todosUL.appendChild(todoEl);

    input.value = '';
    updateLocalStorage();
  }
}

function updateLocalStorage() {
  const todosEl = document.querySelectorAll('#todos li');

  const todos = [];

  todosEl.forEach(todoEl => {
    todos.push({
      text: todoEl.innerText,
      completed: todoEl.classList.contains('completed')
    });
  });

  localStorage.setItem('todos', JSON.stringify(todos));
}
