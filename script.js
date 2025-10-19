const quotes = {
  Happy: "Spread joy and tackle your goals!",
  Stressed: "Breathe. One step at a time.",
  Lazy: "Small steps count too!",
  Focused: "Laser in. You’ve got this!"
};

document.addEventListener("DOMContentLoaded", loadTasks);

document.getElementById("moodSelector").addEventListener("change", () => {
  const mood = document.getElementById("moodSelector").value;
  document.getElementById("quoteBox").textContent = quotes[mood];
});

function addTask() {
  const input = document.getElementById("taskInput");
  const mood = document.getElementById("moodSelector").value;
  const taskText = input.value.trim();
  if (taskText === "") return;

  const task = {
    text: taskText,
    mood: mood,
    completed: false,
    timestamp: new Date().toLocaleString()
  };

  saveTask(task);
  renderTask(task);
  input.value = "";
}

function renderTask(task) {
  const li = document.createElement("li");
  li.className = task.completed ? "completed" : "";

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.checked = task.completed;
  checkbox.onchange = () => {
    task.completed = checkbox.checked;
    li.className = task.completed ? "completed" : "";
    updateStorage();
  };

  const span = document.createElement("span");
  span.textContent = `${task.text} [${task.mood}] (${task.timestamp})`;

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "❌";
  deleteBtn.onclick = () => {
    li.remove();
    deleteTask(task);
  };

  li.appendChild(checkbox);
  li.appendChild(span);
  li.appendChild(deleteBtn);
  document.getElementById("taskList").appendChild(li);
}

function saveTask(task) {
  const tasks = getTasks();
  tasks.push(task);
  localStorage.setItem("moodTasks", JSON.stringify(tasks));
}

function deleteTask(taskToDelete) {
  const tasks = getTasks().filter(task => task.text !== taskToDelete.text);
  localStorage.setItem("moodTasks", JSON.stringify(tasks));
}

function getTasks() {
  return JSON.parse(localStorage.getItem("moodTasks")) || [];
}

function loadTasks() {
  getTasks().forEach(renderTask);
}

function updateStorage() {
  const tasks = [];
  document.querySelectorAll("#taskList li").forEach(li => {
    const checkbox = li.querySelector("input[type='checkbox']");
    const text = li.querySelector("span").textContent.split(" [")[0];
    const mood = li.querySelector("span").textContent.split("[")[1].split("]")[0];
    const timestamp = li.querySelector("span").textContent.split("(")[1].slice(0, -1);
    tasks.push({ text, mood, completed: checkbox.checked, timestamp });
  });
  localStorage.setItem("moodTasks", JSON.stringify(tasks));
}

function toggleZenMode() {
  document.body.classList.toggle("zen");
}
