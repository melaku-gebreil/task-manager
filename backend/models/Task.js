// models/Task.js
// Defines the MongoDB schema and model for a Task document

const mongoose = require("mongoose");

/**
 * Task Schema
 *
 * Collection: tasks
 *
 * Fields:
 *  - title       {String}   Required. Brief heading of the task.
 *  - description {String}   Required. Detailed explanation of the task.
 *  - status      {String}   "Pending" | "Completed". Defaults to "Pending".
 *  - dueDate     {Date}     Required. Deadline for the task.
 *  - createdAt   {Date}     Auto-set on document creation.
 *  - updatedAt   {Date}     Auto-updated on every save.
 */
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
