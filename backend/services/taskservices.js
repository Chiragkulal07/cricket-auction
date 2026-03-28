
let tasks = [
  { id: 1, title: 'Learn React', completed: false },
  { id: 2, title: 'Build a To-Do App', completed: true },
  { id: 3, title: 'Master Vite', completed: false }
]
let nextId = 4

const addtask = (title) => {
  const newTask = {
    id: nextId++,
    title: title,
    completed: false
  }
  tasks.push(newTask)
  return newTask
}

const upadatetask = (id, updates) => {
  const numericId = Number(id)
  let updatedTask = null
  tasks = tasks.map((t) => {
    if (t.id === numericId) {
      updatedTask = { ...t, ...updates }
      return updatedTask
    }
    return t
  })
  return updatedTask
}

const deletetask = (id) => {
  const numericId = Number(id)
  const initialLength = tasks.length
  tasks = tasks.filter((t) => t.id !== numericId)
  return tasks.length < initialLength
}

const gettask = () => {
  return tasks
}

export default {
  addtask,
  upadatetask,
  deletetask,
  gettask
}