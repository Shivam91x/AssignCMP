import { useNavigate } from "react-router-dom";

export default function TaskItem({ task, onToggle, onDelete }) {
  const navigate = useNavigate();

  const handleRowClick = () => {
    navigate(`/tasks/${task.id}`);
  };

  const stop = (e) => e.stopPropagation();

  return (
    <li className="task-item" onClick={handleRowClick}>
      <input
        type="checkbox"
        className="task-item__checkbox"
        checked={task.completed}
        onClick={stop}
        onChange={(e) => onToggle(task.id, e.target.checked)}
        aria-label={`Mark "${task.title}" as ${task.completed ? "incomplete" : "complete"}`}
      />
      <span className={`task-item__title ${task.completed ? "task-item__title--done" : ""}`}>
        {task.title}
      </span>
      <button
        className="btn btn-danger task-item__delete"
        onClick={(e) => {
          stop(e);
          onDelete(task.id);
        }}
      >
        Delete
      </button>
    </li>
  );
}
