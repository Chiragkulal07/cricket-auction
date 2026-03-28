import { useState, useEffect } from 'react'
import TodoInput from './TodoInput'
import TodoList from './TodoList'
import './todo.css'

const TodoApp = () => {
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const API_URL = `${import.meta.env.VITE_API_URL || 'http://localhost:3000'}/task`

  const fetchTasks = async () => {
    try {
      setLoading(true)
      const response = await fetch(`${API_URL}/gettask`)
      if (!response.ok) throw new Error('Failed to fetch tasks')
      const data = await response.json()
      setTasks(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchTasks()
  }, [])

  const addTask = async (title) => {
    try {
      const response = await fetch(`${API_URL}/addtask`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ title }),
      })
      if (!response.ok) throw new Error('Failed to add task')
      const newTask = await response.json()
      setTasks([...tasks, newTask])
    } catch (err) {
      alert(err.message)
    }
  }

  const toggleTask = async (id) => {
    const taskToToggle = tasks.find(t => t.id === id)
    try {
      const response = await fetch(`${API_URL}/updatetask/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ completed: !taskToToggle.completed }),
      })
      if (!response.ok) throw new Error('Failed to toggle task')
      const updatedTask = await response.json()
      setTasks(tasks.map(task => 
        task.id === id ? updatedTask : task
      ))
    } catch (err) {
      alert(err.message)
    }
  }

  const deleteTask = async (id) => {
    try {
      const response = await fetch(`${API_URL}/deletetask/${id}`, {
        method: 'DELETE',
      })
      if (!response.ok) throw new Error('Failed to delete task')
      setTasks(tasks.filter(task => task.id !== id))
    } catch (err) {
      alert(err.message)
    }
  }

  const editTask = async (id, newTitle) => {
    try {
      const response = await fetch(`${API_URL}/updatetask/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ title: newTitle }),
      })
      if (!response.ok) throw new Error('Failed to edit task')
      const updatedTask = await response.json()
      setTasks(tasks.map(task =>
        task.id === id ? updatedTask : task
      ))
    } catch (err) {
      alert(err.message)
    }
  }

  const completedCount = tasks.filter(t => t.completed).length
  const totalCount = tasks.length
  const progress = totalCount > 0 ? (completedCount / totalCount) * 100 : 0

  if (loading) return <div className="todo-container"><p style={{ textAlign: 'center' }}>Loading your tasks...</p></div>
  if (error) return <div className="todo-container"><p style={{ textAlign: 'center', color: 'var(--danger)' }}>Error: {error}</p></div>

  return (
    <div className="todo-container">
      <div>
        <h1 className="todo-title">Task Master</h1>
        <p style={{ textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1rem' }}>
          {completedCount} of {totalCount} tasks completed
        </p>
        <div className="progress-container">
          <div className="progress-bar" style={{ width: `${progress}%` }}></div>
        </div>
      </div>

      <TodoInput onAdd={addTask} />
      
      <TodoList 
        tasks={tasks} 
        onToggle={toggleTask} 
        onDelete={deleteTask}
        onEdit={editTask}
      />
    </div>
  )
}

export default TodoApp
