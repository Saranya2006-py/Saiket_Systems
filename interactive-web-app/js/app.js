const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const prioritySelect = document.getElementById("priority");
const taskList = document.getElementById("taskList");
const searchInput = document.getElementById("searchInput");
const filterSelect = document.getElementById("filter");

const totalEl = document.getElementById("total");
const completedEl = document.getElementById("completed");
const pendingEl = document.getElementById("pending");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function updateStats() {
    totalEl.textContent = tasks.length;
    completedEl.textContent = tasks.filter(t => t.completed).length;
    pendingEl.textContent = tasks.filter(t => !t.completed).length;
}

function renderTasks() {
    taskList.innerHTML = "";

    const searchText = searchInput.value.toLowerCase();
    const filterValue = filterSelect.value;

    tasks
        .filter(task => task.text.toLowerCase().includes(searchText))
        .filter(task => {
            if (filterValue === "completed") return task.completed;
            if (filterValue === "pending") return !task.completed;
            return true;
        })
        .forEach(task => {
            const div = document.createElement("div");
            div.className = "task" + (task.completed ? " completed" : "");

            div.innerHTML = `
                <div>
                    <strong>${task.text}</strong>
                    <span class="priority ${task.priority}">${task.priority}</span>
                </div>
                <div class="task-buttons">
                    <button onclick="toggleTask('${task.id}')" class="btn">✔</button>
                    <button onclick="deleteTask('${task.id}')" class="btn">✖</button>
                </div>
            `;

            taskList.appendChild(div);
        });

    updateStats();
}

function toggleTask(id) {
    tasks = tasks.map(task =>
        task.id === id ? { ...task, completed: !task.completed } : task
    );
    saveTasks();
    renderTasks();
}

function deleteTask(id) {
    tasks = tasks.filter(task => task.id !== id);
    saveTasks();
    renderTasks();
}

taskForm.addEventListener("submit", e => {
    e.preventDefault();

    const newTask = {
        id: Date.now().toString(),
        text: taskInput.value,
        priority: prioritySelect.value,
        completed: false
    };

    tasks.push(newTask);
    saveTasks();
    taskForm.reset();
    renderTasks();
});

searchInput.addEventListener("input", renderTasks);
filterSelect.addEventListener("change", renderTasks);

renderTasks();
