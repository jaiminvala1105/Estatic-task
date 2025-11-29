import React from 'react';
import TaskList from './TaskList';
import TaskForm from './TaskForm';

const Home = ({ onLogout }) => {
  const [refreshTrigger, setRefreshTrigger] = React.useState(0);

  const handleTaskAdded = () => {
    setRefreshTrigger(prev => prev + 1);
  };

  return (
    <div className="home-container">
      <header className="app-header">
        <h1>Task Manager</h1>
        <button onClick={onLogout} className="btn-secondary">Logout</button>
      </header>
      <main className="app-content">
        <section className="task-form-section">
          <h2>Add New Task</h2>
          <TaskForm onTaskAdded={handleTaskAdded} />
        </section>
        <section className="task-list-section">
          <h2>Your Tasks</h2>
          <TaskList key={refreshTrigger} />
        </section>
      </main>
    </div>
  );
};

export default Home;
