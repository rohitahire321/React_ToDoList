import { useState } from "react";

function ToDoList({ todos, toggleComplete, deleteTodo, editTodo }) {
  const [editingId, setEditingId] = useState(null);
  const [newText, setNewText] = useState("");

  return (
    <ul className="space-y-3">
      {todos.map((todo) => (
        <li
          key={todo.id}
          className="px-4 py-3 rounded-lg bg-red-600 border border-black flex justify-between items-center"
          style={{ color: "wheat" }}
        >
          {editingId === todo.id ? (
            <input
              value={newText}
              onChange={(e) => setNewText(e.target.value)}
              className="flex-1 px-2 py-1 text-white"
            />
          ) : (
            <span
              onClick={() => toggleComplete(todo.id)}
              className={`flex-1 cursor-pointer text-xl ${
                todo.completed ? "line-through opacity-60" : ""
              }`}
            >
              {todo.text}
            </span>
          )}

          {/* ACTION BUTTONS */}
          <div className="flex gap-3 ml-4">
            {editingId === todo.id ? (
              <button
                className="px-3 py-1 bg-green-700 rounded" style={{color: "wheat"}}
                onClick={() => {
                  editTodo(todo.id, newText);
                  setEditingId(null);
                }}
              >
                Save
              </button>
            ) : (
              <button
                className="px-3 py-1 bg-yellow-500 rounded" style={{color: "wheat"}}
                onClick={() => {
                  setEditingId(todo.id);
                  setNewText(todo.text);
                }}
              >
                Edit
              </button>
            )}

            <button
              className="px-3 py-1 bg-black text-white rounded" style={{color: "wheat"}}
              onClick={() => deleteTodo(todo.id)}
            >
              Delete
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
}

export default ToDoList;
