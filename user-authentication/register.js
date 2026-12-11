
// DOM Selectors
const registerForm = document.getElementById("registerForm");

const fullName = document.getElementById("fullName");
const username = document.getElementById("username");
const email = document.getElementById("email");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");

const message = document.getElementById("message");

// Keyboard Event
username.addEventListener("keyup", function() {
    username.value = username.value.trimStart();
});

// Mouse Event
registerForm.addEventListener("mouseover", function() {
    registerForm.style.transition = "0.3s";
});

// Form Event
registerForm.addEventListener("submit", function(event) {

    event.preventDefault();

    // Reading input values
    const nameValue = fullName.value.trim();
    const userValue = username.value.trim();
    const emailValue = email.value.trim();
    const passValue = password.value;
    const confirmValue = confirmPassword.value;

    // Form validation
    if (!nameValue || !userValue || !emailValue ||
        !passValue || !confirmValue) {

        showMessage("Please fill all fields", "red");
        return;
    }

    if (passValue.length < 6) {
        showMessage("Password must contain at least 6 characters", "red");
        return;
    }

    if (passValue !== confirmValue) {
        showMessage("Passwords do not match!", "red");
        return;
    }

    // Check existing users
    let users = JSON.parse(localStorage.getItem("users")) || [];

    const existingUser = users.find(function(user) {
        return user.username.toLowerCase() === userValue.toLowerCase();
    });

    if (existingUser) {
        showMessage("Username already exists!", "red");
        return;
    }

    // Create user object
    const user = {
        fullName: nameValue,
        username: userValue,
        email: emailValue,
        password: passValue
    };

    // Store user in Local Storage
    users.push(user);

    localStorage.setItem("users", JSON.stringify(users));

    // Demonstrating DOM manipulation
    message.innerHTML = "<b>Registration Successful!</b>";
    message.style.color = "green";

    // Remove form after successful registration
    registerForm.reset();

    // Navigate to login page
    setTimeout(function() {
        window.location.href = "login.html";
    }, 1500);

});

// Function to display messages
function showMessage(text, color) {
    message.textContent = text;
    message.style.color = color;
}
