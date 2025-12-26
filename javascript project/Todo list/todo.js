const form = document.querySelector(`form`);
const ul = document.querySelector("#taskList");

form.addEventListener(`submit`, function (e) {
  e.preventDefault();
  let taskInput = document.querySelector(`#taskInput`);
  let taskText = taskInput.value.trim();

  if (taskText === " ") return; //if (!taskText) return

  const li = document.createElement("li");
  li.innerHTML += `
    <span>${taskText}</span>
    <div>
    <button class = "edit" > Edit </ button>
    <button class= "delete">Delete</button>
    </div>
    `;

  ul.append(li);

  taskInput.value = " ";
});

ul.addEventListener("click", (event) => {
  const el = event.target;

  if (el.classList.contains("delete")) {
    el.parentElement.parentElement.remove();
  } else if (el.classList.contains("edit")) {
    editTask(el);
  }
});

function editTask(button) {
  const spanEl = button.parentElement.previousElementSiblings;

  let newText = prompt("Edit your task:", spanEl.textContent);

  if (newText) {
    spanEl.textContent = newText.trim();
  }
}
