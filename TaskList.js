import React from "react";
import { useTask } from "../context/TaskContext";
import TaskCard from "./TaskCard";

export default function TaskList() {
  const { tasks, filter } = useTask();

  if (tasks.length === 0) {
    return (
      <div className="text-center py-16">
        <p className="text-4xl mb-3">📭</p>
        <p className="text-slate-500 font-medium">
          {filter === "completed" ? "No completed tasks yet." : "No tasks here. Add one above!"}
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {tasks.map((task) => (
        <TaskCard key={task.id} task={task} />
      ))}
    </div>
  );
}
