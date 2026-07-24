const form = document.getElementById("studentForm");
const studentList = document.getElementById("studentList");
const count = document.getElementById("count");
const empty = document.getElementById("empty");
const message = document.getElementById("message");
const search = document.getElementById("search");
let students = [];
let editIndex = -1;
function displayStudents(list = students) {
    studentList.innerHTML = "";
    if (list.length === 0) {
        empty.style.display = "block";
    } else {
        empty.style.display = "none";
    }
    count.textContent = students.length;
    list.forEach(function (student, index) {
        const row = document.createElement("tr");
        row.innerHTML = `
        <td>${student.name}</td>
        <td>${student.roll}</td>
        <td>${student.age}</td>
        <td>${student.course}</td>
        <td>${student.email}</td>
        <td>
            <button class="editBtn">Edit</button>
            <button class="deleteBtn">Delete</button>
        </td>
        `;
        const deleteBtn = row.querySelector(".deleteBtn");
        deleteBtn.addEventListener("click", function () {
            if (confirm("Are you sure you want to delete this student?")) {
                const realIndex = students.findIndex(function (s) {
                    return s.roll === student.roll;
                });
                students.splice(realIndex, 1);
                displayStudents();
            }
        });
        const editBtn = row.querySelector(".editBtn");
        editBtn.addEventListener("click", function () {
            document.getElementById("name").value = student.name;
            document.getElementById("roll").value = student.roll;
            document.getElementById("age").value = student.age;
            document.getElementById("course").value = student.course;
            document.getElementById("email").value = student.email;
            editIndex = students.findIndex(function (s) {
                return s.roll === student.roll;
            });
        });
        studentList.appendChild(row);
    });
}
form.addEventListener("submit", function (e) {
    e.preventDefault();
    const name = document.getElementById("name").value.trim();
    const roll = document.getElementById("roll").value.trim();
    const age = document.getElementById("age").value.trim();
    const course = document.getElementById("course").value.trim();
    const email = document.getElementById("email").value.trim();
    message.textContent = "";
    if (!name || !roll || !age || !course || !email) {
        message.textContent = "Please fill all fields.";
        return;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        message.textContent = "Invalid email.";
        return;
    }
    if (Number(age) <= 15) {
        message.textContent = "Age must be greater than 15.";
        return;
    }
    const duplicate = students.find(function (student, index) {
        return student.roll === roll && index !== editIndex;
    });
    if (duplicate) {
        message.textContent = "Roll number already exists.";
        return;
    }
    const student = {
        name,
        roll,
        age,
        course,
        email
    };
    if (editIndex === -1) {
        students.push(student);
    } else {
        students[editIndex] = student;
        editIndex = -1;
    }
    form.reset();
    displayStudents();
});
search.addEventListener("input", function () {
    const value = search.value.toLowerCase();
    const filtered = students.filter(function (student) {
        return (
            student.name.toLowerCase().includes(value) ||
            student.roll.includes(value) ||
            student.course.toLowerCase().includes(value)
        );
    });
    displayStudents(filtered);
});
const sortAZ = document.getElementById("sortAZ");
if (sortAZ) {
    sortAZ.addEventListener("click", function () {
        students.sort(function (a, b) {
            return a.name.localeCompare(b.name);
        });
        displayStudents();
    });
}
const sortZA = document.getElementById("sortZA");
if (sortZA) {
    sortZA.addEventListener("click", function () {
        students.sort(function (a, b) {
            return b.name.localeCompare(a.name);
        });
        displayStudents();
    });
}
const darkMode = document.getElementById("darkMode");
if (darkMode) {
    darkMode.addEventListener("click", function () {
        document.body.classList.toggle("dark");
    });
}
displayStudents();