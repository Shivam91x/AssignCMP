import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Loading, ErrorState } from "../components/StateViews";
import { useTasks } from "../context/TaskContext";
import { fetchTodoById } from "../api/todos";

export default function TaskDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getTaskById, removeTask } = useTasks();

  const contextTask = getTaskById(id);
  const [task, setTask] = useState(contextTask || null);
  const [status, setStatus] = useState(contextTask ? "success" : "loading");
  const [error, setError] = useState(null);

  useEffect(() => {
    if (contextTask) {
      setTask(contextTask);
      setStatus("success");
      return;
    }
    // Fallback: fetch directly, e.g. on a hard refresh or an id outside the loaded page of 10
    setStatus("loading");
    fetchTodoById(id)
      .then((data) => {
        setTask(data);
        setStatus("success");
      })
      .catch((err) => {
        setError(err.message || "Task not found");
        setStatus("error");
      });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const handleDelete = async () => {
    await removeTask(task.id);
    navigate("/");
  };

  if (status === "loading") return <main className="container"><Loading /></main>;
  if (status === "error" || !task) {
    return (
      <main className="container">
        <ErrorState message={error || "Task not found"} onRetry={() => navigate("/")} />
      </main>
    );
  }

  return (
    <main className="container">
      <span className="back-link" onClick={() => navigate("/")} role="link" tabIndex={0}>
        ← Back to dashboard
      </span>

      <div className="details-card">
        <div className="details-card__row">
          <span className="details-card__label">Task ID</span>
          <span className="details-card__value">{task.id}</span>
        </div>
        <div className="details-card__row">
          <span className="details-card__label">User ID</span>
          <span className="details-card__value">{task.userId ?? "—"}</span>
        </div>
        <div className="details-card__row">
          <span className="details-card__label">Title</span>
          <span className="details-card__value">{task.title}</span>
        </div>
        <div className="details-card__row">
          <span className="details-card__label">Status</span>
          <span className="details-card__value">
            <span className={`status-pill ${task.completed ? "status-pill--done" : "status-pill--pending"}`}>
              {task.completed ? "Completed" : "Pending"}
            </span>
          </span>
        </div>
        <div className="details-card__row">
          <span className="details-card__label">Description</span>
          <span className="details-card__value">
            No description provided for this task.
          </span>
        </div>

        <div className="details-card__actions">
          <button className="btn btn-secondary" onClick={() => navigate("/")}>
            Back
          </button>
          <button className="btn btn-danger" onClick={handleDelete}>
            Delete
          </button>
        </div>
      </div>
    </main>
  );
}
