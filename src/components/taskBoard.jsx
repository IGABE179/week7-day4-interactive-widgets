import { useState } from "react"

const FILTERS = ["All", "Active", "Completed"]

// The tasks live in App (lifted state). TaskBoard only owns the text being typed and the filter.
export default function TaskBoard({ tasks, onAdd, onToggle, onRemove }) {
  const [title, setTitle] = useState("")
  const [filter, setFilter] = useState("All")

  function handleSubmit(e) {
    e.preventDefault()
    const cleanTitle = title.trim()
    if (!cleanTitle) return
    onAdd(cleanTitle) // ask the parent to change the data
    setTitle("")
  }

  // Optional challenge: derived from tasks, not stored as a second copy in state
  const visibleTasks = tasks.filter((task) =>
    filter === "Active" ? !task.done : filter === "Completed" ? task.done : true,
  )

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <h2 className="font-bold">D · Study tasks</h2>
      <form onSubmit={handleSubmit} className="mt-3 flex gap-2">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="New task"
          aria-label="New task"
          className="flex-1 rounded-lg border border-slate-300 p-2"
        />
        <button type="submit" className="rounded-lg bg-indigo-600 px-4 py-2 text-white">
          Add
        </button>
      </form>

      <div className="mt-3 flex gap-2">
        {FILTERS.map((name) => (
          <button
            key={name}
            type="button"
            onClick={() => setFilter(name)}
            aria-pressed={filter === name}
            className={`rounded-full px-3 py-1 text-sm ${
              filter === name ? "bg-indigo-600 text-white" : "border border-slate-300"
            }`}
          >
            {name}
          </button>
        ))}
      </div>

      {tasks.length === 0 ? (
        <p className="mt-4 text-slate-500">No tasks yet.</p>
      ) : visibleTasks.length === 0 ? (
        <p className="mt-4 text-slate-500">No {filter.toLowerCase()} tasks.</p>
      ) : (
        <ul className="mt-4 space-y-2">
          {visibleTasks.map((task) => (
            <li key={task.id} className="flex items-center gap-3 rounded-lg bg-slate-50 p-2">
              <input
                type="checkbox"
                checked={task.done}
                onChange={() => onToggle(task.id)}
                aria-label={`Mark ${task.title} as done`}
              />
              <span className={`flex-1 ${task.done ? "text-slate-400 line-through" : ""}`}>{task.title}</span>
              <button type="button" onClick={() => onRemove(task.id)} className="text-sm text-red-600 hover:underline">
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}