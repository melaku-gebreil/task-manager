// services/taskService.js
// Centralized Axios calls to the backend Task API

import axios from "axios";

// Base URL — uses CRA proxy in dev, or set REACT_APP_API_URL in .env
const API_BASE = process.env.REACT_APP_API_URL
  ? `${process.env.REACT_APP_API_URL}/api/tasks`
  : "/api/tasks";

/**
 * Fetch all tasks, optionally filtered by a search keyword.
 * @param {string} [search] - Optional search string to filter by title
 * @returns {Promise<Array>} Array of task objects
 */
export const getAllTasks = async (search = "") => {
  const params = search ? { search } : {};
  const { data } = await axios.get(API_BASE, { params });
  return data.data; // { success, count, data[] }
};

/**
 * Fetch a single task by its MongoDB ObjectId.
 * @param {string} id - Task ID
 * @returns {Promise<Object>} Task object
 */
export const getTaskById = async (id) => {
  const { data } = await axios.get(`${API_BASE}/${id}`);
  return data.data;
};

/**
 * Create a new task.
 * @param {{ title, description, dueDate, status? }} taskData
 * @returns {Promise<Object>} Created task object
 */
export const createTask = async (taskData) => {
  const { data } = await axios.post(API_BASE, taskData);
  return data.data;
};

/**
 * Update an existing task.
 * @param {string} id - Task ID
 * @param {{ title?, description?, dueDate?, status? }} updates
 * @returns {Promise<Object>} Updated task object
 */
export const updateTask = async (id, updates) => {
  const { data } = await axios.put(`${API_BASE}/${id}`, updates);
  return data.data;
};

/**
 * Delete a task by ID.
 * @param {string} id - Task ID
 * @returns {Promise<void>}
 */
export const deleteTask = async (id) => {
  await axios.delete(`${API_BASE}/${id}`);
};
