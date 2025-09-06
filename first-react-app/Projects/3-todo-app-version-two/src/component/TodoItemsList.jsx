import TodoItem from "./TodoItem";
const TodoItemsList = ({ todoItems }) => {
  return (
    <div className="items-container">
      {todoItems.map((item) => (
        <TodoItem todoName={item.nameIs} todoDate={item.dueDate}></TodoItem>
      ))}
    </div>
  );
};
export default TodoItemsList;
