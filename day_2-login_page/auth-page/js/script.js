const tabs = document.querySelector(".tabs");
const tabBtns = document.querySelectorAll(".tabs__btn");
const forms = document.querySelectorAll(".form");

/* ----- Switch between Login and Signup ----- */
function showForm(id) {
  forms.forEach(f => f.classList.toggle("active", f.id === id));
  tabBtns.forEach(b => b.classList.toggle("active", b.dataset.target === id));
  tabs.classList.toggle("signup", id === "signup");
}

tabBtns.forEach(btn =>
  btn.addEventListener("click", () => showForm(btn.dataset.target))
);

document.querySelectorAll("[data-switch]").forEach(link =>
  link.addEventListener("click", e => {
    e.preventDefault();
    showForm(link.dataset.switch);
  })
);

/* ----- Show / Hide password ----- */
document.querySelectorAll(".toggle").forEach(btn =>
  btn.addEventListener("click", () => {
    const input = btn.previousElementSibling;
    const hidden = input.type === "password";
    input.type = hidden ? "text" : "password";
    btn.textContent = hidden ? "Hide" : "Show";
    btn.setAttribute("aria-label", hidden ? "Hide password" : "Show password");
  })
);

/* ----- Validation helpers ----- */
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function setState(input, message) {
  const field = input.closest(".field");
  field.querySelector(".error").textContent = message;
  field.classList.toggle("invalid", Boolean(message));
  field.classList.toggle("valid", !message);
  return !message;
}

function clearStates(form) {
  form.querySelectorAll(".field").forEach(f => f.classList.remove("valid", "invalid"));
  form.querySelectorAll(".error").forEach(e => (e.textContent = ""));
}

function showSuccess(form, text) {
  const box = form.querySelector(".success");
  box.textContent = text;
  box.classList.add("show");
  form.reset();
  clearStates(form);
  form.querySelectorAll(".toggle").forEach(t => (t.textContent = "Show"));
  form.querySelectorAll(".password-box input").forEach(i => (i.type = "password"));
  setTimeout(() => box.classList.remove("show"), 4000);
}

/* ----- Login validation ----- */
document.getElementById("login").addEventListener("submit", e => {
  e.preventDefault();
  const user = document.getElementById("login-user");
  const pass = document.getElementById("login-pass");
  const userValue = user.value.trim();

  const okUser = setState(user,
    userValue === "" ? "Email or username is required" :
    userValue.length < 3 ? "Must be at least 3 characters" : "");

  const okPass = setState(pass,
    pass.value === "" ? "Password is required" :
    pass.value.length < 6 ? "Minimum 6 characters" : "");

  if (okUser && okPass) showSuccess(e.target, "✔ Login successful! Welcome back.");
});

/* ----- Signup validation ----- */
document.getElementById("signup").addEventListener("submit", e => {
  e.preventDefault();
  const name = document.getElementById("su-name");
  const email = document.getElementById("su-email");
  const pass = document.getElementById("su-pass");
  const confirm = document.getElementById("su-confirm");

  const okName = setState(name,
    name.value.trim().length < 3 ? "Enter your full name (min 3 characters)" : "");

  const okEmail = setState(email,
    !emailRegex.test(email.value.trim()) ? "Enter a valid email address" : "");

  const okPass = setState(pass,
    pass.value.length < 6 ? "Minimum 6 characters" : "");

  const okConfirm = setState(confirm,
    confirm.value === "" ? "Please confirm your password" :
    confirm.value !== pass.value ? "Passwords do not match" : "");

  if (okName && okEmail && okPass && okConfirm)
    showSuccess(e.target, "✔ Account created successfully!");
});

/* ----- Clear error while typing ----- */
document.querySelectorAll(".field input").forEach(input =>
  input.addEventListener("input", () => {
    const field = input.closest(".field");
    field.classList.remove("invalid");
    field.querySelector(".error").textContent = "";
  })
);