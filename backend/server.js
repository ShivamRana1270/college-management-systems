import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";

import studentRoutes from "./routes/studentRoutes.js";
import teacherRoutes from "./routes/teacherRoutes.js";
import departmentRoutes from "./routes/departmentRoutes.js";
import feesRoutes from "./routes/feesRoutes.js";
import dashboardRoutes from "./routes/dashboardRoutes.js";

dotenv.config();
connectDB();

const app=express();
app.use(cors());

app.use(express.json());

app.use("/api/auth",authRoutes);
app.use("/api/students",studentRoutes);
app.use("/api/teachers",teacherRoutes);
app.use("/api/departments",departmentRoutes);
app.use("/api/fees",feesRoutes);
app.use("/api/dashboard",dashboardRoutes);



const PORT=process.env.PORT || 2291;
app.listen(PORT,()=>{
    console.log(`Server running on port ${PORT}`);
});
