import React, { useState } from 'react';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';

function App() {
  const [refreshKey, setRefreshKey] = useState(0);

  const handleTaskAdded = () => {
    setRefreshKey(prev => prev + 1); // causes TaskList to reload
  };

  return (
    <div className="App">
      <h1>To-Do List</h1>
      <TaskForm onTaskAdded={handleTaskAdded} />
      <TaskList key={refreshKey} />
    </div>
  );
}

export default App;
