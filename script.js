// script.js

// ELEMENTS

const homePage = document.getElementById("homePage");

const registerPage =
document.getElementById("registerPage");

const loginPage =
document.getElementById("loginPage");

const dashboard =
document.getElementById("dashboard");

// CHECK LOGIN

window.onload = function(){

  let loggedIn =
  localStorage.getItem("loggedIn");

  if(loggedIn === "true"){

    openDashboard();

  }

};

// NAVIGATION

function openRegister(){

  homePage.classList.add("hidden");
  registerPage.classList.remove("hidden");

}

function openLogin(){

  homePage.classList.add("hidden");
  loginPage.classList.remove("hidden");

}

function goHome(){

  registerPage.classList.add("hidden");
  loginPage.classList.add("hidden");

  homePage.classList.remove("hidden");

}

// REGISTER

function register(){

  let username =
  document.getElementById("registerUsername").value;

  let email =
  document.getElementById("registerEmail").value;

  let phone =
  document.getElementById("registerPhone").value;

  let password =
  document.getElementById("registerPassword").value;

  if(!username || !email || !phone || !password){

    alert("Please fill all fields");
    return;

  }

  let user = {

    username,
    email,
    phone,
    password

  };

  localStorage.setItem(
    "user",
    JSON.stringify(user)
  );

  alert("Registration Successful ✨");

  goHome();

}

// LOGIN

function login(){

  let input =
  document.getElementById("loginInput").value;

  let password =
  document.getElementById("loginPassword").value;

  let savedUser =
  JSON.parse(localStorage.getItem("user"));

  if(!savedUser){

    alert("No user found");
    return;

  }

  let validUser =

  input === savedUser.username ||
  input === savedUser.email ||
  input === savedUser.phone;

  if(validUser &&
     password === savedUser.password){

      localStorage.setItem(
        "loggedIn",
        "true"
      );

      openDashboard();

  }

  else{

    alert("Invalid Credentials ❌");

  }

}

// DASHBOARD

function openDashboard(){

  homePage.classList.add("hidden");

  registerPage.classList.add("hidden");

  loginPage.classList.add("hidden");

  dashboard.classList.remove("hidden");

}

// LOGOUT

function logout(){

  localStorage.removeItem("loggedIn");

  dashboard.classList.add("hidden");

  homePage.classList.remove("hidden");

}