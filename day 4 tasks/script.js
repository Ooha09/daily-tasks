
// REGISTER

let registerForm = document.getElementById("registerForm");

if (registerForm) {

    registerForm.addEventListener("submit", function(e) {

        e.preventDefault();

        let name = document.getElementById("name").value;
        let email = document.getElementById("email").value;
        let password = document.getElementById("password").value;

        let users = JSON.parse(localStorage.getItem("users")) || [];

        let exists = users.find(user => user.email === email);

        if (exists) {
            alert("Email already registered!");
            return;
        }

        let user = {
            name: name,
            email: email,
            password: password
        };

        users.push(user);

        localStorage.setItem("users", JSON.stringify(users));

        alert("Registration Successful!");

        window.location.href = "login.html";

    });
}


// LOGIN

let loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", function(e) {

        e.preventDefault();

        let email = document.getElementById("loginEmail").value;
        let password = document.getElementById("loginPassword").value;

        let users = JSON.parse(localStorage.getItem("users")) || [];

        let validUser = users.find(user =>
            user.email === email && user.password === password
        );

        if (validUser) {

            localStorage.setItem("loggedInUser", JSON.stringify(validUser));

            alert("Login Successful!");

            window.location.href = "home.html";

        } else {

            alert("Invalid Email or Password!");

        }

    });
}


// HOME PAGE

let welcomeUser = document.getElementById("welcomeUser");

if (welcomeUser) {

    let currentUser = JSON.parse(localStorage.getItem("loggedInUser"));

    if (!currentUser) {

        window.location.href = "login.html";

    } else {

        welcomeUser.innerHTML = "Hello " + currentUser.name;

    }

}


// LOGOUT

function logout() {

    localStorage.removeItem("loggedInUser");

    alert("Logout Successful!");

    window.location.href = "login.html";

}
