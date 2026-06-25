// App.js
// Root application component — wires together all pieces

import React, { useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import useTasks from "./hooks/useTasks";
import TaskTable from "./components/TaskTable";
import TaskForm from "./components/TaskForm";
import Modal from "./components/Modal";
import SearchBar from "./components/SearchBar";
import StatsBar from "./components/StatsBar";

function App() {
  // ── Task state & actions from custom hook ──
  const {
    tasks,
    loading,
    error,
    search,
    setSearch,
    addTask,
    editTask,
    toggleStatus,
    removeTask,
  } = useTasks();

  // ── Modal state ──
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null); // null = adding new
  const [formLoading, setFormLoading] = useState(false);

  // ── Delete confirmation ──
  const [deleteId, setDeleteId] = useState(null);

  // ── Open modal for new task ──
  const handleOpenAdd = () => {
    setEditingTask(null);
    setIsModalOpen(true);
  };

  // ── Open modal for editing ──
  const handleOpenEdit = (task) => {
    setEditingTask(task);
    setIsModalOpen(true);
  };

  // ── Close modal ──
  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingTask(null);
  };

  // ── Submit form (add or edit) ──
  const handleFormSubmit = async (formData) => {
    setFormLoading(true);
    try {
      if (editingTask) {
        await editTask(editingTask._id, formData);
        toast.success("Task updated successfully!");
      } else {
        await addTask(formData);
        toast.success("Task added successfully!");
      }
      handleCloseModal();
    } catch (err) {
      toast.error(err.response?.data?.message || "Something went wrong");
    } finally {
      setFormLoading(false);
    }
  };

  // ── Delete task with confirmation ──
  const handleDeleteConfirm = (id) => {
    setDeleteId(id);
  };

  const handleDeleteExecute = async () => {
    try {
      await removeTask(deleteId);
      toast.success("Task deleted");
    } catch {
      toast.error("Failed to delete task");
    } finally {
      setDeleteId(null);
    }
  };

  // ── Toggle status ──
  const handleToggleStatus = async (task) => {
    try {
      await toggleStatus(task);
      toast.success(
        `Marked as ${task.status === "Pending" ? "Completed" : "Pending"}`
      );
    } catch {
      toast.error("Failed to update status");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-indigo-50">
      {/* ── Header ── */}
      <header className="bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
              <span>✅</span> TaskManager
            </h1>
            <p className="text-xs text-gray-400 mt-0.5">
              React · Node.js · MongoDB
            </p>
          </div>
          <button
            onClick={handleOpenAdd}
            className="flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-indigo-600 rounded-xl hover:bg-indigo-700 shadow-sm hover:shadow-md transition-all active:scale-95"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
            </svg>
            Add Task
          </button>
        </div>
      </header>

      {/* ── Main content ── */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-6">
        {/* Stats */}
        <StatsBar tasks={tasks} />

        {/* Toolbar */}
        <div className="flex flex-wrap items-center gap-3">
          <SearchBar value={search} onChange={setSearch} />
          <p className="text-sm text-gray-400 ml-auto">
            {tasks.length} task{tasks.length !== 1 ? "s" : ""} found
          </p>
        </div>

        {/* Error banner */}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-600 rounded-xl px-4 py-3 text-sm flex items-center gap-2">
            <span>⚠️</span> {error}
          </div>
        )}

        {/* Loading state */}
        {loading ? (
          <div className="text-center py-20 text-gray-400">
            <div className="inline-block w-8 h-8 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin mb-3" />
            <p>Loading tasks...</p>
          </div>
        ) : (
          <TaskTable
            tasks={tasks}
            onEdit={handleOpenEdit}
            onDelete={handleDeleteConfirm}
            onToggleStatus={handleToggleStatus}
          />
        )}
      </main>

      {/* ── Add / Edit Modal ── */}
      <Modal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        title={editingTask ? "Edit Task" : "Add New Task"}
      >
        <TaskForm
          task={editingTask}
          onSubmit={handleFormSubmit}
          onCancel={handleCloseModal}
          loading={formLoading}
        />
      </Modal>

      {/* ── Delete Confirm Modal ── */}
      <Modal
        isOpen={!!deleteId}
        onClose={() => setDeleteId(null)}
        title="Delete Task"
      >
        <p className="text-gray-600 text-sm mb-6">
          Are you sure you want to delete this task? This action cannot be undone.
        </p>
        <div className="flex justify-end gap-3">
          <button
            onClick={() => setDeleteId(null)}
            className="px-4 py-2 text-sm text-gray-600 bg-gray-100 rounded-lg hover:bg-gray-200 transition"
          >
            Cancel
          </button>
          <button
            onClick={handleDeleteExecute}
            className="px-4 py-2 text-sm font-semibold text-white bg-red-500 rounded-lg hover:bg-red-600 transition"
          >
            Delete
          </button>
        </div>
      </Modal>

      {/* Toast notifications */}
      <ToastContainer
        position="bottom-right"
        autoClose={2500}
        hideProgressBar={false}
        closeOnClick
        pauseOnHover
        theme="light"
      />
    </div>
  );
}

export default App;
