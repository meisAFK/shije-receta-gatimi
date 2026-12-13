const registerForm = document.getElementById("register-form");

if (registerForm) {
    registerForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const password = document.getElementById("password").value;
        const confirmPassword = document.getElementById("confirm-password").value;

        if (password.length < 8) {
            alert("Fjalëkalimi duhet të ketë minimum 8 karaktere!");
        } else if (password !== confirmPassword) {
            alert("Fjalëkalimet nuk përputhen!");
        } else {
            alert("Validimi përfundoi me sukses!");
        }
    });
}
const loginForm = document.getElementById("login-form");

if (loginForm) {
    loginForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const password = document.getElementById("password").value;

        if (password.length < 8) {
            alert("Fjalëkalimi duhet të ketë minimum 8 karaktere!");
        } else {
            alert("Validimi i kyçjes përfundoi me sukses!");
            window.location.href = "index.html";
        }
    });
}

// Show/Hide Password
const toggleButtons = document.querySelectorAll(".toggle-password");

toggleButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        const passwordInput = document.getElementById(button.dataset.target);

        if (passwordInput.type === "password") {
            passwordInput.type = "text";
            button.textContent = "Fshih";
        } else {
            passwordInput.type = "password";
            button.textContent = "Shfaq";
        }
    });
});