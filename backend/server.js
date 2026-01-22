const express = require("express");
const sqlite3 = require("sqlite3").verbose();
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

// middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// serve frontend
app.use(express.static(path.join(__dirname, "../frontend")));

// database path
const dbPath = path.join(__dirname, "../database/employees.db");

// connect database
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) console.log(err.message);
  else console.log("Database connected");
});

// create table
db.run(`
  CREATE TABLE IF NOT EXISTS employees (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    role TEXT NOT NULL,
    salary INTEGER NOT NULL
  )
`);

// ADD
app.post("/employees", (req, res) => {
  const { name, email, role, salary } = req.body;

  db.run(
    "INSERT INTO employees (name, email, role, salary) VALUES (?, ?, ?, ?)",
    [name, email, role, salary],
    function (err) {
      if (err) return res.status(500).json(err);
      res.json({ id: this.lastID });
    }
  );
});

// GET
app.get("/employees", (req, res) => {
  db.all("SELECT * FROM employees", [], (err, rows) => {
    if (err) return res.status(500).json(err);
    res.json(rows);
  });
});

// UPDATE
app.put("/employees/:id", (req, res) => {
  const { name, email, role, salary } = req.body;
  const { id } = req.params;

  db.run(
    "UPDATE employees SET name=?, email=?, role=?, salary=? WHERE id=?",
    [name, email, role, salary, id],
    () => res.json({ message: "updated" })
  );
});

// DELETE
app.delete("/employees/:id", (req, res) => {
  db.run("DELETE FROM employees WHERE id=?", req.params.id, () =>
    res.json({ message: "deleted" })
  );
});

// START SERVER (HOSTING READY)
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
