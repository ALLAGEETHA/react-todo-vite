import { useState, useEffect } from "react";

export default function ToDoItem({
  todo,
  deleteTodo,
  toggleComplete,
  editTodo,
  toggleEditing,
}) {
  const [editValue, setEditValue] = useState(todo.text);

  useEffect(() => {
    setEditValue(todo.text);
  }, [todo.text, todo.isEditing]);

  const handleSave = () => {
    const trimmed = editValue.trim();
    if (!trimmed) return;
    editTodo(todo.id, trimmed);
  };

  const handleCancel = () => {
    setEditValue(todo.text);
    toggleEditing(todo.id);
  };

  return (
    <div className="todo-item">
      {todo.isEditing ? (
        <div className="edit-mode">
          <input
            className="edit-input"
            value={editValue}
            onChange={(e) => setEditValue(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleSave();
              if (e.key === "Escape") handleCancel();
            }}
            autoFocus
          />

          <div className="edit-actions">
            <button className="save" onClick={handleSave}>
              Save
            </button>
            <button className="cancel" onClick={handleCancel}>
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <>
          <div className="todo-content">
            <input
              type="checkbox"
              className="todo-checkbox"
              checked={todo.completed}
              onChange={() => toggleComplete(todo.id)}
            />
            <span
              className={`todo-text ${todo.completed ? "completed" : ""}`}
              onClick={() => toggleComplete(todo.id)}
            >
              {todo.text}
            </span>
          </div>

          <div className="todo-actions">
            <button className="edit" onClick={() => toggleEditing(todo.id)}>
              Edit
            </button>

            <button className="delete" onClick={() => deleteTodo(todo.id)}>
              Delete
            </button>
          </div>
        </>
      )}
    </div>
  );
}
