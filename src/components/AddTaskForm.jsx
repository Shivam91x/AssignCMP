import { useState } from "react";

export default function AddTaskForm({ onAdd, isAdding }) {
  const [title, setTitle] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const trimmed = title.trim();
    if (!trimmed || isAdding) return;
    try {
      await onAdd(trimmed);
      setTitle("");
    } catch {
      // errors are handled by the caller; keep input text so user can retry
    }
  };

  return (
    <form className="add-task" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Add a new task…"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        disabled={isAdding}
        aria-label="New task title"
      />
      <button type="submit" className="btn btn-primary" disabled={isAdding || !title.trim()}>
        {isAdding ? "Adding…" : "Add Task"}
      </button>
    </form>
  );
}
