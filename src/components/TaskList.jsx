import './TaskList.css';

function TaskList({
  tasks,
  completeTask,
  deleteTask
}) {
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
                  onClick={() => completeTask(item.id)}
                >
                  Complete
                </button>
              )}

              <button
                className="delete-button"
                onClick={() => deleteTask(item.id)}
              >
                Delete
              </button>

            </div>

          </div>
        ))
      )}

    </div>
  );
}

export default TaskList;