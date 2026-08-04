const students = require("../models/data");

function getStudents(req, res) {
  res.render("students", { students });
}

function getStudent(req, res) {
  const id = Number(req.params.id);

  const student = students.find((student) => student.id === id);

  if (!student) {
    return res.send("Student Not Found");
  }

  res.render("student", {
    student,
  });
}

function showAddStudent(req, res) {
  res.render("addStudent");
}

function addStudent(req, res) {
  students.push({
    id: students.length + 1,
    name: req.body.name,
    age: req.body.age,
    course: req.body.course,
  });

  res.redirect("/students");
}

function showEditStudent(req, res) {
  const id = Number(req.params.id);

  const student = students.find((student) => student.id === id);

  if (!student) {
    return res.send("Student Not Found");
  }

  res.render("editStudent", {
    student,
  });
}

function updateStudent(req, res) {
    const id = Number(req.params.id);

    const student = students.find(student => student.id === id);

    if (!student) {
        return res.send("Student Not Found");
    }

    student.name = req.body.name;
    student.age = req.body.age;
    student.course = req.body.course;

    res.redirect("/students");
}

function showDeleteStudent(req, res) {
  const id = Number(req.params.id);

  const student = students.find((student) => student.id === id);

  if (!student) {
    return res.send("Student Not Found");
  }

  students.splice(students.indexOf(student), 1);

  res.redirect("/students");
}

module.exports = {
  getStudents,
  showAddStudent,
  addStudent,
  getStudent,
  showEditStudent,
  updateStudent,
  showDeleteStudent,
};
