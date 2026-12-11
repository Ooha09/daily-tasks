
// DOM Selectors
const loginForm = document.getElementById("loginForm");

const username = document.getElementById("username");
const password = document.getElementById("password");

const message = document.getElementById("message");

// Property Way Event Handling
username.onchange = function() {
    username.style.borderColor = "#667eea";
};

// Click Event using addEventListener
loginForm.addEventListener("click", function() {
    loginForm.style.transition = "0.3s";
});

// Login Form Event
loginForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const userValue = username.value.trim();
    const passValue = password.value;

    // Get registered users from Local Storage
    const users = JSON.parse(localStorage.getItem("users")) || [];

    // Find matching user
    const validUser = users.find(function(user) {
        return user.username.toLowerCase() === userValue.toLowerCase()
            && user.password === passValue;
    });

    if (validUser) {

        // Store logged-in user in Session Storage
        sessionStorage.setItem("loggedInUser", JSON.stringify(validUser));

        message.innerHTML = "<b>Login Successful!</b>";
        message.style.color = "green";

        // Navigate to Home Page
        setTimeout(function() {
            window.location.href = "home.html";
        }, 1000);

    } else {

        message.textContent = "Invalid Username or Password!";
        message.style.color = "red";

    }

});
