import { useState } from 'react';
import Navbar from './components/Navbar';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';

function App() {
  const [task, setTask] = useState('');
  const [priority, setPriority] = useState('MEDIUM');
  const [tasks, setTasks] = useState([]);
  const [page, setPage] = useState('home');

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

      <Navbar
        page={page}
        setPage={setPage}
      />

      <hr />

      {page === 'home' && (
        <div>
          <TaskForm
            task={task}
            setTask={setTask}
            priority={priority}
            setPriority={setPriority}
            addTask={addTask}
          />

          <h2>Pending Tasks</h2>

          <TaskList
            tasks={pendingTasks}
            completeTask={completeTask}
          />
        </div>
      )}

      {page === 'history' && (
        <div>
          <h2>Task History</h2>

          <TaskList
            tasks={tasks}
            completeTask={completeTask}
          />
        </div>
      )}

      {page === 'completed' && (
        <div>
          <h2>Completed Tasks</h2>

          <TaskList
            tasks={completedTasks}
            completeTask={completeTask}
          />
        </div>
      )}
    </div>
  );
}

export default App;