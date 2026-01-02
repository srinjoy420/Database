import pool from "../db/db.js";

export const AddEmployee=async(req,res)=>{
    try {
        const {fname,lname,email,dept,salary,hire_date}=req.body;
        if(!fname || !lname || !email || !dept || !salary || !hire_date){
            return res.status(400).json({
                success:false,
                message:"All fields are required"
            })
        }
        const result = await pool.query(
            "INSERT INTO employees (fname, lname, email, dept, salary, hire_date) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *",
            [fname, lname, email, dept, salary, hire_date]
        );
        res.status(201).json({
            success:true,
            message:"employee added successfully",
            data:result
        })
    } catch (error) {
        console.log("error to add employee",error);
        res.status(500).json({
            success:false,
            message:"error to add employee",
            error:error.message
        })
        
        
        
    }
}