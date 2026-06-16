const express = require("express");
const sqlite3 = require("sqlite3").verbose();
const cors = require("cors");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

const db = new sqlite3.Database("./users.db", (err) => {
  if (err) {
    console.error("Database Error:", err.message);
  } else {
    console.log("Connected to SQLite database");
  }
});

db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      joinDate TEXT,
      orders INTEGER,
      totalSpent REAL,
      status TEXT
    )
  `);

  db.get("SELECT COUNT(*) AS count FROM users", (err, row) => {
    if (err) {
      console.error(err);
      return;
    }

    if (row && row.count === 0) {
      const stmt = db.prepare(`
        INSERT INTO users
        (name,email,joinDate,orders,totalSpent,status)
        VALUES (?,?,?,?,?,?)
      `);

      stmt.run(
        "Sarah Johnson",
        "sarah@example.com",
        "2024-01-15",
        5,
        450,
        "active"
      );

      stmt.run(
        "Emily Chen",
        "emily@example.com",
        "2024-02-20",
        3,
        280,
        "active"
      );

      stmt.run(
        "Jessica Martinez",
        "jessica@example.com",
        "2024-03-10",
        8,
        720.5,
        "active"
      );

      stmt.finalize();

      console.log("Sample users inserted");
    }
  });
});

/* =========================
   READ ALL USERS
========================= */
app.get("/users", (req, res) => {
  db.all("SELECT * FROM users", [], (err, rows) => {
    if (err) {
      return res.status(500).json(err);
    }

    res.json(rows);
  });
});

/* =========================
   CREATE USER
========================= */
app.post("/users", (req, res) => {
  const {
    name,
    email,
    joinDate,
    orders,
    totalSpent,
    status,
  } = req.body;

  db.run(
    `
    INSERT INTO users
    (name,email,joinDate,orders,totalSpent,status)
    VALUES (?,?,?,?,?,?)
    `,
    [
      name,
      email,
      joinDate,
      orders,
      totalSpent,
      status,
    ],
    function (err) {
      if (err) {
        return res.status(500).json(err);
      }

      res.json({
        success: true,
        id: this.lastID,
      });
    }
  );
});

/* =========================
   UPDATE USER
========================= */
app.put("/users/:id", (req, res) => {
  const { id } = req.params;

  const {
    name,
    email,
    joinDate,
    orders,
    totalSpent,
    status,
  } = req.body;

  db.run(
    `
    UPDATE users
    SET
      name = ?,
      email = ?,
      joinDate = ?,
      orders = ?,
      totalSpent = ?,
      status = ?
    WHERE id = ?
    `,
    [
      name,
      email,
      joinDate,
      orders,
      totalSpent,
      status,
      id,
    ],
    function (err) {
      if (err) {
        return res.status(500).json(err);
      }

      res.json({
        success: true,
        updatedRows: this.changes,
      });
    }
  );
});

/* =========================
   DELETE USER
========================= */
app.delete("/users/:id", (req, res) => {
  db.run(
    "DELETE FROM users WHERE id = ?",
    [req.params.id],
    function (err) {
      if (err) {
        return res.status(500).json(err);
      }

      res.json({
        success: true,
        deletedRows: this.changes,
      });
    }
  );
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});