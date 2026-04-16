import React, { useState, useEffect } from 'react'
import TodoList from './components/TodoList'
import './App.css'

function App() {
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem('todos')
    return saved ? JSON.parse(saved) : [
      { id: 1, text: 'Create a stunning TODO app', completed: true },
      { id: 2, text: 'Use Glassmorphism design', completed: false },
      { id: 3, text: 'Add interactive animations', completed: false },
    ]
  })
  const [inputValue, setInputValue] = useState('')

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos))
  }, [todos])

  const addTodo = (e) => {
    e.preventDefault()
    if (!inputValue.trim()) return
    
    const newTodo = {
      id: Date.now(),
      text: inputValue,
      completed: false
    }
    setTodos([newTodo, ...todos])
    setInputValue('')
  }

  const toggleComplete = (id) => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ))
  }

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id))
  }

  return (
    <div className="app-container">
      <div className="glass-card">
        <header>
          <h1>Focus Task</h1>
          <p className="subtitle">Stay organized, stay productive</p>
        </header>

        <form onSubmit={addTodo} className="input-group">
          <input
            type="text"
            placeholder="Add a new task..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
          />
          <button type="submit" className="add-btn">
            <span>+</span>
          </button>
        </form>

        <TodoList 
          todos={todos} 
          toggleComplete={toggleComplete} 
          deleteTodo={deleteTodo} 
        />

        <div className="stats">
          <span>{todos.filter(t => !t.completed).length} items left</span>
          <button className="clear-btn" onClick={() => setTodos(todos.filter(t => !t.completed))}>
            Clear Completed
          </button>
        </div>
      </div>
      
      <div className="background-shapes">
        <div className="shape shape-1"></div>
        <div className="shape shape-2"></div>
        <div className="shape shape-3"></div>
      </div>
    </div>
  )
}

export default App
