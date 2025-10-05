const modeToggle = document.getElementById("modeToggle");
const body = document.body;
const icon = modeToggle.querySelector("i");

if (localStorage.getItem("mode") === "light") {
  body.classList.add("light-mode");
  icon.classList.remove("fa-moon");
  icon.classList.add("fa-sun");
}

modeToggle.addEventListener("click", function () {
  body.classList.toggle("light-mode");
  if (body.classList.contains("light-mode")) {
    icon.classList.remove("fa-moon");
    icon.classList.add("fa-sun");
    localStorage.setItem("mode", "light");
  } else {
    icon.classList.remove("fa-sun");
    icon.classList.add("fa-moon");
    localStorage.setItem("mode", "dark");
  }
});
