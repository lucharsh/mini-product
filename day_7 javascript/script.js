
// Variables and Data Types

let companyName = "Exotic Infotech";
const passingMarks = 40;

let products = [
    "Antivirus",
    "Firewall",
    "VPN Security"
];

// Conditions

function checkResult(marks) {

    if (marks >= passingMarks) {
        return "Pass";
    } 
    else {
        return "Fail";
    }

}

// Functions and DOM

function showStudent(name, marks, result) {

    let studentList = document.getElementById("studentList");

    studentList.innerHTML +=
        "<p>Name: " + name +
        " | Marks: " + marks +
        " | Result: " + result + "</p>";

}

// Add Student Button

function addStudent() {

    let name = document.getElementById("studentName").value;

    let marks = Number(document.getElementById("marks").value);

    if (name === "" || document.getElementById("marks").value === "") {
        alert("Please enter name and marks");
        return;
    }

    let result = checkResult(marks);

    showStudent(name, marks, result);

}

// For Loop – Display Cyber Products

for (let i = 0; i < products.length; i++) {

    document.getElementById("productList").innerHTML +=
        "<p>Product: " + products[i] + "</p>";

}
