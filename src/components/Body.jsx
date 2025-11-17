import React, { useState } from 'react';
import ToDoList from './ToDoList';
import ToDoItem from './ToDoItem';

function Body({ todos, addTodo, deleteTodo, editTodo, toggleComplete}) {
  const [hover, setHover] = useState(false);
  const [goToList, setGoToList] = useState(false);

  function handlePage() {
    setGoToList(true);
  }

  if (goToList) {
    return (
      <div className="p-5 max-w-xl mx-auto">
        <div className="sticky top-0 bg-white z-10 p-3 border-b border-gray-300">
          <ToDoItem addTodo={addTodo} />
        </div>

        <div className="mt-5 space-y-3">
          <ToDoList todos={todos} deleteTodo={deleteTodo} editTodo={editTodo} toggleComplete={toggleComplete}/>
        </div>
      </div>
    );
  }

  return (
    <div className="text-center p-10">
      <h1 className="text-red-500 text-3xl font-bold">
        📝 Welcome to Your To-Do List!
      </h1>

      <p className="text-red-500 mt-10 text-lg">
        Stay organized and get things done — one task at a time.
      </p>

      <button
        onClick={handlePage}
        className="mt-20 w-40 py-2 rounded-lg"
        style={{
          backgroundColor: hover ? "black" : "red",
          color: "wheat",
        }}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
      >
        Start
      </button>
    </div>
  );
}

export default Body;
