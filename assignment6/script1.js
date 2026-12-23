
let total = 0;
let completed = 0;

function addTask() {

    let input = document.getElementById("taskInput");
    let task = input.value.trim();

    if (task === "") {
        alert("Please enter a task!");
        return;
    }

    let li = document.createElement("li");

    let checkbox = document.createElement("input");
    checkbox.type = "checkbox";

    let span = document.createElement("span");
    span.innerText = task;
    span.className = "task-text";

    checkbox.onchange = function() {
        span.classList.toggle("completed");
        updateCount();
    };

    let deleteBtn = document.createElement("button");
    deleteBtn.innerText = "Delete";
    deleteBtn.className = "delete-btn";

    deleteBtn.onclick = function() {
        li.remove();
        updateCount();
    };

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(deleteBtn);

    document.getElementById("taskList").appendChild(li);

    input.value = "";

    updateCount();
}

function updateCount() {

    let tasks = document.querySelectorAll("#taskList li");

    total = tasks.length;

    completed = document.querySelectorAll(
        "#taskList input[type='checkbox']:checked"
    ).length;

    document.getElementById("totalTasks").innerText = total;

    document.getElementById("completedTasks").innerText = completed;
}
