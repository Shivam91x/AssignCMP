import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { fetchTodos, createTodo, updateTodo, deleteTodo } from "../api/todos";

const TaskContext = createContext(null);

// JSONPlaceholder assigns new POSTed items id 201.
// Track locally-created tasks with negative ids to avoid collisions.
let localIdCounter = -1;

export function TaskProvider({ children }) {
  const [tasks, setTasks] = useState([]);
  const [status, setStatus] = useState("loading"); // loading | success | error
  const [error, setError] = useState(null);
  const [isAdding, setIsAdding] = useState(false);

  const loadTasks = useCallback(() => {
    setStatus("loading");
    setError(null);
    fetchTodos(10)
      .then((data) => {
        setTasks(data);
        setStatus("success");
      })
      .catch((err) => {
        setError(err.message || "Something went wrong");
        setStatus("error");
      });
  }, []);

  useEffect(() => {
    loadTasks();
  }, [loadTasks]);

  const addTask = useCallback(async (title) => {
    setIsAdding(true);
    try {
      const created = await createTodo(title);
      // JSONPlaceholder doesn't persist, so use a local id if it echoes id 201 again
      const newTask = { ...created, id: created.id ?? localIdCounter--, title, completed: false };
      setTasks((prev) => [newTask, ...prev]);
    } catch (err) {
      throw err;
    } finally {
      setIsAdding(false);
    }
  }, []);

  const toggleTask = useCallback(async (id, completed) => {
    // Optimistic update since JSONPlaceholder won't persist changes
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, completed } : t)));
    try {
      await updateTodo(id, { completed });
    } catch {
      // Revert on failure
      setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, completed: !completed } : t)));
    }
  }, []);

  const removeTask = useCallback(async (id) => {
    const prevTasks = tasks;
    setTasks((prev) => prev.filter((t) => t.id !== id));
    try {
      await deleteTodo(id);
    } catch {
      setTasks(prevTasks);
    }
  }, [tasks]);

  const getTaskById = useCallback(
    (id) => tasks.find((t) => String(t.id) === String(id)),
    [tasks]
  );

  const value = {
    tasks,
    status,
    error,
    isAdding,
    loadTasks,
    addTask,
    toggleTask,
    removeTask,
    getTaskById,
  };

  return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>;
}

export function useTasks() {
  const ctx = useContext(TaskContext);
  if (!ctx) throw new Error("useTasks must be used within a TaskProvider");
  return ctx;
}
