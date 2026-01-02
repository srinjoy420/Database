import express from "express";
import dotenv from "dotenv";
import {Pool} from "pg"
import pool from "./db/db.js";
import employeeRoutes from "./routes/employee.routes.js"


dotenv.config();

const app=express()
app.use(express.json());
app.use(express.urlencoded({extended:true}));

app.get("/",(req,res)=>{
    res.send("Employee Management API")
})

// const pool=new Pool({
//     user:process.env.DB_USER || "postgres",
//     host:process.env.DB_HOST || "localhost",
//     database:process.env.DB_NAME || "company_db",
//     password:process.env.DB_PASSWORD ,
//     port:process.env.DB_PORT || 5432,
// })
// pool.connect((err,client,release)=>{
//     if(err){
//         console.log("error to connecting to database");
        
//     }
//     else{
//         console.log("connected to database successfully")
//         release()
//     }
// })
app.use("/api/employees",employeeRoutes)
app.get("/api/employee",async(req,res)=>{
    try {
        const result=await pool.query("SELECT * FROM employees ORDER BY emp_id ASC");
        console.log(result);
        
        res.status(200).json({
            success:true,
            data:result.rows,
            count:result.rowCount
        })

    } catch (error) {
        console.log("error fetching employee",error);

        res.status(500).json({
            success:false,
            error:error.message
        })
        
    }
})

const PORT=3000
app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`);
})