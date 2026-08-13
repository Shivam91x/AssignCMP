import { Routes, Route } from "react-router-dom";
import { TaskProvider } from "./context/TaskContext";
import Dashboard from "./pages/Dashboard";
import TaskDetails from "./pages/TaskDetails";

export default function App() {
  return (
    <TaskProvider>
      <div className="app">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/tasks/:id" element={<TaskDetails />} />
          <Route path="*" element={<Dashboard />} />
        </Routes>
      </div>
    </TaskProvider>
  );
}
