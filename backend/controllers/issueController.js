const db = require("../db");

// ISSUE BOOK
exports.issueBook = (req, res) => {
  const { student_id, book_id, issue_date, return_date } = req.body;

  const sql = `
    INSERT INTO issued_books
    (student_id, book_id, issue_date, return_date, status)
    VALUES (?,?,?,?, 'Issued')
  `;

  db.query(sql, [student_id, book_id, issue_date, return_date], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Book Issued" });
  });
};

// GET ISSUED
exports.getIssued = (req, res) => {
  const sql = `
    SELECT i.*, s.full_name, b.book_title
    FROM issued_books i
    JOIN students s ON i.student_id = s.id
    JOIN books b ON i.book_id = b.id
  `;

  db.query(sql, (err, data) => {
    if (err) return res.status(500).json(err);
    res.json(data);
  });
};

// RETURN
exports.returnBook = (req, res) => {
  db.query(
    "UPDATE issued_books SET status='Returned' WHERE id=?",
    [req.params.id],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Returned" });
    }
  );
};