import { useState } from 'react'
import './App.css'

function App() {
  const [tasks, setTasks] = useState([])
  const [inputValue, setInputValue] = useState('')

  const addTask = () => {
    const trimmed = inputValue.trim()
    if (trimmed === '') return
    setTasks([...tasks, { id: Date.now(), text: trimmed, completed: false }])
    setInputValue('')
  }

  return (
    <div className="app">
      <h1>Трекер завдань</h1>
      <div className="input-row">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && addTask()}
          placeholder="Введіть нове завдання..."
        />
        <button onClick={addTask}>Додати</button>
      </div>
      <ul className="task-list">
        {tasks.map((task) => (
          <li key={task.id}>{task.text}</li>
        ))}
      </ul>
    </div>
  )
}

export default App