function showSignup() {
    document.getElementById('login-box').style.display = 'none';
    document.getElementById('signup-box').style.display = 'block';
}

function showLogin() {
    document.getElementById('login-box').style.display = 'block';
    document.getElementById('signup-box').style.display = 'none';
}

function signupSuccess(event) {
    event.preventDefault(); // Prevent actual form submission
    alert("✅ You signed up successfully!");
    showLogin(); // Switch to login form after signup
}

function loginSuccess(event) {
    event.preventDefault(); // Prevent actual form submission
    alert("✅ You logged in successfully!");
}
