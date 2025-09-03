let Input = ({ setTask, task }) => {
  return (
    <input
      type="text"
      placeholder="Enter your task"
      className="input"
      value={task}
      onChange={(e) => setTask(e.target.value)}
    />
  );
};

export default Input;
