let employees = [];

const form = document.getElementById("employeeForm");
const nameInput = document.getElementById("empName");
const emailInput = document.getElementById("empEmail");
const deptInput = document.getElementById("empDept");
const salaryInput = document.getElementById("empSalary");

const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const salaryError = document.getElementById("salaryError");

const employeeList = document.getElementById("employeeList");
const totalEl = document.getElementById("totalEmployees");
const avgEl = document.getElementById("avgSalary");
const maxEl = document.getElementById("maxSalary");

// Helper function to format salary in INR.
function formatINR(value) {
  return "₹" + Number(value).toLocaleString("en-IN");
}

function clearErrors() {
  nameError.textContent = "";
  emailError.textContent = "";
  salaryError.textContent = "";
}

function validateName(name) {
  const trimmedName = name.trim();

  if (trimmedName === "") {
    nameError.textContent = "Employee name is required.";
    return false;
  }
  if (trimmedName.length < 3 || trimmedName.length > 50) {
    nameError.textContent = "Name must be between 3 and 50 characters.";
    return false;
  }

  // Allows letters, single spaces, apostrophes, and hyphens between name parts (no numbers or symbols).
  const nameRegex = /^[A-Za-z]+(?:['-][A-Za-z]+)*(?: [A-Za-z]+(?:['-][A-Za-z]+)*)*$/;
  if (!nameRegex.test(trimmedName)) {
    nameError.textContent = "Enter a real name using letters, single spaces, hyphens, or apostrophes.";
    return false;
  }

  // Rejects obvious repeated-letter junk like "aaa" or "jjj".
  const repeatedCharRegex = /(.)\1{2,}/i;
  if (repeatedCharRegex.test(trimmedName.replace(/\s+/g, ""))) {
    nameError.textContent = "Name looks invalid (too many repeated letters).";
    return false;
  }

  nameError.textContent = "";
  return true;
}

function validateEmail(email) {
  const trimmedEmail = email.trim().toLowerCase();

  if (trimmedEmail === "") {
    emailError.textContent = "Email is required.";
    return false;
  }

  // Matches local@domain.tld with no spaces, one @, and a 2+ letter extension.
  const emailRegex = /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/;
  if (!emailRegex.test(trimmedEmail)) {
    emailError.textContent = "Enter a valid email like name@company.com.";
    return false;
  }

  const [localPart, domainPart] = trimmedEmail.split("@");

  // Rejects all-number usernames like "00@gmail.com".
  if (/^\d+$/.test(localPart)) {
    emailError.textContent = "Email username cannot be only numbers.";
    return false;
  }

  // Catches common typos for popular email providers.
  const domainTypos = {
    "gmil.com": "gmail.com",
    "gmial.com": "gmail.com",
    "gmai.com": "gmail.com",
    "yaho.com": "yahoo.com",
    "hotmial.com": "hotmail.com"
  };
  if (domainTypos[domainPart]) {
    emailError.textContent = `Did you mean ${localPart}@${domainTypos[domainPart]}?`;
    return false;
  }

  emailError.textContent = "";
  return true;
}

function validateForm(name, email, salary) {
  clearErrors();

  const isNameValid = validateName(name);
  const isEmailValid = validateEmail(email);

  let isSalaryValid = true;
  if (!Number.isFinite(salary) || salary <= 0) {
    salaryError.textContent = "Salary must be greater than 0.";
    isSalaryValid = false;
  }

  return isNameValid && isEmailValid && isSalaryValid;
}

function renderStats() {
  totalEl.textContent = String(employees.length);
  if (employees.length === 0) {
    avgEl.textContent = "₹0";
    maxEl.textContent = "₹0";
    return;
  }
  let sum = 0;
  let max = -Infinity;
  employees.forEach((emp) => {
    sum += emp.salary;
    if (emp.salary > max) max = emp.salary;
  });
  avgEl.textContent = formatINR(Math.round(sum / employees.length));
  maxEl.textContent = formatINR(max);
}

function deleteEmployee(id) {
  employees = employees.filter((emp) => emp.id !== id);
  render();
}

function renderEmployees() {
  employeeList.replaceChildren();
  employees.forEach((emp) => {
    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML = `
      <h3>${emp.name}</h3>
      <p>${emp.email}</p>
      <p>Dept: <strong>${emp.department}</strong></p>
      <p>Salary: <strong>${formatINR(emp.salary)}</strong></p>
    `;
    const delBtn = document.createElement("button");
    delBtn.type = "button";
    delBtn.className = "btn-danger";
    delBtn.textContent = "Delete";
    delBtn.addEventListener("click", () => deleteEmployee(emp.id));
    card.appendChild(delBtn);
    employeeList.appendChild(card);
  });
}

function render() {
  renderStats();
  renderEmployees();
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  const department = deptInput.value;
  const salary = Number(salaryInput.value);

  if (!validateForm(name, email, salary)) return;

  employees.push({
    id: Date.now(),
    name,
    email: email.toLowerCase(),
    department,
    salary
  });

  form.reset();
  render();
});

nameInput.addEventListener("input", () => {
  nameError.textContent = "";
});

emailInput.addEventListener("input", () => {
  emailError.textContent = "";
});

salaryInput.addEventListener("input", () => {
  salaryError.textContent = "";
});
