
const todoInput = document.getElementById('todo-input');
const addBtn = document.getElementById('add-btn');
const todoList = document.getElementById('todo-list');
const filterBtns = document.querySelectorAll('.filter-btn');
const themeToggleBtn = document.getElementById('theme-toggle-btn');


let todos = JSON.parse(localStorage.getItem('minhas_tarefas')) || [];
let currentFilter = 'all'; 


function renderTodos() {
    todoList.innerHTML = '';

    const filteredTodos = todos.filter(todo => {
        if (currentFilter === 'active') return !todo.completed;
        if (currentFilter === 'completed') return todo.completed;
        return true; 
    });

    filteredTodos.forEach((todo) => {
        
        const originalIndex = todos.indexOf(todo);

        const li = document.createElement('li');
        
        const taskSpan = document.createElement('span');
        taskSpan.innerText = todo.text;
        if (todo.completed) taskSpan.classList.add('completed');

        taskSpan.addEventListener('click', () => toggleTodo(originalIndex));

        const deleteBtn = document.createElement('button');
        deleteBtn.innerText = 'Excluir';
        deleteBtn.style.backgroundColor = '#ff4d4d';
        deleteBtn.style.color = 'white';
        deleteBtn.style.border = 'none';
        deleteBtn.style.padding = '5px 10px';
        deleteBtn.style.borderRadius = '4px';
        deleteBtn.style.cursor = 'pointer';

        deleteBtn.addEventListener('click', () => deleteTodo(originalIndex));

        li.appendChild(taskSpan);
        li.appendChild(deleteBtn);
        todoList.appendChild(li);
    });
}

function saveToLocalStorage() {
    localStorage.setItem('minhas_tarefas', JSON.stringify(todos));
}


function addTodo() {
    const todoText = todoInput.value.trim();
    if (todoText === '') return alert('Por favor, digite uma tarefa!');

    todos.push({ text: todoText, completed: false });
    saveToLocalStorage();
    renderTodos();

    todoInput.value = '';
    todoInput.focus();
}

function toggleTodo(index) {
    todos[index].completed = !todos[index].completed;
    saveToLocalStorage();
    renderTodos();
}

function deleteTodo(index) {
    todos.splice(index, 1);
    saveToLocalStorage();
    renderTodos();
}


function initTheme() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    themeToggleBtn.innerText = savedTheme === 'dark' ? '☀️' : '🌙';
}

themeToggleBtn.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    let newTheme = 'light';

    if (currentTheme === 'light') {
        newTheme = 'dark';
        themeToggleBtn.innerText = '☀️';
    } else {
        themeToggleBtn.innerText = '🌙';
    }

    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
});


filterBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
        
        filterBtns.forEach(b => b.classList.remove('active'));
        e.target.classList.add('active');

        currentFilter = e.target.getAttribute('data-filter');
        renderTodos();
    });
});


addBtn.addEventListener('click', addTodo);
todoInput.addEventListener('keypress', (e) => { if (e.key === 'Enter') addTodo(); });


initTheme();
renderTodos();