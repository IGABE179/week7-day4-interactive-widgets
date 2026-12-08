import { useState } from "react"

// Part A: why a let variable cannot update the screen, and onClick={fn} vs onClick={fn()}
export default function EventDemo() {
  let clicks = 0 // recreated on every render, and changing it does not re-render
  const [stateClicks, setStateClicks] = useState(0)

  function handleLetClick() {
    // Deliberately wrong for the lesson: the screen will not change.
    // eslint-disable-next-line react/immutability
    clicks = clicks + 1
    console.log("let clicks is now", clicks, "but the screen still shows 0")
  }

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <h2 className="font-bold">A · Events and state</h2>
      <div className="mt-3 flex flex-wrap gap-2">
        <button type="button" onClick={handleLetClick} className="rounded-lg border border-slate-300 px-3 py-2">
          let variable: {clicks}
        </button>
        <button
          type="button"
          onClick={() => setStateClicks((c) => c + 1)}
          className="rounded-lg bg-indigo-600 px-3 py-2 text-white"
        >
          useState: {stateClicks}
        </button>
      </div>
      <p className="mt-3 text-sm text-slate-600">
        <code>onClick={"{handleLetClick}"}</code> passes the function so React calls it on click.{" "}
        <code>onClick={"{handleLetClick()}"}</code> would call it immediately while rendering.
      </p>
    </section>
  )
}