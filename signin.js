document.addEventListener("DOMContentLoaded", function () {
  let signInEmailInput = document.getElementById("signInEmail");
  let signInPasswordInput = document.getElementById("signInPassword");
  let signInButton = document.getElementById("signInBtn");

  function signIn() {
    let userValue = {
      email: signInEmailInput.value,
      password: signInPasswordInput.value,
    };

    let users = JSON.parse(localStorage.getItem("users")) || [];

    let found = false;

    users.forEach(function (user) {
      if (
        user.email === userValue.email &&
        user.password === userValue.password
      ) {
        found = true;
        localStorage.setItem("loggedInUser", JSON.stringify(user));
        window.location.href = "home.html";
      }
    });

    if (!found) {
      alert("Email or password incorrect");
    }
  }

  signInButton.addEventListener("click", function (e) {
    e.preventDefault(); 
    signIn();
  });
});
