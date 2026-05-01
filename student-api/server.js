// - Functionality
// - Code quality
// - Error handling
// - Understanding of REST

// ---

// ## ⚠️ Notes

// - No external libraries (except Express)
// - No database
// - No copying

// ---

// # dummy data

// let students = [
// {
// id: 1,
// name: "Aman",
// course: "MERN",
// age: 21
// },
// {
// id: 2,
// name: "Riya",
// course: "Data Science",
// age: 22
// },
// {
// id: 3,
// name: "Karan",
// course: "DevOps",
// age: 23
// },
// {
// id: 4,
// name: "Sneha",
// course: "UI/UX",
// age: 20
// }
// ]

const express = require("express");
const app = express();

app.use(express.json());

// #dummy data
let students = [
  { id: 1, name: "Aman", course: "MERN", age: 21 },
  { id: 2, name: "Riya", course: "Data Science", age: 22 },
  { id: 3, name: "Karan", course: "DevOps", age: 23 },
  { id: 4, name: "Sneha", course: "UI/UX", age: 20 }
];

//get all students...
app.get("/students", (req, res) => {
  res.json(students);
});

// get one
app.get("/students/:id", (req, res) => {
  const student = students.find(s => s.id == req.params.id);
  student ? res.json(student) : res.status(404).json({ msg: "Not Found" });
});

//post method 
app.post("/students", (req, res) => {
  const { name, course, age } = req.body;

  if (!name || !course || !age)
    return res.status(400).json({ msg: "All fields required" });

  const student = {
    id: students.length + 1,
    name,
    course,
    age
  };

  students.push(student);
  res.status(201).json(student);
});

//put method
app.put("/students/:id", (req, res) => {
  const student = students.find(s => s.id == req.params.id);

  if (!student)
    return res.status(404).json({ msg: "Not Found" });

  Object.assign(student, req.body);
  res.json(student);
});

//for deleting
app.delete("/students/:id", (req, res) => {
  students = students.filter(s => s.id != req.params.id);
  res.json({ msg: "Deleted" });
});

app.listen(3000, () => console.log("Server running"));
