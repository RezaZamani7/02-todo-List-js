// Inputs
const addBtn = document.querySelector(".input-todo button");
const inputBox = document.querySelector(".input-todo input");
const todoList = document.querySelector(".todo-list");
const deleteAllBtn = document.querySelector(".info-box button");

// Refresh List on start
showTasks();

// Add Button disable/enable function
inputBox.onkeyup = () => {
  let userEnteredValue = inputBox.value;
  if (userEnteredValue.trim() != 0) {
    addBtn.classList.add("active");
  } else {
    addBtn.classList.remove("active");
  }
};

// Add Button function
addBtn.addEventListener("click", function () {
  let userEnteredValue = inputBox.value;
  let getLocalStorageData = JSON.parse(localStorage.getItem("todo")) || [];
  getLocalStorageData.push(userEnteredValue);
  localStorage.setItem("todo", JSON.stringify(getLocalStorageData));

  // Refresh List on click add button
  showTasks();
  inputBox.value = ""; // Clear input box after adding
  addBtn.classList.remove("active"); // Disable add button
});

// Definition of showTasks function
function showTasks() {
  let getLocalStorageData = JSON.parse(localStorage.getItem("todo"));
  if (getLocalStorageData == null) {
    listArray = [];
  } else {
    listArray = getLocalStorageData;
  }

  // Update pending tasks count
  const pendingTasks = document.querySelector(".pendingTask");
  pendingTasks.textContent = listArray.length;

  //   Display tasks in the todo list
  let newLiTag = "";
  listArray.forEach((element, index) => {
    newLiTag += `<li>${element} <span class="icon"><i class="bi bi-trash-fill" onclick="deleteTask(${index})"></i></span></li>`;
  });
  todoList.innerHTML = newLiTag;

  //   activate delete All Button
  if (listArray.length > 0) {
    deleteAllBtn.classList.add("active");
  } else {
    deleteAllBtn.classList.remove("active");
  }
}

// delete All button Click
deleteAllBtn.addEventListener("click", function () {
  localStorage.removeItem("todo");
  showTasks();
});

// delete one task
function deleteTask(index) {
  let getLocalStorageData = JSON.parse(localStorage.getItem("todo"));
  let updatedTasks = getLocalStorageData.filter((_, i) => i !== index);
  localStorage.setItem("todo", JSON.stringify(updatedTasks));
  showTasks();
}
