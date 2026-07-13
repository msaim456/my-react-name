import React, { useState } from 'react';

export default function App() {
  
  const [tasks, setTasks] = useState([]);
  const [inputText, setInputText] = useState('');

  
  const addTask = (e) => {
    e.preventDefault(); 
    if (inputText === '') return;

    const newTask = { id: Date.now(), text: inputText, isCompleted: false };
    setTasks([...tasks, newTask]); 
    setInputText(''); 
  };

  
  const toggleTask = (id) => {
    const updated = tasks.map(task => 
      task.id === id ? { ...task, isCompleted: !task.isCompleted } : task
    );
    setTasks(updated);
  };

  
  const deleteTask = (id) => {
    const remaining = tasks.filter(task => task.id !== id);
    setTasks(remaining);
  };

  return (
    <div>
      <h1>Task Manager</h1>
      <p>Total Tasks: {tasks.length}</p>


      <form onSubmit={addTask}>
        <input 
          type="text" 
          placeholder="Type here" 
          value={inputText} 
          onChange={(e) => setInputText(e.target.value)} 
        />
        <button type="submit">Add</button>
      </form>

  
      <ul>
        {tasks.map(task => (
          <li key={task.id}>
            <input 
              type="checkbox" 
              checked={task.isCompleted} 
              onChange={() => toggleTask(task.id)} 
            />
            <span style={{ textDecoration: task.isCompleted ? 'line-through' : 'none' }}>
              {task.text}
            </span>
            <button onClick={() => deleteTask(task.id)}>X</button>
          </li>
        ))}
      </ul>
    </div>
  );
}