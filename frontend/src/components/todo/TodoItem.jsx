import { useState, useEffect } from 'react'

const TodoItem = ({ task, onToggle, onDelete, onEdit }) => {
  const [isEditing, setIsEditing] = useState(false)
  const [editValue, setEditValue] = useState(task.title)

  useEffect(() => {
    setEditValue(task.title)
  }, [task.title])

  const handleEdit = () => {
    if (isEditing) {
      if (editValue.trim() !== '' && editValue !== task.title) {
        onEdit(editValue)
      } else {
        setEditValue(task.title)
      }
    }
    setIsEditing(!isEditing)
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleEdit()
    } else if (e.key === 'Escape') {
      setEditValue(task.title)
      setIsEditing(false)
    }
  }

  return (
    <li className="todo-item">
      <div className="todo-item-content">
        <input 
          type="checkbox" 
          className="todo-checkbox" 
          checked={task.completed} 
          onChange={onToggle}
        />
        {isEditing ? (
          <input 
            type="text" 
            className="edit-input"
            value={editValue}
            onChange={(e) => setEditValue(e.target.value)}
            onKeyDown={handleKeyDown}
            autoFocus
          />
        ) : (
          <span className={`todo-text ${task.completed ? 'completed' : ''}`}>
            {task.title}
          </span>
        )}
      </div>
      <div className="todo-actions">
        <button 
          className="btn-action btn-edit" 
          onClick={handleEdit}
          title={isEditing ? 'Save' : 'Edit'}
        >
          {isEditing ? '💾' : '✏️'}
        </button>
        <button 
          className="btn-action btn-delete" 
          onClick={onDelete}
          title="Delete"
        >
          🗑️
        </button>
      </div>
    </li>
  )
}

export default TodoItem
