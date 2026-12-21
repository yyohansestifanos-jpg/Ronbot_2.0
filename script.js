
const robot = document.getElementById("robot");
const statusText = document.getElementById("status");

function greet() {
  statusText.textContent =
    "Hello there! Nice to meet you!";

  robot.classList.remove("dancing", "resting");
  robot.classList.add("waving");
  
  setTimeout(() => {
    robot.classList.remove("waving");
  }, 1500);
}

function dance() {
  statusText.textContent =
    "Yay! Let's dance together!";

  robot.classList.remove("resting", "waving");
  robot.classList.add("dancing");
}

function rest() {
  statusText.textContent =
    "I'm resting now. Wake me up anytime!";

  robot.classList.remove("dancing", "waving");
  robot.classList.add("resting");
}
