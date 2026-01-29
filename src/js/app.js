const taskList = document.getElementById('task-list');
const taskInput = document.getElementById('task-input');
const taskCreate = document.getElementById('task-submit');
const taskClearAll = document.getElementById('task-clear');

let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

taskCreate.addEventListener('click', (event) => {
    event.preventDefault();
    const taskText = taskInput.value.trim();
    if(!taskText) return;

    const newTask = {
        id: Date.now(),
        text: taskText,
        completed: false
    };

    tasks.push(newTask);
    saveTasksToLocalStorage();
    renderTasks();

    taskInput.value = '';

    toastMessage('Tarea agregada exitosamente');
});

taskClearAll.addEventListener('click', (event) => {
    event.preventDefault();
    if(tasks.length === 0) return;
    clearAllTasks();
});

taskList.addEventListener('click', (event) => {
    if(event.target.classList.contains('delete')) {
        const taskId = Number(event.target.dataset.id);
        deleteTask(taskId);
    }
});

function saveTasksToLocalStorage() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

function renderTasks() {
    taskList.innerHTML = '';

    if (tasks.length === 0) {
        taskList.innerHTML = '<li class="text-gray-500 text-center>Sin tareas creadas</li>';
        return;
    }

    tasks.forEach(task => {
        const li = document.createElement('li');
        li.className = 'flex justify-between items-center py-2';

        li.innerHTML = `
            <span data-id="${task.id}">${task.text}</span>
            <button data-id="${task.id}" class="delete bg-red-500 text-white px-2 py-1 rounded ml-4 delete">-</button>
        `;
        taskList.appendChild(li);
    });
}


function clearAllTasks() {

    confirmDialog({
        title: '¿Estás seguro de que deseas eliminar todas las tareas?',
        icon: 'warning',
        text: 'Esta acción no se puede deshacer.',
        CB: () => {
            tasks = [];
            saveTasksToLocalStorage();
            renderTasks();
            toastMessage('Todas las tareas han sido eliminadas.');
            taskList.innerHTML = '<li>Sin tareas creadas</li>';
        }
    })

}

function deleteTask(taskId) {
    confirmDialog({
        title: '¿Estás seguro de que deseas eliminar esta tarea?',
        icon: 'warning',
        text: 'Esta acción no se puede deshacer.',
        CB: () => {
            tasks = tasks.filter(task => task.id !== taskId);
            saveTasksToLocalStorage();
            renderTasks();
            toastMessage('Tarea eliminada correctamente.');
        }
    });
}