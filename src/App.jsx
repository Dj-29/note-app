import { useState } from "react";
import "./App.css";
import Button from "./components/Button";
import Input from "./components/input";
import { Card } from "./components/Card";

function App() {
  const [task, setTask] = useState("");
  const [dailyTasks, setDailyTasks] = useState([]);
  const [weeklyTasks, setWeeklyTasks] = useState([]);
  const [monthlyTasks, setMonthlyTasks] = useState([]);

  const addItem = (newItem, bp) => {
    if (!newItem) return;
    if (bp === "daily") {
      setDailyTasks((prev) => [...prev, newItem]);
    } else if (bp === "weekly") {
      setWeeklyTasks((prev) => [...prev, newItem]);
    } else if (bp === "monthly") {
      setMonthlyTasks((prev) => [...prev, newItem]);
    }
    setTask("");
  };

  return (
    <div className="container">
      <div className="controls">
        <Input setTask={setTask} task={task} />
        <Button text="daily" onClick={() => addItem(task, "daily")} />
        <Button text="weekly" onClick={() => addItem(task, "weekly")} />
        <Button text="monthly" onClick={() => addItem(task, "monthly")} />
      </div>
      <div className="cards">
        <Card title="Daily tasks" items={dailyTasks} />
        <Card title="Weekly tasks" items={weeklyTasks} />
        <Card title="Monthly tasks" items={monthlyTasks} />
      </div>
    </div>
  );
}

export default App;
