import {Router} from "express";
import { AddEmployee } from "../controllers/employee.controller.js";

const employeeRoutes=Router();
employeeRoutes.post("/add",AddEmployee)

export default employeeRoutes