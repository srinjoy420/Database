import {Router} from "express";
import { AddEmployee,deleemployeebySalary,getallemployee, getemployeeById, updateEmployeeByid, updateSalaryAll } from "../controllers/employee.controller.js";

const employeeRoutes=Router();
employeeRoutes.post("/add",AddEmployee)
employeeRoutes.get("/getall",getallemployee)
employeeRoutes.get("/getbyId/:id",getemployeeById)
employeeRoutes.put("/updaatesalary",updateSalaryAll)
employeeRoutes.put("/updaatesalarybyid/:id",updateEmployeeByid)
employeeRoutes.delete("/deletesalary",deleemployeebySalary)

export default employeeRoutes