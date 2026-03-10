const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const clearAllBtn = document.getElementById("clearAllBtn");
const clearDoneBtn = document.getElementById("clearDoneBtn");
const totalCount = document.getElementById("totalCount");
const doneCount = document.getElementById("doneCount");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function updateCounters() {
    totalCount.textContent = tasks.length;
    doneCount.textContent = tasks.filter(t => t.completed).length;
}

function renderTasks() {
    taskList.innerHTML = "";
    tasks.forEach((task, index) => {
        const li = document.createElement("li");
        li.className = task.completed ? "completed" : "";
        li.innerHTML = `
            <span>${task.text}</span>
            <button onclick="toggleTask(${index})">✔️</button>
        `;
        taskList.appendChild(li);
    });
    updateCounters();
}

function addTask() {
    const text = taskInput.value.trim();
    if (!text) return alert("Please enter a task!");
    tasks.push({ text, completed: false });
    taskInput.value = "";
    saveTasks();
    renderTasks();
}

function toggleTask(index) {
    tasks[index].completed = !tasks[index].completed;
    saveTasks();
    renderTasks();
}

function clearAll() {
    if (confirm("Are you sure you want to clear all tasks?")) {
        tasks = [];
        saveTasks();
        renderTasks();
    }
}

function clearDone() {
    tasks = tasks.filter(task => !task.completed);
    saveTasks();
    renderTasks();
}

addBtn.addEventListener("click", addTask);
taskInput.addEventListener("keypress", e => { if(e.key==="Enter") addTask(); });
clearAllBtn.addEventListener("click", clearAll);
clearDoneBtn.addEventListener("click", clearDone);

renderTasks();