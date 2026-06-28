const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

const total = document.getElementById("total");
const completed = document.getElementById("completed");

const progressBar = document.getElementById("progressBar");
const progressText = document.getElementById("progressText");

const searchInput = document.getElementById("searchInput");

const filterButtons = document.querySelectorAll(".filter-btn");

const themeBtn = document.getElementById("themeBtn");



let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

let currentFilter = "all";


function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}



function updateStats() {

    const completedTasks = tasks.filter(task => task.completed).length;

    total.textContent = tasks.length;

    completed.textContent = completedTasks;

    let percent = 0;

    if (tasks.length > 0) {
        percent = Math.round((completedTasks / tasks.length) * 100);
    }

    progressBar.style.width = percent + "%";

    progressText.textContent = percent + "%";
}


function renderTasks() {

    taskList.innerHTML = "";

    let filteredTasks = tasks.filter(task => {

        if (currentFilter === "active" && task.completed) {
            return false;
        }

        if (currentFilter === "completed" && !task.completed) {
            return false;
        }

        if (
            !task.text
                .toLowerCase()
                .includes(searchInput.value.toLowerCase())
        ) {
            return false;
        }

        return true;
    });

    if (filteredTasks.length === 0) {

        taskList.innerHTML = `
            <li class="empty">
                No tasks found.
            </li>
        `;

        updateStats();

        return;
    }

    filteredTasks.forEach(task => {

        const index = tasks.indexOf(task);

        const li = document.createElement("li");

        li.className = task.completed ? "task completed" : "task";

        li.innerHTML = `
            <div>

                <strong>${task.text}</strong>

                <small>${task.created}</small>

            </div>

            <div class="actions">

                <button class="complete-btn">

                    ${task.completed ? "Undo" : "Done"}

                </button>

                <button class="delete-btn">

                    Delete

                </button>

            </div>
        `;

       

        li.querySelector(".complete-btn").addEventListener("click", () => {

            tasks[index].completed = !tasks[index].completed;

            saveTasks();

            renderTasks();

        });

       

        li.querySelector(".delete-btn").addEventListener("click", () => {

            if (confirm("Delete this task?")) {

                tasks.splice(index, 1);

                saveTasks();

                renderTasks();

            }

        });

        taskList.appendChild(li);

    });

    updateStats();
}


function addTask() {

    const text = taskInput.value.trim();

    if (text === "") {

        alert("Please enter a task.");

        return;

    }

    tasks.push({

        text: text,

        completed: false,

        created: new Date().toLocaleString()

    });

    saveTasks();

    taskInput.value = "";

    renderTasks();

    taskInput.focus();

}



taskInput.addEventListener("keydown", function (event) {

    if (event.key === "Enter") {

        addTask();

    }

});


addBtn.addEventListener("click", addTask);

searchInput.addEventListener("input", () => {

    renderTasks();

});


filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        // Remove active class
        filterButtons.forEach(btn => {

            btn.classList.remove("active");

        });

        // Add active class
        button.classList.add("active");

        currentFilter = button.dataset.filter;

        renderTasks();

    });

});



const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {

    document.body.classList.add("dark");

    themeBtn.textContent = "☀️";

} else {

    themeBtn.textContent = "🌙";

}

// Toggle theme

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {

        localStorage.setItem("theme", "dark");

        themeBtn.textContent = "☀️";

    } else {

        localStorage.setItem("theme", "light");

        themeBtn.textContent = "🌙";

    }

});


renderTasks();