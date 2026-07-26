import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import connectDB from "./config/db.js";

import classRoutes from "./routes/class.routes.js";

dotenv.config();

const app = express();

app.use(express.json());


connectDB();

app.use("/api/classes", classRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on ${PORT}`);
});