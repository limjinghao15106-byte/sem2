const Task = ({ id, task, isDone, toggleTaskButton }) => {
  console.log(task);

  const handleCheckboxClick = (e) => {
    toggleTaskButton(id);
  };
  return (
    <div className="d-flex align-items-center my-2">
      <input
        type="checkbox"
        className="me-3"
        checked={isDone}
        onChange={handleCheckboxClick}
        readOnly
      />
      <span className={isDone ? "text-decoration-line-through" : ""}>
        {task}
      </span>
    </div>
  );
};

export default Task;

// AI__________________________________________________________________//
import { useState } from "react";

function App() {
  const [tasks, setTasks] = useState([]);

  function addTask(taskName) {
    setTasks((currentTasks) => [
      ...currentTasks,
      { id: crypto.randomUUID(), name: taskName, done: false },
    ]);
  }

  return <AddTodoForm onAddTask={addTask} />;
}

function AddTodoForm({ onAddTask }) {
  const [taskName, setTaskName] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    const trimmedName = taskName.trim();
    if (!trimmedName) return;

    onAddTask(trimmedName);
    setTaskName("");
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        value={taskName}
        onChange={(event) => setTaskName(event.target.value)}
        placeholder="Add a task"
      />
      <button type="submit">Add</button>
    </form>
  );
}
