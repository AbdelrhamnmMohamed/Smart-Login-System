document.addEventListener("DOMContentLoaded", function () {
  let loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));

  if (!loggedInUser) {
    alert("You must login first!");
    window.location.href = "index.html"; 
    return;
  }

  let welcomeHeading = document.querySelector(".welcomeUser h1");
  welcomeHeading.textContent = "Welcome, " + loggedInUser.name;

  let logoutBtn = document.querySelectorAll(".navbar .navbar-brand")[1]; 
  logoutBtn.addEventListener("click", function (e) {
    e.preventDefault();
    localStorage.removeItem("loggedInUser");
    window.location.href = "index.html"; 
  });
});
