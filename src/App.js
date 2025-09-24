import React from "react";
import TaskManager from "./components/TaskManager";
import Notes from "./components/Notes";
import Clock from "./components/Clock";
import Counter from "./components/Counter";
import ThemeToggle from "./components/ThemeToggle";
import { ThemeProvider } from "./context/ThemeContext";
import "./App.css";

function App() {
  return (
    <ThemeProvider>
      <div className="container">
        <h1>🚀 Productivity Dashboard</h1>
        <ThemeToggle />
        <Clock />
        <TaskManager />
        <Notes />
        <Counter />
      </div>
    </ThemeProvider>
  );
}

export default App;
