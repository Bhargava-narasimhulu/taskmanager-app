import { useState } from 'react';
import './TaskList.css';

function TaskList({
  tasks,
  completeTask,
  deleteTask,
  editingTask,
  setEditingTask,
  updateTask
}) {
  const [editTitle, setEditTitle] = useState('');
  const [editPriority, setEditPriority] = useState('MEDIUM');

  const startEditing = (item) => {
    setEditingTask(item.id);
    setEditTitle(item.title);
    setEditPriority(item.priority);
  };

  const saveEdit = (id) => {
    updateTask(id, editTitle, editPriority);
  };

  const cancelEdit = () => {
    setEditingTask(null);
    setEditTitle('');
    setEditPriority('MEDIUM');
  };

  return (
    <div className="task-list">

      {tasks.length === 0 ? (
        <p className="empty-message">
          No tasks available.
        </p>
      ) : (
        tasks.map((item) => (

          <div
            className={
              item.status === 'COMPLETED'
                ? 'task-card completed'
                : 'task-card'
            }
            key={item.id}
          >

            {editingTask === item.id ? (

              <div className="edit-form">

                <input
                  type="text"
                  value={editTitle}
                  onChange={(e) =>
                    setEditTitle(e.target.value)
                  }
                />

                <select
                  value={editPriority}
                  onChange={(e) =>
                    setEditPriority(e.target.value)
                  }
                >
                  <option value="LOW">Low</option>
                  <option value="MEDIUM">Medium</option>
                  <option value="HIGH">High</option>
                </select>

                <div className="task-actions">

                  <button
                    className="save-button"
                    onClick={() => saveEdit(item.id)}
                  >
                    Save
                  </button>

                  <button
                    className="cancel-button"
                    onClick={cancelEdit}
                  >
                    Cancel
                  </button>

                </div>

              </div>

            ) : (

              <>
                <div className="task-info">

                  <h3>{item.title}</h3>

                  <div className="task-meta">

                    <span
                      className={`priority-badge ${item.priority.toLowerCase()}`}
                    >
                      {item.priority}
                    </span>

                    <span className="status">
                      {item.status}
                    </span>

                  </div>

                </div>

                <div className="task-actions">

                  {item.status === 'PENDING' && (
                    <button
                      className="complete-button"
                      onClick={() =>
                        completeTask(item.id)
                      }
                    >
                      Complete
                    </button>
                  )}

                  <button
                    className="edit-button"
                    onClick={() => startEditing(item)}
                  >
                    Edit
                  </button>

                  <button
                    className="delete-button"
                    onClick={() =>
                      deleteTask(item.id)
                    }
                  >
                    Delete
                  </button>

                </div>
              </>

            )}

          </div>

        ))
      )}

    </div>
  );
}

export default TaskList;