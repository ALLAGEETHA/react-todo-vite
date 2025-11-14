import ToDoItem from "./ToDoItem";

export default function ToDoList({
  todos,
  deleteTodo,
  toggleComplete,
  editTodo,
  toggleEditing,
}) {
  return (
    <div className="list">
      {todos.length === 0 ? (
        <p className="empty">No tasks yet…</p>
      ) : (
        todos.map((todo) => (
          <ToDoItem
            key={todo.id}
            todo={todo}
            deleteTodo={deleteTodo}
            toggleComplete={toggleComplete}
            editTodo={editTodo}
            toggleEditing={toggleEditing}
          />
        ))
      )}
    </div>
  );
}
