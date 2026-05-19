const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MySQL Connection
const db = mysql.createConnection({
host: "127.0.0.1",
user: "root",
password: "abdulmoiz1976",
database: "zellbury_clone",
});

// Connect Database
db.connect((err) => {
if (err) {
console.log("Database connection failed");
console.log(err);
} else {
console.log("Connected to MySQL Database");
}
});

// ======================
// CREATE USER
// ======================
app.post("/users", (req, res) => {
const { name, email, password } = req.body;

const sql =
"INSERT INTO users (name, email, password) VALUES (?, ?, ?)";

db.query(sql, [name, email, password], (err, result) => {
if (err) {
console.log(err);
res.status(500).send("Error adding user");
} else {
res.send("User added successfully");
}
});
});

// ======================
// READ USERS
// ======================
app.get("/users", (req, res) => {
const sql = "SELECT * FROM users";

db.query(sql, (err, result) => {
if (err) {
console.log(err);
res.status(500).send("Error fetching users");
} else {
res.json(result);
}
});
});

// ======================
// UPDATE USER
// ======================
app.put("/users/:id", (req, res) => {
const id = req.params.id;
const { name, email } = req.body;

const sql =
"UPDATE users SET name = ?, email = ? WHERE id = ?";

db.query(sql, [name, email, id], (err, result) => {
if (err) {
console.log(err);
res.status(500).send("Error updating user");
} else {
res.send("User updated successfully");
}
});
});

// ======================
// DELETE USER
// ======================
app.delete("/users/:id", (req, res) => {
const id = req.params.id;

const sql = "DELETE FROM users WHERE id = ?";

db.query(sql, [id], (err, result) => {
if (err) {
console.log(err);
res.status(500).send("Error deleting user");
} else {
res.send("User deleted successfully");
}
});
});

// Server
app.listen(5000, () => {
console.log("Server running on port 5000");
});
