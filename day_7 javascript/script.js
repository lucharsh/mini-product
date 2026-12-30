// Variables and Data Types
let companyName = "Exotic Infotech";
const passingMarks = 40;

let products = [
    "Antivirus",
    "Firewall",
    "VPN Security"
];

let studentCount = 0;

// Conditions
function checkResult(marks) {
    if (marks >= passingMarks) {
        return "Pass";
    } else {
        return "Fail";
    }
}

// Show student as a table row
function showStudent(name, marks, result) {
    let studentList = document.getElementById("studentList");
    studentCount++;

    let cssClass = result === "Pass" ? "pass" : "fail";

    studentList.innerHTML +=
        "<tr>" +
        "<td>" + studentCount + "</td>" +
        "<td>" + name + "</td>" +
        "<td>" + marks + "</td>" +
        "<td class='" + cssClass + "'>" + result + "</td>" +
        "</tr>";
}

// Add Student Button
function addStudent() {
    let nameInput = document.getElementById("studentName");
    let marksInput = document.getElementById("marks");

    let name = nameInput.value.trim();
    let marks = Number(marksInput.value);

    if (name === "" || marksInput.value === "") {
        alert("Please enter name and marks");
        return;
    }

    let result = checkResult(marks);
    showStudent(name, marks, result);

    nameInput.value = "";
    marksInput.value = "";
    nameInput.focus();
}

// For Loop – Display Cyber Products
for (let i = 0; i < products.length; i++) {
    document.getElementById("productList").innerHTML +=
        "<div class='product-card'>" + products[i] + "</div>";
}