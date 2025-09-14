

let userNameInput = document.getElementById("enterYourName");
let signUpEmailInputs = document.getElementById("signUpEmail");
let signUpPasswordInput = document.getElementById("signUpPassword");
let signUpButton = document.getElementById("signUpBtn");

function signUp() {
  let users = JSON.parse(localStorage.getItem("users")) || [];

  let user = {
    name: userNameInput.value,
    email: signUpEmailInputs.value,
    password: signUpPasswordInput.value,
  };

  for (let i = 0; i < users.length; i++) {
    if (users[i].email === user.email) {
      alert("This email already has an account");
      return; 
    }
  }
  users.push(user);
  localStorage.setItem("users", JSON.stringify(users));
  alert("Account created successfully!");
}

signUpButton.addEventListener("click", function (e) {
  e.preventDefault();
  signUp();
});

