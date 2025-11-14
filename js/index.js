// CLEAR ERRORS
function clearErrors() {
  var errors = document.querySelectorAll(".text-danger");
  for (var i = 0; i < errors.length; i++) {
    errors[i].innerText = "";
  }
}
// register
var regName = document.getElementById("regName");
var regEmail = document.getElementById("regEmail");
var regPass = document.getElementById("regPass");
var regBtn = document.getElementById("registerBtn");

var regNameErr = document.getElementById("regNameError");
var regEmailErr = document.getElementById("regEmailError");
var regPassErr = document.getElementById("regPassError");

if (regName != null && regEmail != null && regPass != null && regBtn != null) {
  // Enter key
  function registerAction() {
    regBtn.click();
  }

  regName.addEventListener("keydown", function (e) {
    if (e.key === "Enter") registerAction();
  });
  regEmail.addEventListener("keydown", function (e) {
    if (e.key === "Enter") registerAction();
  });
  regPass.addEventListener("keydown", function (e) {
    if (e.key === "Enter") registerAction();
  });

  // Register button click
  regBtn.addEventListener("click", function () {
    clearErrors();

    var name = regName.value.trim();
    var email = regEmail.value.trim();
    var password = regPass.value.trim();

    var valid = true;

    if (name === "") {
      regNameErr.innerText = "Name is required";
      valid = false;
    }

    if (email === "") {
      regEmailErr.innerText = "Email is required";
      valid = false;
    }

    var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email !== "" && !emailRegex.test(email)) {
      regEmailErr.innerText = "Invalid email format";
      valid = false;
    }

    if (password === "") {
      regPassErr.innerText = "Password is required";
      valid = false;
    }

    if (!valid) return;

    var users = JSON.parse(localStorage.getItem("usersList")) || [];

    for (var i = 0; i < users.length; i++) {
      if (users[i].email === email) {
        regEmailErr.innerText = "Email already exists";
        return;
      }
    }

    users.push({
      name: name,
      email: email,
      password: password,
    });

    localStorage.setItem("usersList", JSON.stringify(users));
    window.location.href = "index.html"; // Redirect to login
  });
}

//LOGIN
var loginEmail = document.getElementById("loginEmail");
var loginPass = document.getElementById("loginPassword");
var loginBtn = document.getElementById("loginBtn");

var loginEmailErr = document.getElementById("loginEmailError");
var loginPassErr = document.getElementById("loginPassError");

if (loginEmail != null && loginPass != null && loginBtn != null) {
  // Enter key
  function loginAction() {
    loginBtn.click();
  }

  loginEmail.addEventListener("keydown", function (e) {
    if (e.key === "Enter") loginAction();
  });
  loginPass.addEventListener("keydown", function (e) {
    if (e.key === "Enter") loginAction();
  });

  // Login button click
  loginBtn.addEventListener("click", function () {
    clearErrors();

    var email = loginEmail.value.trim();
    var password = loginPass.value.trim();

    var valid = true;

    if (email === "") {
      loginEmailErr.innerText = "Email is required";
      valid = false;
    }

    if (password === "") {
      loginPassErr.innerText = "Password is required";
      valid = false;
    }

    if (!valid) return;

    var users = JSON.parse(localStorage.getItem("usersList")) || [];
    var found = false;

    for (var i = 0; i < users.length; i++) {
      if (users[i].email === email && users[i].password === password) {
        found = true;
        localStorage.setItem("currentUserName", users[i].name);
        window.location.href = "home.html"; // Redirect to home
        break;
      }
    }

    if (!found) {
      loginPassErr.innerText = "Incorrect email or password";
    }
  });
}

//HOME PAGE
var welcomeName = document.getElementById("welcomeName");
var logoutBtn = document.getElementById("logoutBtn");

if (welcomeName != null) {
  var username = localStorage.getItem("currentUserName");

  if (!username) {
    window.location.href = "index.html"; // redirect if not logged in
  } else {
    welcomeName.innerText = username;
  }
}

if (logoutBtn != null) {
  logoutBtn.addEventListener("click", function () {
    localStorage.removeItem("currentUserName");
    window.location.href = "index.html";
  });
}
