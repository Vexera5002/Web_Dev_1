import React, { useState } from 'react';
import './App.css';
import TaskCard from './components/TaskCard';

function App() {
  const [tasks, setTasks] = useState([{ id: 1, text: "Check lifejackets and paddles" }]);
  const [inputText, setInputText] = useState("");

  const handleAddTask = (e) => {
    e.preventDefault();
    if (inputText.trim() === "") return;
    const newTask = { id: Date.now(), text: inputText };
    setTasks([...tasks, newTask]);
    setInputText("");
  };

  const handleDeleteTask = (idToRemove) => {
    setTasks(tasks.filter((task) => task.id !== idToRemove));
  };

  return (
    <div className="app-container">
      <h1>Whitewater Rafting Prep Checklist</h1>
      <form className="input-bar" onSubmit={handleAddTask}>
        <input
          type="text"
          placeholder="Add a rafting prep task..."
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
        />
        <button type="submit">Add</button>
      </form>
      <div className="task-board">
        {tasks.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            onDelete={handleDeleteTask}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
