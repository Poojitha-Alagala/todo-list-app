document.addEventListener('DOMContentLoaded', function () {
    const addTaskBtn = document.getElementById('add-task-btn');
    const taskInput = document.getElementById('task-input');
    const taskList = document.getElementById('task-list');

    // Load saved tasks on page load
    loadTasks();
    attachTaskEvents();

    // Press Enter to add task
    taskInput.addEventListener('keypress', function (e) {
        if (e.key === 'Enter') {
            addTaskBtn.click();
        }
    });

    // Add new task
    addTaskBtn.addEventListener('click', function () {
        const taskText = taskInput.value.trim();

        if (taskText !== "") {
            const li = document.createElement('li');
            li.innerHTML = `
                <input type="checkbox" class="task-checkbox">
                <span class="task-text">${taskText}</span>
                <button class="delete-btn">Delete</button>
            `;
            taskList.appendChild(li);
            taskInput.value = '';

            attachEventsToTask(li);
            saveTasks();
        } else {
            alert("Please enter a task!");
        }
    });

    // Attach events to existing tasks (loaded from localStorage)
    function attachTaskEvents() {
        const tasks = taskList.querySelectorAll('li');
        tasks.forEach(li => {
            attachEventsToTask(li);
        });
    }

    // Attach delete and checkbox events to a task
    function attachEventsToTask(li) {
        const deleteBtn = li.querySelector('.delete-btn');
        const checkbox = li.querySelector('.task-checkbox');

        deleteBtn.addEventListener('click', function () {
            li.remove();
            saveTasks();
        });

        checkbox.addEventListener('change', function () {
            li.classList.toggle('completed');
            saveTasks();
        });

        // Restore completed state from localStorage
        if (li.classList.contains('completed')) {
            checkbox.checked = true;
        }
    }

    // Save tasks to localStorage
    function saveTasks() {
        localStorage.setItem('tasks', taskList.innerHTML);
    }

    // Load tasks from localStorage
    function loadTasks() {
        taskList.innerHTML = localStorage.getItem('tasks') || "";
    }
});