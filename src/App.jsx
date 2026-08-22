import { useState } from 'react';
import Navbar from './components/Navbar';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import './App.css';

function App() {
  const [task, setTask] = useState('');
  const [priority, setPriority] = useState('MEDIUM');
  const [tasks, setTasks] = useState([]);
  const [page, setPage] = useState('home');
  const [editingTask, setEditingTask] = useState(null);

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

  const deleteTask = (id) => {
    setTasks(
      tasks.filter((item) => item.id !== id)
    );
  };

  const updateTask = (id, title, priority) => {
    if (title.trim() === '') {
      return;
    }

    setTasks(
      tasks.map((item) =>
        item.id === id
          ? {
              ...item,
              title: title,
              priority: priority
            }
          : item
      )
    );

    setEditingTask(null);
  };

  const pendingTasks = tasks.filter(
    (item) => item.status === 'PENDING'
  );

  const completedTasks = tasks.filter(
    (item) => item.status === 'COMPLETED'
  );

  return (
    <div className="app">

      <header className="header">
        <h1>Task Management App</h1>
      </header>

      <main className="main-content">

        <Navbar
          page={page}
          setPage={setPage}
        />

        {page === 'home' && (
          <div>
            <h2 className="page-title">
              Home
            </h2>

            <div className="section">
              <TaskForm
                task={task}
                setTask={setTask}
                priority={priority}
                setPriority={setPriority}
                addTask={addTask}
              />
            </div>

            <div className="section">
              <h2>Pending Tasks</h2>

              <TaskList
                tasks={pendingTasks}
                completeTask={completeTask}
                deleteTask={deleteTask}
                editingTask={editingTask}
                setEditingTask={setEditingTask}
                updateTask={updateTask}
              />
            </div>
          </div>
        )}

        {page === 'history' && (
          <div>
            <h2 className="page-title">
              Task History
            </h2>

            <div className="section">
              <TaskList
                tasks={tasks}
                completeTask={completeTask}
                deleteTask={deleteTask}
                editingTask={editingTask}
                setEditingTask={setEditingTask}
                updateTask={updateTask}
              />
            </div>
          </div>
        )}

        {page === 'completed' && (
          <div>
            <h2 className="page-title">
              Completed Tasks
            </h2>

            <div className="section">
              <TaskList
                tasks={completedTasks}
                completeTask={completeTask}
                deleteTask={deleteTask}
                editingTask={editingTask}
                setEditingTask={setEditingTask}
                updateTask={updateTask}
              />
            </div>
          </div>
        )}

      </main>
    </div>
  );
}

export default App;