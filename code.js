// Fixed version of your JavaScript

function setWelcomeName() {
  let userName = prompt("Please enter your name:");
  if (userName) {
    document.getElementById("welcome-name").innerText = userName;
  } else {
    document.getElementById("welcome-name").innerText = "Guest";
  }
}

function showResult(event) {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const date = document.getElementById("date").value;
  const gender = document.getElementById('gender').value; // Fixed: removed '?' and added '#'
  const message = document.getElementById("user-message").value.trim(); // Fixed: correct ID

  if (!name || !email || !date || !gender || !message) {
    alert("All fields are required!");
    return false;
  }

  // Update the result display
  document.getElementById("result-name").textContent = name;
  document.getElementById("result-email").textContent = email;
  document.getElementById("result-date").textContent = date;
  document.getElementById("result-gender").textContent = gender;
  document.getElementById("result-message").textContent = message;

  return false;
}

function scrollToSection(sectionId) {
  const section = document.getElementById(sectionId);
  if (section) {
    section.scrollIntoView({ behavior: "smooth" });
  }
}