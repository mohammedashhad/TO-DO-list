const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
let filterType = "all";

function addTask() {
    const taskText = taskInput.value.trim();
    if (taskText === "") return;

    const li = document.createElement("li");

    const span = document.createElement("span");
    span.textContent = taskText;
    span.onclick = () => toggleTask(li);

    const actions = document.createElement("div");
    actions.className = "actions";

    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.className = "edit";
    editBtn.onclick = () => editTask(span);

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.className = "delete";
    deleteBtn.onclick = () => li.remove();

    actions.appendChild(editBtn);
    actions.appendChild(deleteBtn);

    li.appendChild(span);
    li.appendChild(actions);

    taskList.appendChild(li);
    taskInput.value = "";
}

function toggleTask(li) {
    li.classList.toggle("completed");
}

function editTask(span) {
    const newText = prompt("Edit your task:", span.textContent);
    if (newText !== null && newText.trim() !== "") {
        span.textContent = newText;
    }
}

function filterTasks(type) {
    filterType = type;
    document.querySelectorAll(".filters button").forEach(btn => btn.classList.remove("active"));
    event.target.classList.add("active");

    const tasks = document.querySelectorAll("#taskList li");

    tasks.forEach(task => {
        const isCompleted = task.classList.contains("completed");
        
        if (type === "all") task.style.display = "flex";
        else if (type === "completed") task.style.display = isCompleted ? "flex" : "none";
        else if (type === "pending") task.style.display = !isCompleted ? "flex" : "none";
    });
}
