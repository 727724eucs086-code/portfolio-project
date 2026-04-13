const express = require("express");
const cors = require("cors");
const mysql = require("mysql2");
require("dotenv").config();

const app = express();

// ================= MIDDLEWARE =================
app.use(cors({
  origin: "*",   // allow all frontend requests
  methods: ["GET", "POST", "PUT", "DELETE"]
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ================= MYSQL CONNECTION =================
const db = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME
});

db.connect((err) => {
  if (err) {
    console.log("❌ DB Connection Failed:", err);
  } else {
    console.log("✅ MySQL Connected Successfully");
  }
});

// ================= CONTACT API =================
app.post("/api/contact", (req, res) => {
  console.log("REQUEST RECEIVED:", req.body);

  const { name, email, phone, message } = req.body;

  if (!name || !email || !phone) {
    return res.status(400).json({
      success: false,
      message: "All required fields missing ❗"
    });
  }

  const sql =
    "INSERT INTO contacts (name, email, phone, message) VALUES (?, ?, ?, ?)";

  db.query(sql, [name, email, phone, message], (err, result) => {
    if (err) {
      console.log("❌ Insert Error:", err);
      return res.status(500).json({
        success: false,
        message: "Database error ❌"
      });
    }

    res.json({
      success: true,
      message: "Message sent successfully ✅"
    });
  });
});

// ================= PROJECTS API =================
app.get("/api/projects", (req, res) => {
  const sql = "SELECT * FROM projects";

  db.query(sql, (err, results) => {
    if (err) {
      console.log("❌ Fetch Error:", err);
      return res.status(500).json({
        success: false,
        message: "Error fetching projects"
      });
    }

    res.json(results);
  });
});

// ================= START SERVER =================
const PORT = 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});