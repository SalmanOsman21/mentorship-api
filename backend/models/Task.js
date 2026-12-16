import mongoose from "mongoose";

const taskScheme = new mongoose.Schema(
    {
        title: { type: String, required: true },
        description: String,
        status: {
            type: String,
            enum: ["pending", "inProgress", "completed"],
            default: "pending"
        },
        dueDate: Date,
        createdBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        }
    },
    { timestamps: true }
);

export default mongoose.model('Task', taskScheme);