import mongoose from "mongoose";

const taskSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true, // bắt buộc phải có
        trim: true // bỏ khoảng trắng đầu và cuối chuỗi
    },
    status: {
        type: String,
        enum: ["active", "completed"],
        default: "active"
    },
    completedAt:{
        type : Date,
        default: null
    },
  },
    {
    timestamps: true
    }
);

const Task = mongoose.model("Task", taskSchema);
export default Task;