import React from 'react';

function TaskCard({ task, onDelete }) {
  return (
    <div className="task-card">
      <h3>{task.text}</h3>
      <button onClick={() => onDelete(task.id)}>Complete</button>
    </div>
  );
}

export default TaskCard;
