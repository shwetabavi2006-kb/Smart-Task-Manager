
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "All";

const taskInput = document.getElementById("taskInput");
const category = document.getElementById("category");
const dueDate = document.getElementById("dueDate");
const taskList = document.getElementById("taskList");

// Save tasks
function saveToLocalStorage() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Display tasks
function displayTasks() {
    taskList.innerHTML = "";

    let filteredTasks = tasks.filter(task => {
        if (currentFilter === "Active") return !task.completed;
        if (currentFilter === "Completed") return task.completed;
        return true;
    });

    filteredTasks.forEach(task => {
        const div = document.createElement("div");
        div.className = "task" + (task.completed ? " completed" : "");

        const info = document.createElement("div");
        info.className = "task-info";

        const heading = document.createElement("h3");
        heading.textContent = task.name;

        const details = document.createElement("small");
        details.textContent =
            `${task.category} | Due: ${task.date || "Not set"}`;

        info.append(heading, details);

        const actions = document.createElement("div");
        actions.className = "actions";

        const completeBtn = document.createElement("button");
        completeBtn.textContent = task.completed ? "Undo" : "Complete";
        completeBtn.onclick = () => toggleTask(task.id);

        const editBtn = document.createElement("button");
        editBtn.textContent = "Edit";
        editBtn.className = "edit";
        editBtn.onclick = () => editTask(task.id);

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.className = "delete";
        deleteBtn.onclick = () => deleteTask(task.id);

        actions.append(completeBtn, editBtn, deleteBtn);
        div.append(info, actions);
        taskList.appendChild(div);
    });

    if (filteredTasks.length === 0) {
        taskList.textContent = "No tasks found!";
    }
}

// Add task
function addTask() {
    const name = taskInput.value.trim();

    if (!name) {
        alert("Please enter a task!");
        return;
    }

    tasks.push({
        id: Date.now(),
        name: name,
        category: category.value,
        date: dueDate.value,
        completed: false
    });

    taskInput.value = "";
    dueDate.value = "";

    saveToLocalStorage();
    displayTasks();
}

// Complete or undo
function toggleTask(id) {
    tasks = tasks.map(task =>
        task.id === id
            ? { ...task, completed: !task.completed }
            : task
    );

    saveToLocalStorage();
    displayTasks();
}

// Edit task
function editTask(id) {
    const task = tasks.find(t => t.id === id);

    const newName = prompt("Edit task:", task.name);

    if (newName && newName.trim()) {
        task.name = newName.trim();
        saveToLocalStorage();
        displayTasks();
    }
}

// Delete task
function deleteTask(id) {
    if (confirm("Delete this task?")) {
        tasks = tasks.filter(task => task.id !== id);
        saveToLocalStorage();
        displayTasks();
    }
}

// Filter tasks
document.querySelectorAll(".filter").forEach(button => {
    button.addEventListener("click", () => {
        currentFilter = button.dataset.filter;

        document.querySelectorAll(".filter").forEach(btn =>
            btn.classList.remove("active")
        );

        button.classList.add("active");
        displayTasks();
    });
});

document.getElementById("addTask").addEventListener("click", addTask);

// Load saved tasks
displayTasks();
