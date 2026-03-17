import { config } from "dotenv";
import userRoutes from "./routes/usersRoutes.js";
config();

import express from "express";
import pool from "./db/db.js";

const app = express();

app.use(express.json());

app.get("/", async (req, res) => {
  const result = await pool.query("SELECT NOW()");
  res.json(result.rows);
});

const PORT = process.env.PORT || 5000;

//routes
app.use("/api",userRoutes)


app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});






echo "# postgresSQL" >> README.md
git init
git add README.md
git commit -m "first commit"
git branch -M main
git remote add origin https://github.com/omarfaruk-1/postgresSQL.git
git push -u origin main