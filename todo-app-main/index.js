const body = document.body;
const iconBtn = document.querySelector(".darkImg");
const iconImg = iconBtn.querySelector("img");
const header = document.querySelector("header");
const inputBox = document.querySelector(".input-box");
const listContainer = document.querySelector(".list-container");
const inputButton = document.querySelector(".input-button");

function toggle() {
  body.classList.toggle("dark-mode");
  if (body.classList.contains("dark-mode")) {
    iconImg.src = "./images/icon-sun.svg";
    iconImg.alt = "Light Mode";
    header.style.backgroundImage = "url('./images/bg-mobile-dark.jpg')";
  } else {
    iconImg.src = "./images/icon-moon.svg";
    iconImg.alt = "Dark Mode";
    header.style.backgroundImage = "url('./images/bg-mobile-light.jpg')";
  }
}
function addTask() {
  if (inputBox.value === "") {
    alert("write a task");
  } else {
    let li = document.createElement("li");
    li.innerHTML = inputBox.value;
    let crossImg = document.createElement("img");
    crossImg.src = "./images/icon-cross.svg";
    crossImg.className = "cross-icon";
    li.appendChild(crossImg);

    listContainer.appendChild(li);
    inputBox.value = "";
  }
}

listContainer.addEventListener("click", function(e){
  if (e.target.tagName === "LI") {
    e.target.classList.toggle("checked");
    e.target.style.backgroundImage = e.target.parentElement.classList.contains('checked') ? 
      "url('./images/icon-check.svg')" : "url('./images/unchecked.png')";   
      saveData();
  } else if (e.target.tagName === "SPAN") {
    // e.target.parentElement.remove();
       saveData();
  }
});
// Event delegation for deleting (canceling) tasks
listContainer.addEventListener('click', function(e) {
  if (e.target && e.target.classList.contains('cross-icon')) {
    const li = e.target.parentElement;
    li.remove();
    saveData();
  }
});
function saveData(){
localStorage.setItem("data", listContainer.innerHTML);
}

function AddTask(){
listContainer.innerHTML = localStorage.getItem ("data");
}
