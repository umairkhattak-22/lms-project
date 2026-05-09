const db = require("../db");

// ADD
exports.addStudent = (req, res) => {
  db.query("INSERT INTO students SET ?", req.body, (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Student Added" });
  });
};

// GET
exports.getStudents = (req, res) => {
  db.query("SELECT * FROM students", (err, data) => {
    if (err) return res.status(500).json(err);
    res.json(data);
  });
};

// DELETE
exports.deleteStudent = (req, res) => {
  db.query(
    "DELETE FROM students WHERE id=?",
    [req.params.id],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Deleted" });
    }
  );
};

// UPDATE
exports.updateStudent = (req, res) => {
  db.query(
    "UPDATE students SET ? WHERE id=?",
    [req.body, req.params.id],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Updated" });
    }
  );
};