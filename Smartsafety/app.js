// NETLIFY IDENTITY AUTH

function login() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  netlifyIdentity.login(email, password, true)
    .then(() => window.location.href = "index.html")
    .catch(err => showMessage(err));
}

function signup() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  netlifyIdentity.signup(email, password, true)
    .then(() => showMessage("Account created! You can log in now."))
    .catch(err => showMessage(err));
}

function logout() {
  netlifyIdentity.logout();
  window.location.href = "login.html";
}

function showMessage(msg) {
  document.getElementById("loginMessage").textContent = msg;
}

// Redirect if not logged in
netlifyIdentity.on('init', user => {
  const onDashboard = window.location.pathname.includes("index.html");
  if (!user && onDashboard) window.location.href = "login.html";
});
