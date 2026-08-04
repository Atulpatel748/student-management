const express = require("express");
const router = express.Router();

const {
  getStudents,
  showAddStudent,
  addStudent,
  getStudent,
  showEditStudent,
  updateStudent,
  showDeleteStudent,
} = require("../controllers/studentController");

router.get("/", getStudents);
router.get("/add", showAddStudent);
router.post("/add", addStudent);
router.get("/edit/:id", showEditStudent);
router.post("/edit/:id", updateStudent);
router.post("/delete/:id", showDeleteStudent);
router.get("/:id", getStudent);

module.exports = router;
