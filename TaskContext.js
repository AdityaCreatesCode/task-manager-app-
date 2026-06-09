import React, { createContext, useContext, useReducer } from "react";

const TaskContext = createContext();

const initialState = {
  tasks: [
    {
      id: 1,
      title: "Design landing page mockup",
      priority: "high",
      dueDate: "2025-07-10",
      completed: false,
      category: "Design",
    },
    {
      id: 2,
      title: "Integrate REST API endpoints",
      priority: "high",
      dueDate: "2025-07-08",
      completed: false,
      category: "Development",
    },
    {
      id: 3,
      title: "Write unit tests for components",
      priority: "medium",
      dueDate: "2025-07-15",
      completed: true,
      category: "Testing",
    },
  ],
  filter: "all",      // all | active | completed
  priority: "all",    // all | high | medium | low
};

function taskReducer(state, action) {
  switch (action.type) {
    case "ADD_TASK":
      return { ...state, tasks: [...state.tasks, action.payload] };

    case "DELETE_TASK":
      return { ...state, tasks: state.tasks.filter((t) => t.id !== action.payload) };

    case "TOGGLE_TASK":
      return {
        ...state,
        tasks: state.tasks.map((t) =>
          t.id === action.payload ? { ...t, completed: !t.completed } : t
        ),
      };

    case "EDIT_TASK":
      return {
        ...state,
        tasks: state.tasks.map((t) =>
          t.id === action.payload.id ? { ...t, ...action.payload.updates } : t
        ),
      };

    case "SET_FILTER":
      return { ...state, filter: action.payload };

    case "SET_PRIORITY_FILTER":
      return { ...state, priority: action.payload };

    default:
      return state;
  }
}

export function TaskProvider({ children }) {
  const [state, dispatch] = useReducer(taskReducer, initialState);

  const addTask = (task) =>
    dispatch({ type: "ADD_TASK", payload: { ...task, id: Date.now(), completed: false } });

  const deleteTask = (id) => dispatch({ type: "DELETE_TASK", payload: id });

  const toggleTask = (id) => dispatch({ type: "TOGGLE_TASK", payload: id });

  const editTask = (id, updates) =>
    dispatch({ type: "EDIT_TASK", payload: { id, updates } });

  const setFilter = (filter) => dispatch({ type: "SET_FILTER", payload: filter });

  const setPriorityFilter = (priority) =>
    dispatch({ type: "SET_PRIORITY_FILTER", payload: priority });

  const filteredTasks = state.tasks
    .filter((t) => {
      if (state.filter === "active") return !t.completed;
      if (state.filter === "completed") return t.completed;
      return true;
    })
    .filter((t) => {
      if (state.priority !== "all") return t.priority === state.priority;
      return true;
    });

  const stats = {
    total: state.tasks.length,
    completed: state.tasks.filter((t) => t.completed).length,
    active: state.tasks.filter((t) => !t.completed).length,
  };

  return (
    <TaskContext.Provider
      value={{
        tasks: filteredTasks,
        filter: state.filter,
        priority: state.priority,
        stats,
        addTask,
        deleteTask,
        toggleTask,
        editTask,
        setFilter,
        setPriorityFilter,
      }}
    >
      {children}
    </TaskContext.Provider>
  );
}

export function useTask() {
  return useContext(TaskContext);
}
