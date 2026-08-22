import { useState } from 'react';

function App() {
  const [task, setTask] = useState('');
  const [priority, setPriority] = useState('MEDIUM');
  const [tasks, setTasks] = useState([]);

  const addTask = () => {
    if (task.trim() === '') {
      return;
    }

    const newTask = {
      id: Date.now(),
      title: task,
      priority: priority,
      status: 'PENDING'
    };

    setTasks([...tasks, newTask]);

    setTask('');
    setPriority('MEDIUM');
  };

  const completeTask = (id) => {
    setTasks(
      tasks.map((item) =>
        item.id === id
          ? { ...item, status: 'COMPLETED' }
          : item
      )
    );
  };

  const pendingTasks = tasks.filter(
    (item) => item.status === 'PENDING'
  );

  const completedTasks = tasks.filter(
    (item) => item.status === 'COMPLETED'
  );

  return (
    <div>
      <h1>Task Management App</h1>

      <h2>Create Task</h2>

      <input
        type="text"
        placeholder="Enter your task"
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />

      <select
        value={priority}
        onChange={(e) => setPriority(e.target.value)}
      >
        <option value="LOW">Low</option>
        <option value="MEDIUM">Medium</option>
        <option value="HIGH">High</option>
      </select>

      <button onClick={addTask}>
        Add Task
      </button>

      <hr />

      <h2>Pending Tasks</h2>

      {pendingTasks.length === 0 ? (
        <p>No pending tasks.</p>
      ) : (
        <ul>
          {pendingTasks.map((item) => (
            <li key={item.id}>
              {item.title} - {item.priority} - {item.status}

              <button onClick={() => completeTask(item.id)}>
                Complete
              </button>
            </li>
          ))}
        </ul>
      )}

      <hr />

      <h2>Completed Tasks</h2>

      {completedTasks.length === 0 ? (
        <p>No completed tasks.</p>
      ) : (
        <ul>
          {completedTasks.map((item) => (
            <li key={item.id}>
              {item.title} - {item.priority} - {item.status}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;