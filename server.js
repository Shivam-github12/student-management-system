const express = require("express");
const fs = require("fs");

const app = express();
app.use(express.json());

let students = [];

app.get("/", (req, res) => {
    res.send("Student Management System Running");
});

app.get("/students", (req, res) => {
    res.json(students);
});

app.post("/add", (req, res) => {
    const student = req.body;
    students.push(student);
    res.send("Student added");
});

app.delete("/delete/:id", (req, res) => {
    const id = req.params.id;
    students = students.filter(s => s.id != id);
    res.send("Deleted");
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});