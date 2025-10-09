import { Router } from "express";
import { authRoutes } from "./auth.routes.js";

// Ruta principal
export const routes = Router();

// Rutas Auth 
routes.use(authRoutes);
