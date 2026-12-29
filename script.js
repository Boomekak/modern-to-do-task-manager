// Get HTML elements
const taskInput = document.getElementById("taskInput");
const priority = document.getElementById("priority");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

// Load saved tasks
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";

// Save tasks in browser
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Add a new task
function addTask() {
    const taskName = taskInput.value.trim();

    if (taskName === "") {
        alert("Please enter a task!");
        return;
    }

    const newTask = {
        id: Date.now(),
        name: taskName,
        priority: priority.value,
        completed: false
    };

    tasks.push(newTask);

    saveTasks();
    taskInput.value = "";

    displayTasks();
}

// Display tasks
function displayTasks() {
    taskList.innerHTML = "";

    let filteredTasks = tasks.filter(task => {
        if (currentFilter === "completed") {
            return task.completed;
        }

        if (currentFilter === "pending") {
            return !task.completed;
        }

        return true;
    });

    if (filteredTasks.length === 0) {
        taskList.innerHTML = "<p>No tasks found!</p>";
    }

    filteredTasks.forEach(task => {
        const taskDiv = document.createElement("div");

        taskDiv.className = "task-item";

        if (task.completed) {
            taskDiv.classList.add("completed");
        }

        taskDiv.innerHTML = `
            <div class="task-info">
                <strong class="task-name"></strong>
                <p>Priority: ${task.priority}</p>
            </div>

            <div class="task-actions">
                <button class="complete-btn">
                    ${task.completed ? "Undo" : "Complete"}
                </button>

                <button class="edit-btn">Edit</button>

                <button class="delete-btn">Delete</button>
            </div>
        `;

        // Safely display task name
        taskDiv.querySelector(".task-name").textContent = task.name;

        // Complete or undo task
        taskDiv.querySelector(".complete-btn").onclick = () => {
            task.completed = !task.completed;
            saveTasks();
            displayTasks();
        };

        // Edit task
        taskDiv.querySelector(".edit-btn").onclick = () => {
            const updatedName = prompt("Edit your task:", task.name);

            if (updatedName !== null && updatedName.trim() !== "") {
                task.name = updatedName.trim();
                saveTasks();
                displayTasks();
            }
        };

        // Delete task
        taskDiv.querySelector(".delete-btn").onclick = () => {
            if (confirm("Are you sure you want to delete this task?")) {
                tasks = tasks.filter(item => item.id !== task.id);
                saveTasks();
                displayTasks();
            }
        };

        taskList.appendChild(taskDiv);
    });

    updateSummary();
}

// Update task summary
function updateSummary() {
    const total = tasks.length;

    const completed = tasks.filter(task => task.completed).length;

    const pending = total - completed;

    document.getElementById("totalTasks").textContent = total;

    document.getElementById("completedTasks").textContent = completed;

    document.getElementById("pendingTasks").textContent = pending;

    // Calculate progress
    const progress = total === 0
        ? 0
        : Math.round((completed / total) * 100);

    document.getElementById("progressFill").style.width = progress + "%";

    document.getElementById("progressText").textContent =
        progress + "% Completed";
}

// Filter buttons
document.querySelectorAll(".filter-btn").forEach(button => {
    button.addEventListener("click", () => {

        document.querySelectorAll(".filter-btn").forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        currentFilter = button.dataset.filter;

        displayTasks();
    });
});

// Add button click
addBtn.addEventListener("click", addTask);

// Add task using Enter key
taskInput.addEventListener("keypress", event => {
    if (event.key === "Enter") {
        addTask();
    }
});

// Display saved tasks when page opens
displayTasks();