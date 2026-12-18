
console.log("JavaScript is connected");

const API_URL = "http://localhost:5000/api/students";

const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const rollNumber = document.getElementById('roll.no');
const standardInput = document.getElementById('standard');

const studentForm = document.getElementById('studentForm');
const studentList = document.getElementById('studentList');
const submitButton = document.getElementById('submit');

let students = [];
let editingStudentId = null;


// fetch all students 

async function loadStudents() {
    try {
        const response = await fetch(API_URL);
        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Failed to fetch students");
        }

        students = result.data;
        renderStudents();

    } catch (error) {
        console.error("Error loading students:", error);
        alert("Could not load students. Check if your backend is running.");
    }
}


// ADD STUDENT / UPDATE STUDENT

studentForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const rollNo = rollNumber.value.trim();
    const standard = standardInput.value;

    const studentData = {
        name: name,
        rollNumber: rollNo,
        email: email,
        standard: standard
    };

    try {
        let response;

        if (editingStudentId !== null) {

            response = await fetch(`${API_URL}/${editingStudentId}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(studentData)
            });

        } else {

            response = await fetch(API_URL, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(studentData)
            });
        }

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Request failed");
        }

        alert(result.message);

        editingStudentId = null;
        submitButton.textContent = "Add Student";

        studentForm.reset();

        await loadStudents();

    } catch (error) {
        console.error("Error saving student:", error);
        alert(error.message);
    }
});


// DISPLAY STUDENTS

function renderStudents() {

    studentList.innerHTML = '';

    students.forEach((student) => {

        const row = document.createElement('tr');
        row.className = 'border-b';

        const nameCell = document.createElement('td');
        const rollNoCell = document.createElement('td');
        const emailCell = document.createElement('td');
        const standardCell = document.createElement('td');
        const actionsCell = document.createElement('td');

        nameCell.textContent = student.name;
        rollNoCell.textContent = student.rollNumber;
        emailCell.textContent = student.email;
        standardCell.textContent = student.standard;

        nameCell.className = 'p-3';
        rollNoCell.className = 'p-3';
        emailCell.className = 'p-3';
        standardCell.className = 'p-3';
        actionsCell.className = 'p-3 relative';

        // THREE DOT MENU

        const menuButton = document.createElement('button');
        menuButton.type = 'button';
        menuButton.textContent = '⋮';
        menuButton.className = 'text-2xl px-3 hover:bg-gray-200 rounded';

        const menu = document.createElement('div');
        menu.className = 'hidden absolute right-0 top-12 bg-white shadow-lg border rounded w-28 z-10';

        // EDIT BUTTON

        const editButton = document.createElement('button');
        editButton.type = 'button';
        editButton.textContent = 'Edit';
        editButton.className = 'block w-full text-left p-2 hover:bg-gray-100';

        editButton.addEventListener('click', () => {
            editStudent(student.id);
            menu.classList.add('hidden');
        });

        // DELETE BUTTON

        const deleteButton = document.createElement('button');
        deleteButton.type = 'button';
        deleteButton.textContent = 'Delete';
        deleteButton.className = 'block w-full text-left p-2 text-red-600 hover:bg-gray-100';

        deleteButton.addEventListener('click', () => {
            deleteStudent(student.id);
        });

        // TOGGLE MENU

        menuButton.addEventListener('click', () => {
            menu.classList.toggle('hidden');
        });

        menu.appendChild(editButton);
        menu.appendChild(deleteButton);

        actionsCell.appendChild(menuButton);
        actionsCell.appendChild(menu);

        row.appendChild(nameCell);
        row.appendChild(rollNoCell);
        row.appendChild(emailCell);
        row.appendChild(standardCell);
        row.appendChild(actionsCell);

        studentList.appendChild(row);
    });
}


// EDIT STUDENT

function editStudent(id) {

    const student = students.find(
        student => student.id === id
    );

    if (!student) return;

    nameInput.value = student.name;
    rollNumber.value = student.rollNumber;
    emailInput.value = student.email;
    standardInput.value = student.standard;

    editingStudentId = id;

    submitButton.textContent = 'Update Student';

    nameInput.focus();
}


// DELETE STUDENT

async function deleteStudent(id) {

    const confirmDelete = confirm(
        'Are you sure you want to delete this student?'
    );

    if (!confirmDelete) return;

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Could not delete student");
        }

        alert(result.message);

        await loadStudents();

    } catch (error) {
        console.error("Error deleting student:", error);
        alert(error.message);
    }
}


// LOAD STUDENTS WHEN PAGE OPENS

loadStudents();