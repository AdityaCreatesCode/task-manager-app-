import React, { useState } from "react";
import { useTask } from "../context/TaskContext";

const PRIORITY_STYLES = {
  high:   "bg-red-100 text-red-600",
  medium: "bg-amber-100 text-amber-600",
  low:    "bg-green-100 text-green-600",
};

const PRIORITY_DOT = {
  high:   "bg-red-500",
  medium: "bg-amber-400",
  low:    "bg-green-500",
};

function isOverdue(dueDate, completed) {
  if (!dueDate || completed) return false;
  return new Date(dueDate) < new Date(new Date().toDateString());
}

export default function TaskCard({ task }) {
  const { toggleTask, deleteTask, editTask } = useTask();
  const [editing, setEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(task.title);
  const overdue = isOverdue(task.dueDate, task.completed);

  const saveEdit = () => {
    if (editTitle.trim()) {
      editTask(task.id, { title: editTitle.trim() });
      setEditing(false);
    }
  };

  return (
    <div
      className={`bg-white rounded-xl border transition-all duration-200 shadow-sm hover:shadow-md ${
        task.completed ? "border-slate-100 opacity-60" : "border-slate-200"
      } ${overdue ? "border-l-4 border-l-red-400" : ""}`}
    >
      <div className="p-4 flex items-start gap-3">
        {/* Checkbox */}
        <button
          onClick={() => toggleTask(task.id)}
          className={`mt-0.5 w-5 h-5 rounded-full border-2 flex-shrink-0 flex items-center justify-center transition-all ${
            task.completed
              ? "bg-indigo-600 border-indigo-600"
              : "border-slate-300 hover:border-indigo-400"
          }`}
        >
          {task.completed && (
            <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          )}
        </button>

        {/* Content */}
        <div className="flex-1 min-w-0">
          {editing ? (
            <div className="flex gap-2">
              <input
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
                onKeyDown={(e) => { if (e.key === "Enter") saveEdit(); if (e.key === "Escape") setEditing(false); }}
                className="flex-1 text-sm px-2 py-1 border border-indigo-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-300"
                autoFocus
              />
              <button onClick={saveEdit} className="text-xs bg-indigo-600 text-white px-3 py-1 rounded-lg hover:bg-indigo-700">Save</button>
              <button onClick={() => setEditing(false)} className="text-xs text-slate-400 px-2 py-1 hover:text-slate-600">Cancel</button>
            </div>
          ) : (
            <p className={`text-sm font-medium leading-snug ${task.completed ? "line-through text-slate-400" : "text-slate-800"}`}>
              {task.title}
            </p>
          )}

          {/* Meta row */}
          <div className="flex flex-wrap items-center gap-2 mt-2">
            {/* Priority badge */}
            <span className={`text-xs font-medium px-2 py-0.5 rounded-full flex items-center gap-1 ${PRIORITY_STYLES[task.priority]}`}>
              <span className={`w-1.5 h-1.5 rounded-full ${PRIORITY_DOT[task.priority]}`} />
              {task.priority}
            </span>

            {/* Category */}
            <span className="text-xs text-slate-400 bg-slate-100 px-2 py-0.5 rounded-full">
              {task.category}
            </span>

            {/* Due date */}
            {task.dueDate && (
              <span className={`text-xs px-2 py-0.5 rounded-full ${overdue ? "bg-red-50 text-red-500 font-medium" : "text-slate-400"}`}>
                {overdue ? "⚠ Overdue · " : "📅 "}
                {new Date(task.dueDate).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}
              </span>
            )}
          </div>
        </div>

        {/* Actions */}
        {!task.completed && (
          <button
            onClick={() => setEditing(true)}
            className="text-slate-300 hover:text-indigo-500 transition-colors flex-shrink-0"
            title="Edit task"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536M9 13l6.586-6.586a2 2 0 012.828 2.828L11.828 15.828a2 2 0 01-1.414.586H9v-2a2 2 0 01.586-1.414z" />
            </svg>
          </button>
        )}
        <button
          onClick={() => deleteTask(task.id)}
          className="text-slate-300 hover:text-red-400 transition-colors flex-shrink-0"
          title="Delete task"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6M9 7h6m2 0a1 1 0 00-1-1H9a1 1 0 00-1 1m2 0h6" />
          </svg>
        </button>
      </div>
    </div>
  );
}
