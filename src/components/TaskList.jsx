function TaskList({ tasks, completeTask }) {
  return (
    <div>
      {tasks.length === 0 ? (
        <p>No tasks.</p>
      ) : (
        <ul>
          {tasks.map((item) => (
            <li key={item.id}>
              {item.title} - {item.priority} - {item.status}

              {item.status === 'PENDING' && (
                <button onClick={() => completeTask(item.id)}>
                  Complete
                </button>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default TaskList;