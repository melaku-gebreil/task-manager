// hooks/useTasks.js
// Custom React hook encapsulating all task state and CRUD operations

import { useState, useEffect, useCallback } from "react";
import {
  getAllTasks,
  createTask,
  updateTask,
  deleteTask,
} from "../services/taskService";

/**
 * useTasks — manages the full lifecycle of tasks:
 *  - Loading from API
 *  - Adding, editing, deleting
 *  - Search filtering (debounced)
 *
 * @returns {Object} Task state and action handlers
 */
const useTasks = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");

  // ── Fetch tasks (re-runs when search changes) ──
  const fetchTasks = useCallback(async (searchTerm = "") => {
    setLoading(true);
    setError(null);
    try {
      const data = await getAllTasks(searchTerm);
      setTasks(data);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to fetch tasks");
    } finally {
      setLoading(false);
    }
  }, []);

  // Debounce search: wait 400ms after user stops typing
  useEffect(() => {
    const timer = setTimeout(() => {
      fetchTasks(search);
    }, 400);
    return () => clearTimeout(timer);
  }, [search, fetchTasks]);

  // ── Add a new task ──
  const addTask = async (taskData) => {
    setError(null);
    const created = await createTask(taskData);
    setTasks((prev) => [created, ...prev]);
    return created;
  };

  // ── Edit an existing task ──
  const editTask = async (id, updates) => {
    setError(null);
    const updated = await updateTask(id, updates);
    setTasks((prev) => prev.map((t) => (t._id === id ? updated : t)));
    return updated;
  };

  // ── Toggle task status between Pending / Completed ──
  const toggleStatus = async (task) => {
    const newStatus = task.status === "Pending" ? "Completed" : "Pending";
    return editTask(task._id, { status: newStatus });
  };

  // ── Remove a task ──
  const removeTask = async (id) => {
    setError(null);
    await deleteTask(id);
    setTasks((prev) => prev.filter((t) => t._id !== id));
  };

  return {
    tasks,
    loading,
    error,
    search,
    setSearch,
    addTask,
    editTask,
    toggleStatus,
    removeTask,
    refetch: () => fetchTasks(search),
  };
};

export default useTasks;
