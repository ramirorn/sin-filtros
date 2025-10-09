// Importaciones
import express from "express";
import "dotenv/config";
import cookieParser from "cookie-parser";
import { connectDB } from "./src/config/database.js";
import { routes } from "./src/routes/index.js";

// Constantes
const app = express();
const PORT = process.env.PORT;

// Middlewares
app.use(express.json());
app.use(cookieParser());

// Rutas
app.use("/api", routes);

//Conexion a la base de datos
app.listen(PORT, async () => {
  console.log(`🚀 Servidor escuchando en http://localhost:${PORT}`);
  await connectDB();
});