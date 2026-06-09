import React from "react";
import { useTask } from "../context/TaskContext";

const STATUS_FILTERS = ["all", "active", "completed"];
const PRIORITY_FILTERS = ["all", "high", "medium", "low"];

export default function FilterBar() {
  const { filter, priority, setFilter, setPriorityFilter, stats } = useTask();

  return (
    <div className="flex flex-col sm:flex-row gap-3 mb-5">
      {/* Status filter */}
      <div className="flex bg-white border border-slate-200 rounded-lg p-1 gap-1">
        {STATUS_FILTERS.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-3 py-1.5 rounded-md text-sm font-medium transition-all capitalize ${
              filter === f
                ? "bg-indigo-600 text-white shadow-sm"
                : "text-slate-500 hover:text-slate-700"
            }`}
          >
            {f}
            {f === "active" && (
              <span className="ml-1.5 text-xs bg-indigo-100 text-indigo-600 px-1.5 py-0.5 rounded-full">
                {stats.active}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Priority filter */}
      <div className="flex bg-white border border-slate-200 rounded-lg p-1 gap-1">
        {PRIORITY_FILTERS.map((p) => (
          <button
            key={p}
            onClick={() => setPriorityFilter(p)}
            className={`px-3 py-1.5 rounded-md text-sm font-medium transition-all capitalize ${
              priority === p
                ? "bg-slate-800 text-white shadow-sm"
                : "text-slate-500 hover:text-slate-700"
            }`}
          >
            {p}
          </button>
        ))}
      </div>
    </div>
  );
}
