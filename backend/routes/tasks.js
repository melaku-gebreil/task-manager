// routes/tasks.js
// Express router for all /api/tasks endpoints

const express = require("express");
const router = express.Router();
const Task = require("../models/Task");

// ─────────────────────────────────────────────
// @route   GET /api/tasks
// @desc    Get all tasks (with optional search by title)
// @access  Public
// @query   ?search=keyword   – filter tasks whose title contains keyword (case-insensitive)
// ─────────────────────────────────────────────
router.get("/", async (req, res, next) => {
  try {
    const { search } = req.query;

    // Build query object
    const query = {};
    if (search && search.trim()) {
      // Case-insensitive partial match on title
      query.title = { $regex: search.trim(), $options: "i" };
    }

    const tasks = await Task.find(query).sort({ createdAt: -1 });

    res.json({
      success: true,
      count: tasks.length,
      data: tasks,
    });
  } catch (error) {
    next(error);
  }
});

// ─────────────────────────────────────────────
// @route   GET /api/tasks/:id
// @desc    Get a single task by ID
// @access  Public
// ─────────────────────────────────────────────
router.get("/:id", async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      res.status(404);
      throw new Error("Task not found");
    }

    res.json({ success: true, data: task });
  } catch (error) {
    next(error);
  }
});

// ─────────────────────────────────────────────
// @route   POST /api/tasks
// @desc    Create a new task
// @access  Public
// @body    { title, description, dueDate, status? }
// ─────────────────────────────────────────────
router.post("/", async (req, res, next) => {
  try {
    const { title, description, dueDate, status } = req.body;

    // Validate required fields explicitly for clear error messages
    if (!title || !description || !dueDate) {
      res.status(400);
      throw new Error("title, description, and dueDate are required");
    }

    const task = await Task.create({
      title,
      description,
      dueDate,
      status: status || "Pending",
    });

    res.status(201).json({ success: true, data: task });
  } catch (error) {
    next(error);
  }
});

// ─────────────────────────────────────────────
// @route   PUT /api/tasks/:id
// @desc    Update an existing task (title, description, dueDate, status)
// @access  Public
// @body    { title?, description?, dueDate?, status? }
// ─────────────────────────────────────────────
router.put("/:id", async (req, res, next) => {
  try {
    const { title, description, dueDate, status } = req.body;

    // Build update object with only provided fields
    const updateFields = {};
    if (title !== undefined) updateFields.title = title;
    if (description !== undefined) updateFields.description = description;
    if (dueDate !== undefined) updateFields.dueDate = dueDate;
    if (status !== undefined) updateFields.status = status;

    const task = await Task.findByIdAndUpdate(
      req.params.id,
      updateFields,
      {
        new: true,           // Return the updated document
        runValidators: true, // Run schema validators on update
      }
    );

    if (!task) {
      res.status(404);
      throw new Error("Task not found");
    }

    res.json({ success: true, data: task });
  } catch (error) {
    next(error);
  }
});

// ─────────────────────────────────────────────
// @route   DELETE /api/tasks/:id
// @desc    Delete a task by ID
// @access  Public
// ─────────────────────────────────────────────
router.delete("/:id", async (req, res, next) => {
  try {
    const task = await Task.findByIdAndDelete(req.params.id);

    if (!task) {
      res.status(404);
      throw new Error("Task not found");
    }

    res.json({
      success: true,
      message: "Task deleted successfully",
      data: { id: req.params.id },
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
