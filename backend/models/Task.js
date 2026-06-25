// models/Task.js
// Defines the MongoDB schema and model for a Task document

const mongoose = require("mongoose");


const taskSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Task title is required"],
      trim: true,
      maxlength: [200, "Title cannot exceed 200 characters"],
    },
    description: {
      type: String,
      required: [true, "Task description is required"],
      trim: true,
      maxlength: [2000, "Description cannot exceed 2000 characters"],
    },
    status: {
      type: String,
      enum: {
        values: ["Pending", "Completed"],
        message: 'Status must be either "Pending" or "Completed"',
      },
      default: "Pending",
    },
    dueDate: {
      type: Date,
      required: [true, "Due date is required"],
    },
  },
  {
    // Automatically adds createdAt and updatedAt timestamps
    timestamps: true,
  }
);

// Index on title for fast search queries
taskSchema.index({ title: "text" });

// Index on status for filtering
taskSchema.index({ status: 1 });

const Task = mongoose.model("Task", taskSchema);

module.exports = Task;
