import express from "express";
import dotenv from "dotenv";
import authRoutes from "./src/routes/authRoutes.js";
import { connectDb } from "./src/config/db.js";
import cors from "cors"

dotenv.config();
const app = express();

// middleware
app.use(express.json());
app.use(cors({
    origin: "http://localhost:5173"
}))

// routes
app.use("/api/auth", authRoutes);

app.get("/",(req,res)=>{
    res.send("hii")
})

// db connect
connectDb()

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
