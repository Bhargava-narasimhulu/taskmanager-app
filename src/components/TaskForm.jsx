import './TaskForm.css';

function TaskForm({
  task,
  setTask,
  priority,
  setPriority,
  addTask
}) {
  return (
    <div className="task-form">
      <h2>Create Task</h2>

      <div className="form-group">
        <label htmlFor="task">
          Task
        </label>

        <input
          id="task"
          type="text"
          placeholder="What do you want to accomplish?"
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />
      </div>

      <div className="form-group">
        <label htmlFor="priority">
          Priority
        </label>

        <select
          id="priority"
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
        >
          <option value="LOW">Low</option>
          <option value="MEDIUM">Medium</option>
          <option value="HIGH">High</option>
        </select>
      </div>

      <button
        className="add-task-button"
        onClick={addTask}
      >
        Add Task
      </button>
    </div>
  );
}

export default TaskForm;