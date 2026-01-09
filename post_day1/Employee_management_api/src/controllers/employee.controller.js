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

export const getallemployee=async(req,res)=>{
    try {
        const result=await pool.query("SELECT * from employees")
        if(result.rows.length===0){
            return res.status(400).json({
                success:false,
                message:"thre is no employee in the list"
            })
        }
        res.status(200).json({
            success:true,
            message:"the data fetched succesfully",
            data:result
        })
    } catch (error) {
        console.log("cant fetch the data",error);
         res.status(400).json({
                success:false,
                message:"cant fetch the employee"
            })
        
        
        
    }
}

export const getemployeeById=async(req,res)=>{
    try {
        const {id}=req.params;
        if(!id){
            return res.status(400).json({
                message:"please mention the id first"
            })

        }
        const employee=await pool.query("SELECT * FROM employees WHERE emp_id = $1" ,[id])
        if(employee.rows.length===0){
            return res.status(404).json({
                message: "Employee not found with the provided ID"
            });
        }
        return res.status(200).json({
            success: true,
            data: employee.rows[0]
        });
    } catch (error) {
        console.error("Error fetching employee:", error);
        return res.status(500).json({
            message: "Internal server error",
            error: error.message
        });
        
    }
}

export const updateSalaryAll=async(req,res)=>{
    try {
        const salary=await pool.query(`UPDATE  employees SET salary = salary * 0.4`)
        res.status(200).json({
            message:"salary update successfully",
            sucess:true
        })
    } catch (error) {
        console.log("failed to update the salary",error);
        return res.status(400).json({
            message:"failed to update salary",
            success:false
        })
        
        
    }
}
export const updateEmployeeByid=async(req,res)=>{
    try {
        const {id}=req.params
        const result=await pool.query("UPDATE employees SET salary=salary*1.4 WHERE emp_id=$1",[id])
        res.status(200).json({
            message:"salary update succesfully",
            success:false
        })
    } catch (error) {
        console.log("updating eroor in salary",error);
        res.status(500).json({
            message:"error to update the salary"
        })
        
        
    }
}

export const deleemployeebySalary=async(req,res)=>{
    try {
        const result=await pool.query("DELETE FROM employees WHERE salary<30000")
        res.status(200).json({
            message:"employee deleted succesfully",
            success:true
        })
    } catch (error) {
        console.log("error to delete employee",error);
        res.status(500).json({
            message:"error to delete employee"
        })
        
        
    }
}