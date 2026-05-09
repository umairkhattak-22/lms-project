const express = require("express");
const cors = require("cors");
const bcrypt = require("bcryptjs");
require("dotenv").config();

const db = require("./db");

const app = express();

app.use(cors());
app.use(express.json());

/* ======================
   TEST ROUTE
====================== */
app.get("/", (req, res) => {
  res.send("📚 Library Backend Running Successfully");
});

/* ======================
   REGISTER
====================== */
app.post("/register", async (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ message: "All fields required" });
  }

  try {
    const hashedPassword = await bcrypt.hash(password, 10);

    db.query(
      "INSERT INTO users (name, email, password) VALUES (?, ?, ?)",
      [name, email, hashedPassword],
      (err) => {
        if (err) return res.status(500).json({ message: err.message });

        res.json({ message: "User Registered Successfully" });
      }
    );
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
});

/* ======================
   LOGIN
====================== */
app.post("/login", (req, res) => {
  const { email, password } = req.body;

  db.query(
    "SELECT * FROM users WHERE email = ?",
    [email],
    async (err, results) => {
      if (err) return res.status(500).json(err);

      if (results.length === 0) {
        return res.status(400).json({ message: "User not found" });
      }

      const user = results[0];
      const isMatch = await bcrypt.compare(password, user.password);

      if (!isMatch) {
        return res.status(400).json({ message: "Invalid password" });
      }

      res.json({ message: "Login successful", user });
    }
  );
});

/* ======================
   BOOKS
====================== */
app.post("/books", (req, res) => {
  const { book_title, author_name, category, quantity } = req.body;

  const qty = Number(quantity || 0);

  if (!book_title || qty <= 0) {
    return res.status(400).json({ message: "Invalid book data" });
  }

  db.query(
    `INSERT INTO books (book_title, author_name, category, quantity, available)
     VALUES (?, ?, ?, ?, ?)`,
    [book_title, author_name, category, qty, qty],
    (err) => {
      if (err) return res.status(500).json(err);

      res.json({ message: "Book Added Successfully" });
    }
  );
});

app.get("/books", (req, res) => {
  db.query("SELECT * FROM books", (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
});

app.delete("/books/:id", (req, res) => {
  db.query("DELETE FROM books WHERE id = ?", [req.params.id], (err) => {
    if (err) return res.status(500).json(err);

    res.json({ message: "Book Deleted Successfully" });
  });
});

/* ======================
   STUDENTS (FIXED)
====================== */
app.post("/students", (req, res) => {
  if (!req.body.student_id || !req.body.full_name) {
    return res.status(400).json({ message: "Student ID & Name required" });
  }

  db.query("INSERT INTO students SET ?", req.body, (err) => {
    if (err) return res.status(500).json(err);

    res.json({ message: "Student Added Successfully" });
  });
});

app.get("/students", (req, res) => {
  db.query("SELECT * FROM students", (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
});

/* 🔥 FIXED DELETE STUDENT (IMPORTANT) */
app.delete("/students/:id", (req, res) => {
  db.query("DELETE FROM students WHERE id = ?", [req.params.id], (err) => {
    if (err) return res.status(500).json(err);

    res.json({ message: "Student Deleted Successfully" });
  });
});

/* ======================
   ISSUE BOOK (FIXED)
====================== */
/* ======================
   ISSUE BOOK (UPDATED)
====================== */
app.post("/issue", (req, res) => {
  const { student_id, book_id, issue_date, return_date } = req.body;

  // VALIDATION
  if (!student_id || !book_id) {
    return res.status(400).json({
      message: "Student & Book required",
    });
  }

  // ✅ STUDENT CHECK USING id
  db.query(
    "SELECT * FROM students WHERE id = ?",
    [student_id],
    (err, s) => {
      if (err) {
        return res.status(500).json(err);
      }

      if (s.length === 0) {
        return res.status(400).json({
          message: "Invalid student ID",
        });
      }

      // ✅ BOOK CHECK
      db.query(
        "SELECT * FROM books WHERE id = ?",
        [book_id],
        (err, b) => {
          if (err) {
            return res.status(500).json(err);
          }

          if (b.length === 0) {
            return res.status(400).json({
              message: "Invalid book ID",
            });
          }

          // STOCK CHECK
          if (b[0].available <= 0) {
            return res.status(400).json({
              message: "Book not available",
            });
          }

          // ✅ ISSUE BOOK
          db.query(
            `INSERT INTO issued_books
            (student_id, book_id, issue_date, return_date, status)
            VALUES (?, ?, ?, ?, 'Issued')`,
            [
              student_id,
              book_id,
              issue_date,
              return_date,
            ],
            (err) => {
              if (err) {
                return res.status(500).json(err);
              }

              // ✅ UPDATE AVAILABLE BOOKS
              db.query(
                "UPDATE books SET available = available - 1 WHERE id = ?",
                [book_id]
              );

              res.json({
                message: "Book Issued Successfully",
              });
            }
          );
        }
      );
    }
  );
});

/* ======================
   ISSUED BOOKS
====================== */
app.get("/issued", (req, res) => {
  db.query(
    `SELECT i.*, s.full_name, b.book_title
     FROM issued_books i
     JOIN students s ON i.student_id = s.id
     JOIN books b ON i.book_id = b.id`,
    (err, result) => {
      if (err) return res.status(500).json(err);
      res.json(result);
    }
  );
});

/* ======================
   RETURN BOOK
====================== */
app.put("/return/:id", (req, res) => {
  const issue_id = req.params.id;

  db.query(
    "SELECT book_id FROM issued_books WHERE id = ?",
    [issue_id],
    (err, result) => {
      if (err) return res.status(500).json(err);

      if (result.length === 0) {
        return res.status(404).json({ message: "Not found" });
      }

      const book_id = result[0].book_id;

      db.query(
        "UPDATE issued_books SET status = 'Returned' WHERE id = ?",
        [issue_id],
        (err) => {
          if (err) return res.status(500).json(err);

          db.query(
            "UPDATE books SET available = available + 1 WHERE id = ?",
            [book_id]
          );

          res.json({ message: "Book Returned Successfully" });
        }
      );
    }
  );
});

/* ======================
   STATS
====================== */
app.get("/stats", (req, res) => {
  const stats = {};

  db.query("SELECT COUNT(*) AS totalStudents FROM students", (err, s) => {
    stats.students = s?.[0]?.totalStudents || 0;

    db.query("SELECT COUNT(*) AS totalBooks FROM books", (err, b) => {
      stats.books = b?.[0]?.totalBooks || 0;

      db.query(
        "SELECT COUNT(*) AS issued FROM issued_books WHERE status='Issued'",
        (err, i) => {
          stats.issued = i?.[0]?.issued || 0;

          res.json(stats);
        }
      );
    });
  });
});

/* ======================
   START SERVER
====================== */
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});