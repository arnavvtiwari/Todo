import express from "express";
import todoRoutes from "./src/routes/todoRoutes.js"
import authRoutes from "./src/routes/authRoutes.js"
import cors from "cors"

const app = express();

app.use(
  cors({
    origin: "http://localhost:5173", // frontend URL
    credentials: true, // allow cookies / auth headers
  })
);

app.use(express.json());

// routes
app.use("/api/todos", todoRoutes);
app.use("/api/auth", authRoutes)

export default app;
