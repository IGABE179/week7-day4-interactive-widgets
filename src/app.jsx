import { useState } from "react"
import CounterWidget from "./components/counterWidget.jsx"
import EventDemo from "./components/eventDemo.jsx"
import ProfileForm from "./components/profileForm.jsx"
import TaskBoard from "./components/taskBoard.jsx"
import TaskSummary from "./components/taskSummary.jsx"
import ToggleWidget from "./components/toggleWidget.jsx"

export default function App() {
  // Lifted state: TaskBoard and TaskSummary both need the tasks, so App owns them
  const [tasks, setTasks] = useState([{ id: "1", title: "Revise JSX", done: false }])

  function addTask(title) {
    const task = { id: crypto.randomUUID(), title, done: false } // id created before the updater
    setTasks((prev) => [...prev, task])
  }

  function toggleTask(id) {
    setTasks((prev) => prev.map((task) => (task.id === id ? { ...task, done: !task.done } : task)))
  }

  function removeTask(id) {
    setTasks((prev) => prev.filter((task) => task.id !== id))
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <main className="mx-auto max-w-4xl space-y-5 p-6">
        <header>
          <h1 className="text-3xl font-bold text-slate-900">Interactive Widgets</h1>
          <p className="text-slate-600">Events and useState in practice.</p>
        </header>
        <EventDemo />
        <div className="grid gap-4 md:grid-cols-2">
          <CounterWidget />
          <ToggleWidget />
          <ProfileForm />
          <TaskSummary tasks={tasks} />
        </div>
        <TaskBoard tasks={tasks} onAdd={addTask} onToggle={toggleTask} onRemove={removeTask} />
      </main>
    </div>
  )
}