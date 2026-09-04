const taskInput = document.querySelector(".task-input input");
const addButton = document.querySelector(".task-input button");
const taskList = document.getElementById("taskList");

addButton.addEventListener("click", function () {
    const taskText =taskInput.value;

    if (taskText === "") {
        alert("please enter a task");
        return;
    }
    const li = document.createElement("li");
    li.textContent = taskText;

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";

    li.appendChild(deleteButton);

    deleteButton.addEventListener("click", function() {
        li.remove();
    })

    li.addEventListener("click", function() {
        li.classList.toggle("completed");
    })

    taskList.appendChild(li);
    taskInput.value = "";
});

