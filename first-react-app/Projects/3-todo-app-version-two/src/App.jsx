import "bootstrap/dist/css/bootstrap.min.css";
import AppName from "./component/AppName";
import AddTodo from "./component/AddTodo";

import "./App.css";
import TodoItem from "./component/TodoItem";
import TodoItemsList from "./component/TodoItemsList";
function App() {
  const todoItems = [
    {
      nameIs: "Buy Milk",
      dueDate: "15/08/2025",
    },
    {
      nameIs: "Go to College",
      dueDate: "15/08/2025",
    },
    {
      nameIs: "Please complete this course Sumit",
      dueDate: "30/08/2025",
    },
  ];

  return (
    <center className="todo-container">
      <AppName />
      <AddTodo />
      <TodoItemsList todoItems={todoItems}></TodoItemsList>
    </center>
  );
}

export default App;
