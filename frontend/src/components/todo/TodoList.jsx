import TodoItem from './TodoItem'

const TodoList = ({ tasks, onToggle, onDelete, onEdit }) => {
  if (tasks.length === 0) {
    return (
      <div className="empty-state" style={{ 
        textAlign: 'center', 
        padding: '2rem', 
        color: 'var(--text-muted)',
        display: 'flex',
        flexDirection: 'column',
        gap: '1rem',
        alignItems: 'center'
      }}>
        <span style={{ fontSize: '3rem' }}>📝</span>
        <p>No tasks yet. Add one to get started!</p>
      </div>
    )
  }

  return (
    <ul className="todo-list">
      {tasks.map(task => (
        <TodoItem 
          key={task.id} 
          task={task} 
          onToggle={() => onToggle(task.id)} 
          onDelete={() => onDelete(task.id)}
          onEdit={(newTitle) => onEdit(task.id, newTitle)}
        />
      ))}
    </ul>
  )
}

export default TodoList
