// components/StatsBar.js
// Displays summary counts for tasks

import React from "react";

/**
 * StatsBar
 * @prop {Array} tasks - Current task list
 */
const StatsBar = ({ tasks }) => {
  const total = tasks.length;
  const completed = tasks.filter((t) => t.status === "Completed").length;
  const pending = tasks.filter((t) => t.status === "Pending").length;
  const overdue = tasks.filter(
    (t) => t.status === "Pending" && new Date(t.dueDate) < new Date()
  ).length;

  const stats = [
    { label: "Total",     value: total,     color: "bg-indigo-50 text-indigo-700", icon: "📋" },
    { label: "Pending",   value: pending,   color: "bg-yellow-50 text-yellow-700", icon: "⏳" },
    { label: "Completed", value: completed, color: "bg-green-50 text-green-700",   icon: "✅" },
    { label: "Overdue",   value: overdue,   color: "bg-red-50 text-red-700",       icon: "⚠️" },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
      {stats.map(({ label, value, color, icon }) => (
        <div key={label} className={`rounded-xl p-4 ${color} flex items-center gap-3`}>
          <span className="text-2xl">{icon}</span>
          <div>
            <p className="text-2xl font-bold leading-none">{value}</p>
            <p className="text-xs font-medium opacity-75 mt-0.5">{label}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default StatsBar;
