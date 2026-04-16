function TodoItem({ todo, toggleComplete, deleteTodo }) {
  return (
    <li>
      <span
        onClick={() => toggleComplete(todo.id)}
        style={{
          textDecoration: todo.completed ? "line-through" : "none"
        }}
      >
        {todo.task}
      </span>
      <button onClick={() => deleteTodo(todo.id)}>❌</button>
    </li>
  );
}

export default TodoItem;