import express from "express";
import pool from "../db/db.js";

const router = express.Router();


// CREATE USER
router.post("/users", async (req, res) => {
  const { name, email, city } = req.body;

  const result = await pool.query(
    "INSERT INTO users(name,email,city) VALUES($1,$2,$3) RETURNING *",
    [name, email, city]
  );

  res.json(result.rows[0]);
});


// GET ALL USERS
router.get("/users", async (req, res) => {
  const result = await pool.query("SELECT * FROM users");
  res.json(result.rows);
});


// FIND USER
router.get("/users/:id", async (req, res) => {
  const { id } = req.params;

  const result = await pool.query(
    "SELECT * FROM users WHERE id=$1",
    [id]
  );

  res.json(result.rows[0]);
});


// UPDATE USER
router.put("/users/:id", async (req, res) => {
  const { id } = req.params;
  const { name, email, city } = req.body;

  const result = await pool.query(
    "UPDATE users SET name=$1,email=$2,city=$3 WHERE id=$4 RETURNING *",
    [name, email, city, id]
  );

  res.json(result.rows[0]);
});


// DELETE USER
router.delete("/users/:id", async (req, res) => {
  const { id } = req.params;

  await pool.query(
    "DELETE FROM users WHERE id=$1",
    [id]
  );

  res.json({ message: "User deleted" });
});

export default router;