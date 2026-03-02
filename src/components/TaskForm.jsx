import { useState } from "react";


function TaskForm({ addTask }) {

  // State for input field
  const [task, setTask] = useState("");

  // Function runs when form is submitted
  const handleSubmit = (e) => {
    e.preventDefault();

    // Prevent empty tasks
    if (!task.trim()) return;

    // Send task to parent component
    addTask(task);

    // Clear input field
    setTask("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        value={task}
        onChange={(e) => setTask(e.target.value)}
        placeholder="Enter task"
      />
      <button>Add</button>
    </form>
  );
}

export default TaskForm;