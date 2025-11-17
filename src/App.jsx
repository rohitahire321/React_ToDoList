import './App.css';
import Header from './components/Header';
import Body from './components/Body';
import { useState } from 'react';

function App() {
  const [todos, setTodos] = useState([]);

  // Add new todo
function addTodo(text) {
  const newTodo = {
    id: Date.now(),
    text,
    completed: false
  };
  setTodos([...todos, newTodo]);
}

// Toggle complete
function toggleComplete(id) {
  setTodos(
    todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    )
  );
}

// Delete todo
function deleteTodo(id) {
  setTodos(todos.filter(todo => todo.id !== id));
}

// Edit todo text
function editTodo(id, newText) {
  setTodos(
    todos.map(todo =>
      todo.id === id ? { ...todo, text: newText } : todo
    )
  );
}


  return (
    <>
      <Header />
      <Body todos={todos} addTodo={addTodo} deleteTodo={deleteTodo} editTodo={editTodo} toggleComplete={toggleComplete}/>
    </>
  );
}

export default App;
