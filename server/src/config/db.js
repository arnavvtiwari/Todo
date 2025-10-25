import pg from 'pg'
import dotenv from "dotenv"
dotenv.config()

const {Pool} = pg

const pool = new Pool({
  connectionString: process.env.DB_URL,
})
export const connectPostgres = async () => {
  try {
    const res = await pool.query("SELECT NOW()");
    console.log("✅ PostgreSQL connected:", res.rows[0].now);
  } catch (err) {
    console.error("❌ PostgreSQL connection failed:", err.message);
    throw err; // rethrow for server.js to handle
  }
};

export default pool