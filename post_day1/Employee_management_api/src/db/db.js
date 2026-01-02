import dotenv from 'dotenv';
import { Pool } from 'pg';

dotenv.config();








const pool = new Pool({
    user: process.env.DB_USER || "postgres",
    host: process.env.DB_HOST || "localhost",
    database: process.env.DB_NAME || "company_db",
    password: process.env.DB_PASSWORD,
    port: process.env.DB_PORT || 5432,
});

pool.connect((err, client, release) => {
    if (err) {
        console.error("Error connecting to the database:", err.message);
    } else {
        console.log("Connected to database successfully");
        release(); // Don't forget to release the client back to the pool
    }
});



export default pool;