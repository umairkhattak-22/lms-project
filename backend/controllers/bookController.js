const db = require("../db");

// ADD
exports.addBook = (req, res) => {
  db.query("INSERT INTO books SET ?", req.body, (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Book Added" });
  });
};

// GET
exports.getBooks = (req, res) => {
  db.query("SELECT * FROM books", (err, data) => {
    if (err) return res.status(500).json(err);
    res.json(data);
  });
};

// DELETE
exports.deleteBook = (req, res) => {
  db.query("DELETE FROM books WHERE id=?", [req.params.id], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Deleted" });
  });
};