const taskInput = document.getElementById("taskInput");
const taskDate = document.getElementById("taskDate");
const taskTime = document.getElementById("taskTime");
const taskList = document.getElementById("taskList");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

renderTasks();

// Add Task

function addTask() {

    const taskText = taskInput.value.trim();

    if(taskText === ""){
        alert("Please enter a task");
        return;
    }

    const task = {
        id: Date.now(),
        text: taskText,
        date: taskDate.value,
        time: taskTime.value,
        completed: false
    };

    tasks.push(task);

    saveTasks();
    renderTasks();

    taskInput.value = "";
    taskDate.value = "";
    taskTime.value = "";
}

// Render Tasks

function renderTasks() {

    taskList.innerHTML = "";

    tasks.forEach(task => {

        const li = document.createElement("li");

        li.innerHTML = `
            <div>
                <h3 class="${task.completed ? 'completed' : ''}">
                    ${task.text}
                </h3>

                <small>
                    ${task.date || "No Date"} 
                    ${task.time || ""}
                </small>
            </div>

            <div class="actions">
                <button onclick="toggleTask(${task.id})">
                    ${task.completed ? "Undo" : "Complete"}
                </button>

                <button onclick="editTask(${task.id})">
                    Edit
                </button>

                <button onclick="deleteTask(${task.id})">
                    Delete
                </button>
            </div>
        `;

        taskList.appendChild(li);
    });
}

// Complete Task

function toggleTask(id) {

    tasks = tasks.map(task => {

        if(task.id === id){
            task.completed = !task.completed;
        }

        return task;
    });

    saveTasks();
    renderTasks();
}

// Edit Task

function editTask(id) {

    const task = tasks.find(t => t.id === id);

    const newText = prompt("Edit Task", task.text);

    if(newText !== null && newText.trim() !== "") {

        task.text = newText;

        saveTasks();
        renderTasks();
    }
}

// Delete Task

function deleteTask(id) {

    if(confirm("Delete this task?")) {

        tasks = tasks.filter(task => task.id !== id);

        saveTasks();
        renderTasks();
    }
}

// Save To Local Storage

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}