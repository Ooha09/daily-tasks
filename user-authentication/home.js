
// Retrieve login session from Session Storage
const loggedInUser = JSON.parse(
    sessionStorage.getItem("loggedInUser")
);

// Prevent unauthorized access
if (!loggedInUser) {

    window.location.replace("login.html");

} else {

    // Display welcome message
    document.getElementById("welcomeMessage").textContent =
        "Welcome, " + loggedInUser.fullName + "!";

    document.getElementById("userName").textContent =
        "Full Name: " + loggedInUser.fullName;

    document.getElementById("userUsername").textContent =
        "Username: " + loggedInUser.username;

    document.getElementById("userEmail").textContent =
        "Email: " + loggedInUser.email;

}

// Logout Function (Attribute Way)
function logout() {

    // Remove login session
    sessionStorage.removeItem("loggedInUser");

    // Clear all session storage
    sessionStorage.clear();

    alert("You have logged out successfully!");

    // Redirect to login page
    window.location.replace("login.html");

}

// Demonstrating DOM element creation
const extraMessage = document.createElement("p");

extraMessage.textContent = "Thank you for using our application!";

extraMessage.style.color = "#667eea";
extraMessage.style.marginTop = "20px";

// Add element to page
document.querySelector(".container").appendChild(extraMessage);

// Demonstrating DOM element removal
setTimeout(function() {
    extraMessage.remove();
}, 5000);
