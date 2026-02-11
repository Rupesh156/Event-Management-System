/**
 * auth.js - Login, Signup, and Logout logic
 * Handles form submissions for login.html and signup.html
 */

// --- LOGIN ---
var loginForm = document.getElementById("loginForm");
if (loginForm) {
  // If already logged in, go to dashboard
  if (isLoggedIn()) {
    window.location.href = "dashboard.html";
  }

  loginForm.addEventListener("submit", function (e) {
    e.preventDefault();

    var userId = document.getElementById("userId").value.trim();
    var password = document.getElementById("password").value.trim();
    var errorEl = document.getElementById("loginError");

    // Clear previous errors
    errorEl.textContent = "";

    // Validate inputs
    if (!userId || !password) {
      errorEl.textContent = "Please enter both User ID and Password.";
      return;
    }

    // Check against stored users
    var users = JSON.parse(localStorage.getItem("users")) || [];
    var found = null;
    for (var i = 0; i < users.length; i++) {
      if (users[i].username === userId && users[i].password === password) {
        found = users[i];
        break;
      }
    }

    if (found) {
      // Save session and redirect to dashboard
      setSession(found);
      window.location.href = "dashboard.html";
    } else {
      errorEl.textContent = "Invalid User ID or Password.";
    }
  });

  // Cancel button clears the form
  var cancelBtn = document.getElementById("cancelBtn");
  if (cancelBtn) {
    cancelBtn.addEventListener("click", function () {
      document.getElementById("userId").value = "";
      document.getElementById("password").value = "";
      document.getElementById("loginError").textContent = "";
    });
  }
}

// --- SIGNUP ---
var signupForm = document.getElementById("signupForm");
if (signupForm) {
  signupForm.addEventListener("submit", function (e) {
    e.preventDefault();

    var name = document.getElementById("signupName").value.trim();
    var email = document.getElementById("signupEmail").value.trim();
    var password = document.getElementById("signupPassword").value.trim();
    var errorEl = document.getElementById("signupError");

    // Clear previous errors
    errorEl.textContent = "";

    // Validate inputs
    if (!name || !email || !password) {
      errorEl.textContent = "All fields are required.";
      return;
    }

    // Create a username from the name (lowercase, no spaces)
    var username = name.toLowerCase().replace(/\s+/g, "");

    // Check if username already exists
    var users = JSON.parse(localStorage.getItem("users")) || [];
    for (var i = 0; i < users.length; i++) {
      if (users[i].username === username) {
        errorEl.textContent = "Username '" + username + "' already exists. Try a different name.";
        return;
      }
    }

    // Add new user
    var newUser = {
      username: username,
      password: password,
      name: name,
      email: email,
      role: "user"
    };
    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));

    // Show success and redirect to login
    alert("Account created! Your username is: " + username);
    window.location.href = "login.html";
  });
}
