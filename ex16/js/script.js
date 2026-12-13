// Bài 16 — To-do list: thêm, xoá, đổi trạng thái và đếm việc còn lại (không tải lại trang).

const taskList = document.getElementById("taskList");
const taskInput = document.getElementById("taskInput");
const addButton = document.getElementById("addButton");
const taskSummary = document.getElementById("taskSummary");

let tasks = [
    { id: 1, text: "Đọc chương HTML5 cơ bản", done: true },
    { id: 2, text: "Làm bài tập CSS Grid", done: false },
    { id: 3, text: "Quay video OBS nộp bài", done: false }
];

let nextId = 4;

function findTask(id) {
    return tasks.find(function (task) {
        return task.id === id;
    });
}

function updateSummary() {
    const remaining = tasks.filter(function (task) {
        return !task.done;
    }).length;

    taskSummary.textContent = remaining === 0
        ? "Tất cả công việc đã hoàn thành 🎉"
        : "Còn " + remaining + " việc chưa hoàn thành";
}

function createTaskItem(task) {
    const item = document.createElement("li");
    item.className = "task-item" + (task.done ? " done" : "");
    item.dataset.id = task.id;

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "task-check";
    checkbox.checked = task.done;
    checkbox.setAttribute("aria-label", "Đánh dấu " + task.text + " đã hoàn thành");

    const label = document.createElement("span");
    label.className = "task-text";
    label.textContent = task.text;

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.className = "task-delete";
    deleteButton.textContent = "Xoá";

    item.append(checkbox, label, deleteButton);
    return item;
}

function render() {
    taskList.textContent = "";

    if (tasks.length === 0) {
        const note = document.createElement("li");
        note.className = "empty-note";
        note.textContent = "Chưa có công việc nào.";
        taskList.appendChild(note);
    } else {
        tasks.forEach(function (task) {
            taskList.appendChild(createTaskItem(task));
        });
    }

    updateSummary();
}

function addTask() {
    const text = taskInput.value.trim();

    if (text === "") {
        taskInput.focus();
        return;
    }

    tasks.push({ id: nextId, text: text, done: false });
    nextId++;
    taskInput.value = "";
    taskInput.focus();
    render();
}

addButton.addEventListener("click", addTask);

taskInput.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        addTask();
    }
});

// Một lần nghe sự kiện cho cả danh sách — phần tử thêm sau vẫn hoạt động.
taskList.addEventListener("click", function (event) {
    const item = event.target.closest(".task-item");

    if (!item) {
        return;
    }

    const task = findTask(Number(item.dataset.id));

    if (!task) {
        return;
    }

    if (event.target.classList.contains("task-delete")) {
        tasks = tasks.filter(function (other) {
            return other.id !== task.id;
        });
        render();
        return;
    }

    if (event.target.classList.contains("task-text")) {
        task.done = !task.done;
        render();
    }
});

taskList.addEventListener("change", function (event) {
    if (!event.target.classList.contains("task-check")) {
        return;
    }

    const item = event.target.closest(".task-item");
    const task = findTask(Number(item.dataset.id));

    if (task) {
        task.done = event.target.checked;
        render();
    }
});

render();
