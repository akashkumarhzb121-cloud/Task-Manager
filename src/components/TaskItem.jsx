import { useState } from "react";


function TaskItem({ task, index, deleteTask, editTask, toggleTask }) {

  const [isEditing, setIsEditing] = useState(false);
  const [editedValue, setEditedValue] = useState(task.text);

  const handleSave = () => {
    if (!editedValue.trim()) return;

    editTask(index, editedValue);
    setIsEditing(false);
  };

  return (
    <div className="task-item">

      {/* Checkbox */}
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => toggleTask(index)}
      />

      {isEditing ? (
        <>
          <input
            type="text"
            value={editedValue}
            onChange={(e) => setEditedValue(e.target.value)}
          />
          <button onClick={handleSave}>Save</button>
        </>
      ) : (
        <>
          <span
            className={`task-text ${
              task.completed ? "completed" : ""
            }`}
          >
            {task.text}
          </span>

          <button onClick={() => setIsEditing(true)}>
            Edit
          </button>

          <button onClick={() => deleteTask(index)}>
            Delete
          </button>
        </>
      )}
    </div>
  );
}

export default TaskItem;