
const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const themeBtn = document.getElementById("themeBtn");


// LOAD TASKS
window.onload = () => {
  const savedTasks = JSON.parse(localStorage.getItem("tasks")) || [];

  savedTasks.forEach(task => {
    createTask(task.text, task.completed);
  });
};


// ADD TASK
addBtn.addEventListener("click", () => {

  const taskText = taskInput.value.trim();

  if(taskText === ""){
    alert("Please enter a task");
    return;
  }

  createTask(taskText, false);

  saveTasks();

  taskInput.value = "";
});


// CREATE TASK FUNCTION
function createTask(text, completed){

  const li = document.createElement("li");

  const span = document.createElement("span");
  span.innerText = text;
  span.classList.add("task-text");

  if(completed){
    span.classList.add("completed");
  }

  const buttonDiv = document.createElement("div");
  buttonDiv.classList.add("buttons");


  // COMPLETE BUTTON
  const completeBtn = document.createElement("button");
  completeBtn.innerText = "✓";
  completeBtn.classList.add("complete-btn");

  completeBtn.addEventListener("click", () => {
    span.classList.toggle("completed");
    saveTasks();
  });


  // DELETE BUTTON
  const deleteBtn = document.createElement("button");
  deleteBtn.innerText = "X";
  deleteBtn.classList.add("delete-btn");

  deleteBtn.addEventListener("click", () => {
    li.remove();
    saveTasks();
  });


  buttonDiv.appendChild(completeBtn);
  buttonDiv.appendChild(deleteBtn);

  li.appendChild(span);
  li.appendChild(buttonDiv);

  taskList.appendChild(li);
}


// SAVE TASKS
function saveTasks(){

  const tasks = [];

  document.querySelectorAll("li").forEach(li => {

    tasks.push({
      text: li.querySelector(".task-text").innerText,
      completed: li.querySelector(".task-text").classList.contains("completed")
    });

  });

  localStorage.setItem("tasks", JSON.stringify(tasks));
}



// DARK MODE
themeBtn.addEventListener("click", () => {

  document.body.classList.toggle("dark");

  if(document.body.classList.contains("dark")){
    themeBtn.innerText = "☀";
  }else{
    themeBtn.innerText = "🌙";
  }

});