import React, { useState, useRef, useMemo } from "react";
import useLocalStorage from "../hooks/useLocalStorage";

const TaskManager = () => {
  const [tasks, setTasks] = useLocalStorage("tasks", []);
  const [filter, setFilter] = useState("");
  const inputRef = useRef();

  const addTask = () => {
    const text = inputRef.current.value.trim();
    if (text) {
      setTasks([...tasks, { id: Date.now(), text, completed: false }]);
      inputRef.current.value = "";
    }
  };

  const toggleTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const filteredTasks = useMemo(() => {
    return tasks.filter((task) =>
      task.text.toLowerCase().includes(filter.toLowerCase())
    );
  }, [tasks, filter]);

  return (
    <div className="card">
      <h2>✅ Task Manager</h2>
      <input ref={inputRef} type="text" placeholder="Enter task..." />
      <button onClick={addTask}>Add Task</button>

      <input
        type="text"
        placeholder="Search tasks..."
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
      />

      <ul>
        {filteredTasks.map((task) => (
          <li key={task.id}>
            <span
              style={{
                textDecoration: task.completed ? "line-through" : "none",
                cursor: "pointer",
              }}
              onClick={() => toggleTask(task.id)}
            >
              {task.text}
            </span>
            <button
              style={{ marginLeft: "10px", background: "red" }}
              onClick={() => deleteTask(task.id)}
            >
              ❌
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TaskManager;
