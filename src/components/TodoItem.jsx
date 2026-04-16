import React from 'react';

const TodoItem = ({ todo, toggleComplete, deleteTodo }) => {
  return (
    <div className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      <div className="todo-content" onClick={() => toggleComplete(todo.id)}>
        <div className="checkbox">
          {todo.completed && <span className="check-mark">✓</span>}
        </div>
        <span className="todo-text">{todo.text}</span>
      </div>
      <button className="delete-btn" onClick={() => deleteTodo(todo.id)}>
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M18 6L6 18M6 6l12 12" />
        </svg>
      </button>
    </div>
  );
};

export default TodoItem;
