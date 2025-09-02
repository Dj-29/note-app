import "./App.css";
import Button from "./components/Button";
import Input from "./components/input";

function App() {
  return (
    <div className="container">
      <div className="controls">
        <Input />
        <Button text={"daily"} />
        <Button text={"weekly"} />
        <Button text={"monthly"} />
      </div>
    </div>
  );
}

export default App;
