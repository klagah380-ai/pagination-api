// models/myModel.js
import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name: String,
    email: String,
    age: Number
});

const PaginationModel = mongoose.model("User", userSchema);

export default PaginationModel;
