import { useState } from 'react'

const TodoInput = ({ onAdd }) => {
  const [value, setValue] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!value.trim()) return
    onAdd(value)
    setValue('')
  }

  return (
    <form className="todo-input-group" onSubmit={handleSubmit}>
      <input 
        type="text" 
        className="todo-input" 
        placeholder="Add a new task..." 
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />
      <button type="submit" className="btn-add">Add</button>
    </form>
  )
}

export default TodoInput
