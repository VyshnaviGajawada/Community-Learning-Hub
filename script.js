const form = document.getElementById("volunteerForm");
const message = document.getElementById("message");

form.addEventListener("submit", function (event) {
  event.preventDefault();
  const name = document.getElementById("name").value.trim();
  message.textContent = name
    ? `Thank you, ${name}! This is a demo form; no information was sent.`
    : "Please enter your name.";
});
