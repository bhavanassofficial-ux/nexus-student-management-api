const db = require("../config/db");

// ==========================================
// 1. GET ALL STUDENTS
// ==========================================

exports.getAllStudents = (req, res) => {
    db.query("SELECT * FROM students", (err, results) => {
        if (err) {
            return res.status(500).json({
                error: err.message
            });
        }

        res.status(200).json(results);
    });
};


// ==========================================
// 2. REGISTER A NEW STUDENT
// ==========================================

exports.addStudent = (req, res) => {
    const { name, email, phone, course, department } = req.body;

    if (!name || !email) {
        return res.status(400).json({
            message: "Name and email are required"
        });
    }

    const sql = `
        INSERT INTO students 
        (name, email, phone, course, department)
        VALUES (?, ?, ?, ?, ?)
    `;

    db.query(
        sql,
        [name, email, phone, course, department],
        (err, result) => {

            if (err) {
                if (err.code === "ER_DUP_ENTRY") {
                    return res.status(409).json({
                        message: "Email already exists. Please use a different email."
                    });
                }

                return res.status(500).json({
                    error: err.message
                });
            }

            res.status(201).json({
                message: "Student registered successfully!",
                studentId: result.insertId
            });
        }
    );
};


// ==========================================
// 3. UPDATE STUDENT DETAILS
// ==========================================

exports.updateStudent = (req, res) => {
    const { id } = req.params;

    const { name, email, phone, course, department } = req.body;

    const sql = `
        UPDATE students
        SET name = ?, email = ?, phone = ?, course = ?, department = ?
        WHERE id = ?
    `;

    db.query(
        sql,
        [name, email, phone, course, department, id],
        (err, result) => {

            if (err) {
                if (err.code === "ER_DUP_ENTRY") {
                    return res.status(409).json({
                        message: "Email already exists."
                    });
                }

                return res.status(500).json({
                    error: err.message
                });
            }

            if (result.affectedRows === 0) {
                return res.status(404).json({
                    message: "Student not found"
                });
            }

            res.status(200).json({
                message: "Student updated successfully!"
            });
        }
    );
};


// ==========================================
// 4. DELETE STUDENT
// ==========================================

exports.deleteStudent = (req, res) => {
    const { id } = req.params;

    db.query(
        "DELETE FROM students WHERE id = ?",
        [id],
        (err, result) => {

            if (err) {
                return res.status(500).json({
                    error: err.message
                });
            }

            if (result.affectedRows === 0) {
                return res.status(404).json({
                    message: "Student not found"
                });
            }

            res.status(200).json({
                message: "Student deleted successfully!"
            });
        }
    );
};