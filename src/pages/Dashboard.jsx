import Header from "../components/Header";
import AddTaskForm from "../components/AddTaskForm";
import TaskList from "../components/TaskList";
import { Loading, ErrorState, EmptyState } from "../components/StateViews";
import { useTasks } from "../context/TaskContext";

export default function Dashboard() {
  const { tasks, status, error, isAdding, loadTasks, addTask, toggleTask, removeTask } =
    useTasks();

  const completedCount = tasks.filter((t) => t.completed).length;

  return (
    <>
      <Header completedCount={completedCount} totalCount={tasks.length} />
      <main className="container">
        <AddTaskForm onAdd={addTask} isAdding={isAdding} />

        {status === "loading" && <Loading />}
        {status === "error" && <ErrorState message={error} onRetry={loadTasks} />}
        {status === "success" && tasks.length === 0 && <EmptyState />}
        {status === "success" && tasks.length > 0 && (
          <TaskList tasks={tasks} onToggle={toggleTask} onDelete={removeTask} />
        )}
      </main>
    </>
  );
}
