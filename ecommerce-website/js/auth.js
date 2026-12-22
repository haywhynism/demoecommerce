document.addEventListener("DOMContentLoaded", () => {
  MONO.mountShell();
  const signup = document.getElementById("signup-form"),
    login = document.getElementById("login-form");
  if (signup)
    signup.onsubmit = (e) => {
      e.preventDefault();
      const f = new FormData(signup),
        name = f.get("name").trim(),
        email = f.get("email").trim().toLowerCase(),
        password = f.get("password"),
        confirm = f.get("confirm"),
        status = document.getElementById("auth-status");
      status.className = "form-error";
      if (!name || !email || !password || !confirm) {
        status.textContent = "Please complete every field.";
        return;
      }
      if (!/^\S+@\S+\.\S+$/.test(email)) {
        status.textContent = "Enter a valid email address.";
        return;
      }
      if (
        password.length < 8 ||
        !/[A-Z]/.test(password) ||
        !/[0-9]/.test(password)
      ) {
        status.textContent =
          "Password needs 8 characters, one uppercase letter, and one number.";
        return;
      }
      if (password !== confirm) {
        status.textContent = "Passwords do not match.";
        return;
      }
      const users = MONO.store.get("mono_users", []);
      if (users.some((u) => u.email === email)) {
        status.textContent = "An account already exists with this email.";
        return;
      }
      users.push({ name, email, password });
      MONO.store.set("mono_users", users);
      status.className = "form-success";
      status.textContent = "Account created! Redirecting…";
      setTimeout(() => (location.href = "login.html"), 900);
    };
  if (login)
    login.onsubmit = (e) => {
      e.preventDefault();
      const f = new FormData(login),
        email = f.get("email").trim().toLowerCase(),
        password = f.get("password"),
        status = document.getElementById("auth-status");
      const users = MONO.store.get("mono_users", []),
        u = users.find((u) => u.email === email && u.password === password);
      if (!u) {
        status.className = "form-error";
        status.textContent = "Incorrect email or password.";
        return;
      }
      MONO.store.set("mono_session", { name: u.name, email: u.email });
      status.className = "form-success";
      status.textContent = "Welcome back! Redirecting…";
      setTimeout(() => (location.href = "index.html"), 700);
    };
});
