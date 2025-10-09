import { Router } from "express";
import { register } from "../controllers/auth.controllers.js";
import { registerValidations } from "../middlewares/validations/auth.validations.js";
import { applyValidations } from "../middlewares/validator.js"

export const authRoutes = Router();
authRoutes.post("/auth/register", registerValidations, applyValidations, register)