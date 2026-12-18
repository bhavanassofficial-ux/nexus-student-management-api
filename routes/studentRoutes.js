const express = require("express");
const router = express.Router();

const {
    getAllStudents,
    addStudent,
    updateStudent,
    deleteStudent
} = require("../controllers/studentController");

// Get all students
router.get("/", getAllStudents);

// Register a student
router.post("/", addStudent);

// Update student
router.put("/:id", updateStudent);

// Delete student
router.delete("/:id", deleteStudent);

module.exports = router;