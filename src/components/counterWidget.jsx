import { useState } from "react"

const buttonClass = "rounded-lg border border-slate-300 px-3 py-2 hover:bg-slate-50"

export default function CounterWidget() {
  const [count, setCount] = useState(0)

  function addThree() {
    // Updater functions are queued in order: 0 -> 1 -> 2 -> 3
    setCount((c) => c + 1)
    setCount((c) => c + 1)
    setCount((c) => c + 1)
  }

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <h2 className="font-bold">B · Counter</h2>
      <p className="my-2 text-4xl font-bold tabular-nums">{count}</p>
      <div className="flex flex-wrap gap-2">
        <button type="button" className={buttonClass} onClick={() => setCount((c) => c + 1)}>
          +1
        </button>
        <button type="button" className={buttonClass} onClick={addThree}>
          +3
        </button>
        <button type="button" className={buttonClass} onClick={() => setCount((c) => Math.max(0, c - 1))}>
          -1
        </button>
        <button type="button" className={buttonClass} onClick={() => setCount(0)}>
          Reset
        </button>
      </div>
      <p className="mt-3 text-sm text-slate-500">Never goes below 0.</p>
    </section>
  )
}