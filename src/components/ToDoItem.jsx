import { useState } from "react";

function ToDoItem({ addTodo }) {
  const [task, setTask] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (task.trim() !== "") {
      addTodo(task);
      setTask("");
    }
  };

  return (
    <div >
    <i style={{color: "red" , }}>if u complete your task just click on it then app will mark a cross on it.</i>
    <form onSubmit={handleSubmit} className="flex gap-3">
      <input
        value={task}
        onChange={(e) => setTask(e.target.value)}
        placeholder="Enter a task"
        className="flex-1 px-4 py-2 text-xl bg-red-600 rounded-lg"
        style={{ color: "wheat" }}
      />

      <button
        type="submit"
        className="px-4 py-2 rounded-lg text-xl"
        style={{ backgroundColor: "black", color: "wheat" }}
      >
        Add
      </button>
    </form>
    </div>
  );
}

export default ToDoItem;
