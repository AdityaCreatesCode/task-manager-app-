import React from "react";
import { useTask } from "../context/TaskContext";

export default function Header() {
  const { stats } = useTask();
  const percent = stats.total > 0 ? Math.round((stats.completed / stats.total) * 100) : 0;

  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-10 shadow-sm">
      <div className="max-w-3xl mx-auto px-4 py-4 flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-slate-800 tracking-tight">
            ✅ Task Manager
          </h1>
          <p className="text-xs text-slate-400 mt-0.5">
            {stats.active} remaining · {stats.completed} done
          </p>
        </div>

        {/* Progress bar */}
        <div className="flex items-center gap-3">
          <div className="hidden sm:block">
            <div className="w-32 h-2 bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-indigo-500 rounded-full transition-all duration-500"
                style={{ width: `${percent}%` }}
              />
            </div>
            <p className="text-xs text-slate-400 text-right mt-1">{percent}% done</p>
          </div>
        </div>
      </div>
    </header>
  );
}
