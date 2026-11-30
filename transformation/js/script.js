var button = document.getElementById("button");
var title = document.getElementById("title");
var message = document.getElementById("message");
button.addEventListener("click", function () {
  document.body.classList.toggle("lunch");

  if (document.body.classList.contains("lunch")) {
    title.textContent = "Lunch Time";
    message.textContent = "Meeting cancelled. Everyone is having lunch";
    button.textContent = "Back to work";
  } else {
    title.textContent = "Quarterly Business Report";
    message.textContent = "Please remain seated. This meeting is very serious.";
    button.textContent = "Click me";
  }
});