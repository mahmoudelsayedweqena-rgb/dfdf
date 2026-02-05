const SignUpbtnlink = document.querySelector('.SignUpbtn-link');
const Signinbtnlink = document.querySelector('.Signinbtn-link');
const wrapper = document.querySelector('.wrapper');

SignUpbtnlink.addEventListener('click', () => {
wrapper.classList.toggle('active');
});

Signinbtnlink.addEventListener('click', () => {
wrapper.classList.toggle('active');
});


function mahmoud() {
const signUpForm = document.querySelector(".sign-up form");

const form = signUpForm;
const name = document.getElementById("name");
const email = document.getElementById("email");
const password = document.getElementById("password");

let isValid = true;

[name, email, password].forEach(input => {
input.classList.remove("error", "success", "shake");
const nextSpan = input.nextElementSibling;
if (nextSpan && nextSpan.classList.contains("error-msg")) nextSpan.textContent = "";
});

// Name validation
if (name.value.trim() === "") {
isValid = false;
addError(name, "Username cannot be empty");
} else {
addSuccess(name);
}

// Email validation
const emailValue = email.value.trim();
if (emailValue === "" || !emailValue.includes("@") || !emailValue.includes(".")) {
isValid = false;
addError(email, "Enter a valid email (must contain @ and .)");
} else {
addSuccess(email);
}

// Password validation
const passValue = password.value.trim();
if (!/^\d{6,10}$/.test(passValue)) {
isValid = false;
addError(password, "Password must be 6-10 digits (numbers only)");
} else {
addSuccess(password);
}

if (isValid) {
setTimeout(() => form.reset(), 0);
return true;
}

return false;
}

// Add error with shake effect
function addError(input, message) {
input.classList.add("error", "shake");
showError(input, message);
setTimeout(() => input.classList.remove("shake"), 500); // remove shake after animation
}

// Add success
function addSuccess(input) {
input.classList.add("success");
}

// Show error message
function showError(input, message) {
let span = input.nextElementSibling;
if (!span || !span.classList.contains("error-msg")) {
span = document.createElement("span");
span.className = "error-msg";
input.parentNode.appendChild(span);
}
span.textContent = message;
}

// Password restriction: numbers only + max 10 digits
document.querySelectorAll('input[type="password"]').forEach(input => {
input.addEventListener("input", function () {
this.value = this.value.replace(/[^0-9]/g, '').slice(0, 10);
});
});

// Login form validation
document.querySelector(".sign-in form").addEventListener("submit", function(e) {
e.preventDefault();
if (validateLogin()) {
this.reset();
}
});

function validateLogin() {
const name = document.getElementById("username");
const password = document.getElementById("password1");

let isValid = true;

[name, password].forEach(input => {
input.classList.remove("error", "success", "shake");
const nextSpan = input.nextElementSibling;
if (nextSpan && nextSpan.classList.contains("error-msg")) nextSpan.textContent = "";
});

if (name.value.trim() === "") {
isValid = false;
addError(name, "Username cannot be empty");
} else {
addSuccess(name);
}

const passValue = password.value.trim();
if (!/^\d{6,10}$/.test(passValue)) {
isValid = false;
addError(password, "Password must be 6-10 digits (numbers only)");
} else {
addSuccess(password);
}

return isValid;
}