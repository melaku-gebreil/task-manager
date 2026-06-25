// components/TaskTable.js
// Renders the list of tasks in a responsive table

import React from "react";

/**
 * TaskTable
 * @prop {Array}    tasks        - Array of task objects from API
 * @prop {Function} onEdit       - Called with task object to open edit modal
 * @prop {Function} onDelete     - Called with task._id
 * @prop {Function} onToggleStatus - Called with task object to flip status
 */
const TaskTable = ({ tasks, onEdit, onDelete, onToggleStatus }) => {
  if (tasks.length === 0) {
    return (
      <div className="text-center py-16 text-gray-400">
        <div className="text-5xl mb-3">📋</div>
        <p className="text-lg font-medium">No tasks found</p>
        <p className="text-sm">Add your first task using the button above.</p>
      </div>
    );
  }

  const formatDate = (dateStr) => {
    if (!dateStr) return "—";
    const d = new Date(dateStr);
    return d.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const isOverdue = (dateStr, status) => {
    if (status === "Completed") return false;
    return new Date(dateStr) < new Date();
  };

  return (
    <div className="overflow-x-auto rounded-xl border border-gray-200 shadow-sm">
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-gray-50 border-b border-gray-200">
            <th className="px-4 py-3 text-left font-semibold text-gray-600 w-8">#</th>
            <th className="px-4 py-3 text-left font-semibold text-gray-600 min-w-[180px]">Title</th>
            <th className="px-4 py-3 text-left font-semibold text-gray-600 min-w-[250px]">Description</th>
            <th className="px-4 py-3 text-left font-semibold text-gray-600">Status</th>
            <th className="px-4 py-3 text-left font-semibold text-gray-600">Due Date</th>
            <th className="px-4 py-3 text-center font-semibold text-gray-600">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {tasks.map((task, idx) => (
            <tr
              key={task._id}
              className={`hover:bg-gray-50 transition ${
                task.status === "Completed" ? "opacity-60" : ""
              }`}
            >
              {/* Index */}
              <td className="px-4 py-3 text-gray-400 font-mono text-xs">{idx + 1}</td>

              {/* Title */}
              <td className="px-4 py-3">
                <p
                  className={`font-medium text-gray-800 ${
                    task.status === "Completed" ? "line-through text-gray-400" : ""
                  }`}
                >
                  {task.title}
                </p>
              </td>

              {/* Description */}
              <td className="px-4 py-3 text-gray-500 max-w-xs">
                <p className="truncate" title={task.description}>
                  {task.description}
                </p>
              </td>

              {/* Status badge */}
              <td className="px-4 py-3">
                <button
                  onClick={() => onToggleStatus(task)}
                  title="Click to toggle status"
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold cursor-pointer transition hover:scale-105 active:scale-95 ${
                    task.status === "Completed"
                      ? "bg-green-100 text-green-700"
                      : "bg-yellow-100 text-yellow-700"
                  }`}
                >
                  <span>{task.status === "Completed" ? "✅" : "⏳"}</span>
                  {task.status}
                </button>
              </td>

              {/* Due Date */}
              <td className="px-4 py-3">
                <span
                  className={`text-xs font-medium ${
                    isOverdue(task.dueDate, task.status)
                      ? "text-red-500 font-semibold"
                      : "text-gray-600"
                  }`}
                >
                  {isOverdue(task.dueDate, task.status) && "⚠ "}
                  {formatDate(task.dueDate)}
                </span>
              </td>

              {/* Actions */}
              <td className="px-4 py-3">
                <div className="flex items-center justify-center gap-2">
                  <button
                    onClick={() => onEdit(task)}
                    className="p-1.5 text-indigo-500 hover:bg-indigo-50 rounded-lg transition"
                    title="Edit task"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                        d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                  </button>
                  <button
                    onClick={() => onDelete(task._id)}
                    className="p-1.5 text-red-400 hover:bg-red-50 rounded-lg transition"
                    title="Delete task"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                        d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default TaskTable;
