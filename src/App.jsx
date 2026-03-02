import { useState, useEffect } from "react";
import TaskForm from "./components/TaskForm";
import TaskItem from "./components/TaskItem";

function App() {

  /*STATE SECTION*/

  // Load tasks from localStorage (only once)
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("tasks");
    return saved ? JSON.parse(saved) : [];
  });

  // Filter state
  const [filter, setFilter] = useState("all");


  /*SIDE EFFECT SECTION*/

  // Save tasks whenever tasks change
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);


  /*LOGIC FUNCTIONS*/

  // Add task
  const addTask = (newTask) => {
    setTasks([
      ...tasks,
      {
        text: newTask,
        completed: false
      }
    ]);
  };

  // Delete task
  const deleteTask = (indexToDelete) => {
    const updatedTasks = tasks.filter(
      (_, index) => index !== indexToDelete
    );
    setTasks(updatedTasks);
  };

  // Edit task
  const editTask = (indexToEdit, updatedText) => {
    const updatedTasks = [...tasks];
    updatedTasks[indexToEdit].text = updatedText;
    setTasks(updatedTasks);
  };

  // Toggle completed
  const toggleTask = (indexToToggle) => {
    const updatedTasks = tasks.map((task, index) =>
      index === indexToToggle
        ? { ...task, completed: !task.completed }
        : task
    );
    setTasks(updatedTasks);
  };


  /*DERIVED DATA (FILTERED TASKS)*/

  const filteredTasks = tasks.filter((task) => {
    if (filter === "completed") return task.completed;
    if (filter === "pending") return !task.completed;
    return true;
  });


  /*UI SECTION*/

  return (
    <div className="container">
      <h1>Task Manager</h1>

      <TaskForm addTask={addTask} />

      <div className="filter-buttons">
        <button onClick={() => setFilter("all")}>All</button>
        <button onClick={() => setFilter("completed")}>Completed</button>
        <button onClick={() => setFilter("pending")}>Pending</button>
      </div>

      {filteredTasks.map((task, index) => (
        <TaskItem
          key={index}
          task={task}
          index={index}
          deleteTask={deleteTask}
          editTask={editTask}
          toggleTask={toggleTask}
        />
      ))}
    </div>
  );
}

export default App;