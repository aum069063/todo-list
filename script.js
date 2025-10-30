document.addEventListener('DOMContentLoaded', () => {
    const todoInput = document.getElementById('todo-input');
    const addTodoBtn = document.getElementById('add-todo-btn');
    const todoList = document.getElementById('todo-list');

    let todos = JSON.parse(localStorage.getItem('todos')) || [];

    const saveTodos = () => {
        localStorage.setItem('todos', JSON.stringify(todos));
    };

    const renderTodos = () => {
        todoList.innerHTML = '';
        todos.forEach((todo, index) => {
            const listItem = document.createElement('li');
            listItem.classList.add('todo-item');
            if (todo.completed) {
                listItem.classList.add('completed');
            }
            listItem.dataset.id = index;

            listItem.innerHTML = `
                <span>${todo.text}</span>
                <div class="actions">
                    <button class="complete-btn">${todo.completed ? 'Undo' : 'Complete'}</button>
                    <button class="delete-btn">Delete</button>
                </div>
            `;

            todoList.appendChild(listItem);
        });
    };

    const addTodo = () => {
        const todoText = todoInput.value.trim();
        if (todoText !== '') {
            todos.push({ text: todoText, completed: false });
            todoInput.value = '';
            saveTodos();
            renderTodos();
        }
    };

    const toggleComplete = (index) => {
        todos[index].completed = !todos[index].completed;
        saveTodos();
        renderTodos();
    };

    const deleteTodo = (index, listItem) => {
        listItem.classList.add('removing');
        listItem.addEventListener('animationend', () => {
            todos.splice(index, 1);
            saveTodos();
            renderTodos();
        });
    };

    addTodoBtn.addEventListener('click', addTodo);

    todoInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            addTodo();
        }
    });

    todoList.addEventListener('click', (e) => {
        const listItem = e.target.closest('.todo-item');
        if (!listItem) return;

        const index = parseInt(listItem.dataset.id);

        if (e.target.classList.contains('complete-btn')) {
            toggleComplete(index);
        } else if (e.target.classList.contains('delete-btn')) {
            deleteTodo(index, listItem);
        }
    });

    renderTodos();
});
