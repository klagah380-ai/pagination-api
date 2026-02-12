import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv"; // <-- Add this
import { seedUsers, getPaginatedUsers } from "./controllers/userController.js";

dotenv.config(); // <-- Load environment variables from .env

const app = express();
app.use(express.json());

// Routes
app.get("/seed-users", seedUsers);
app.get("/users", getPaginatedUsers);

// MongoDB connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));

app.listen(process.env.PORT || 5000, () => {
    console.log("Server running on port 5000");
});
