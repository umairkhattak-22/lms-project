const db = require("../db");
const bcrypt = require("bcryptjs");

// REGISTER
exports.register = async (req, res) => {
  const { name, email, password } = req.body;

  const hash = await bcrypt.hash(password, 10);

  db.query(
    "INSERT INTO users (name,email,password) VALUES (?,?,?)",
    [name, email, hash],
    (err) => {
      if (err) {
        return res.status(500).json({
          message: "Database Error",
          error: err.message
        });
      }

      res.json({ message: "User Registered" });
    }
  );
};

// LOGIN
exports.login = (req, res) => {
  const { email, password } = req.body;

  db.query(
    "SELECT * FROM users WHERE email=?",
    [email],
    async (err, result) => {

      if (err) {
        return res.status(500).json({
          message: "Database Error",
          error: err.message
        });
      }

      if (result.length === 0) {
        return res.status(400).json({ message: "User not found" });
      }

      const user = result[0];

      const match = await bcrypt.compare(password, user.password);

      if (!match) {
        return res.status(400).json({ message: "Wrong password" });
      }

      res.json({
        message: "Login success",
        user
      });
    }
  );
};