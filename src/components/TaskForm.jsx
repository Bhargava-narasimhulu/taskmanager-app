function TaskForm({
  task,
  setTask,
  priority,
  setPriority,
  addTask
}) {
  return (
    <div>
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
    </div>
  );
}

export default TaskForm;