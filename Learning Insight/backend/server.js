import express from "express";
import cors from "cors";
import sqlite3 from "sqlite3";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const app = express();
app.use(cors());
app.use(express.json());

const db = new sqlite3.Database("./db.sqlite");

// Buat tabel user
db.run("CREATE TABLE IF NOT EXISTS users (id INTEGER PRIMARY KEY, username TEXT UNIQUE, password TEXT)");

// Register
app.post("/register", (req, res) => {
  const { username, password } = req.body;
  const hash = bcrypt.hashSync(password, 10);
  db.run("INSERT INTO users (username, password) VALUES (?, ?)", [username, hash], (err) => {
    if (err) return res.status(400).json({ error: "User already exists" });
    res.json({ message: "User registered" });
  });
});

// Login
app.post("/login", (req, res) => {
  const { username, password } = req.body;
  db.get("SELECT * FROM users WHERE username = ?", [username], (err, row) => {
    if (!row) return res.status(400).json({ error: "Invalid credentials" });
    if (!bcrypt.compareSync(password, row.password))
      return res.status(400).json({ error: "Invalid credentials" });

    const token = jwt.sign({ id: row.id, username: row.username }, "secret", { expiresIn: "1h" });
    res.json({ token });
  });
});

app.listen(4000, () => console.log("✅ Backend running on http://localhost:4000"));
