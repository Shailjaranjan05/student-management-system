
const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();

app.use(cors());
app.use(express.json());

const studentsFile = path.join(__dirname, "data", "students.json");

//to get students
app.get("/api/students", (req, res) => {
    const students = JSON.parse(
        fs.readFileSync(studentsFile, "utf-8")
    );

    res.status(200).json({
        success: true,
        count: students.length,
        data: students
    });
});

//to add students
app.post("/api/students", (req, res) => {
    const students = JSON.parse(
        fs.readFileSync(studentsFile, "utf-8")
    );

    const { name, rollNumber, email, standard } = req.body;

    const newStudent = {
        id: Date.now(),
        name,
        rollNumber,
        email,
        standard
    };

    students.push(newStudent);

    fs.writeFileSync(
        studentsFile,
        JSON.stringify(students, null, 2)
    );

    res.status(201).json({
        success: true,
        message: "Student added successfully",
        data: newStudent
    });
});

//to update them
app.put("/api/students/:id", (req, res) => {
    const students = JSON.parse(
        fs.readFileSync(studentsFile, "utf-8")
    );

    const studentId = Number(req.params.id);

    const studentIndex = students.findIndex(
        student => student.id === studentId
    );

    if (studentIndex === -1) {
        return res.status(404).json({
            success: false,
            message: "Student not found"
        });
    }

    students[studentIndex] = {
        ...students[studentIndex],
        ...req.body
    };

    fs.writeFileSync(
        studentsFile,
        JSON.stringify(students, null, 2)
    );

    res.status(200).json({
        success: true,
        message: "Student updated successfully",
        data: students[studentIndex]
    });
});

//to delete them
app.delete("/api/students/:id", (req, res) => {
    const students = JSON.parse(
        fs.readFileSync(studentsFile, "utf-8")
    );

    const studentId = Number(req.params.id);

    const studentIndex = students.findIndex(
        student => student.id === studentId
    );

    if (studentIndex === -1) {
        return res.status(404).json({
            success: false,
            message: "Student not found"
        });
    }

    const deletedStudent = students.splice(studentIndex, 1);

    fs.writeFileSync(
        studentsFile,
        JSON.stringify(students, null, 2)
    );

    res.status(200).json({
        success: true,
        message: "Student deleted successfully",
        data: deletedStudent[0]
    });
});


const usersFile = path.join(__dirname, "data", "users.json");

// login api
app.post("/api/auth/login", (req, res) => {

    const users = JSON.parse(
        fs.readFileSync(usersFile, "utf-8")
    );

    const { email, password } = req.body;

    const user = users.find(
        user => user.email === email && user.password === password
    );

    if (!user) {
        return res.status(401).json({
            success: false,
            message: "Invalid email or password"
        });
    }

    res.status(200).json({
        success: true,
        message: "Login successful",
        user: {
            email: user.email
        }
    });
});

const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
