import React from "react";
import { TaskProvider } from "./context/TaskContext";
import Header from "./components/Header";
import AddTaskForm from "./components/AddTaskForm";
import FilterBar from "./components/FilterBar";
import TaskList from "./components/TaskList";
import ApiInfo from "./components/ApiInfo";

export default function App() {
  return (
    <TaskProvider>
      <div className="min-h-screen bg-slate-50">
        <Header />
        <main className="max-w-3xl mx-auto px-4 py-8">
          <AddTaskForm />
          <FilterBar />
          <TaskList />
          <ApiInfo />
        </main>
      </div>
    </TaskProvider>
  );
}
