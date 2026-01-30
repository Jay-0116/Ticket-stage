const express = require("express");
const mysql = require("mysql2");

const app = express();

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",     // XAMPP default empty
  database: "helpdesk"
});

db.connect((err) => {
  if (err) {
    console.log("❌ DB error:", err);
  } else {
    console.log("✅ MySQL connected");
  }
});

app.get("/", (req, res) => {
  res.send("Backend + MySQL working 🔥");
});

app.listen(5000, () => {
  console.log("🚀 Server running on port 5000");
});