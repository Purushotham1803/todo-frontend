import React, { useState } from 'react';
import axios from 'axios';

const TaskForm = ({ onTaskAdded }) => {
  const [task, setTask] = useState({
    title: '',
    description: '',
    dueDate: '',
    completed: false
  });

  const handleChange = e => {
    const { name, value, type, checked } = e.target;
    setTask({ ...task, [name]: type === 'checkbox' ? checked : value });
  };

  const handleSubmit = async e => {
    e.preventDefault();

    try {
      await axios.post('http://localhost:8080/api/tasks', task);
      setTask({ title: '', description: '', dueDate: '', completed: false });
      onTaskAdded(); // this tells the parent to refresh the list
    } catch (err) {
      console.error('Error adding task:', err);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="title" placeholder="Title" value={task.title} onChange={handleChange} required />
      <input name="description" placeholder="Description" value={task.description} onChange={handleChange} />
      <input type="date" name="dueDate" value={task.dueDate} onChange={handleChange} />
      <label>
        Completed:
        <input type="checkbox" name="completed" checked={task.completed} onChange={handleChange} />
      </label>
      <button type="submit">Add Task</button>
    </form>
  );
};

export default TaskForm;
