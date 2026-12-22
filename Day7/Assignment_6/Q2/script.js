let input = document.querySelector(".input");
let button = document.querySelector(".btn");
let list = document.querySelector(".task-list");
let totalDisplay = document.querySelector(".total");
let completedDisplay = document.querySelector(".completed");

let count = 0;
let tTask = 0;
let completed = 0;

function updateStats() {
  totalDisplay.textContent = `Total Tasks: ${tTask}`;
  completedDisplay.textContent = `✔ Completed: ${completed}`;
}

updateStats();

button.addEventListener("click", () => {
  if (input.value.trim() === "") return;

  list.innerHTML += `
    <div class="task task-${count}">
      <input type="checkbox" class="check">
      <span>${input.value}</span>
      <button class="delete">♜</button>
    </div>`;

  count++;
  tTask++;
  input.value = "";
  updateStats();
});

list.addEventListener("click", (event) => {
  const taskItem = event.target.closest(".task");
  if (!taskItem) return;

  if (event.target.classList.contains("delete")) {
    if (taskItem.classList.contains("done")) {
      completed--;
    }
    tTask--;
    taskItem.remove();
    updateStats();
  }

  if (event.target.type === "checkbox" || event.target.tagName === "SPAN") {
    const checkbox = taskItem.querySelector("input[type='checkbox']");
    
    if (event.target.tagName === "SPAN") {
      checkbox.checked = !checkbox.checked;
    }

    if (checkbox.checked) {
      taskItem.classList.add("done");
      completed++;
    } else {
      taskItem.classList.remove("done");
      completed--;
    }
    updateStats();
  }
});
