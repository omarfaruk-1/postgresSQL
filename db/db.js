import pkg from "pg";
import "dotenv/config";
const { Pool } = pkg;


const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_DATABASE,
  password: process.env.DB_PASSWORD,
  port: process.env.DB_PORT,
});
// console.log(process.env.DB_PASSWORD);

export default pool;