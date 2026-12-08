import { useState } from "react"

export default function ToggleWidget() {
  const [visible, setVisible] = useState(true)

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <h2 className="font-bold">C · Visibility toggle</h2>
      <button
        type="button"
        onClick={() => setVisible((v) => !v)}
        aria-expanded={visible}
        className="mt-3 rounded-lg bg-indigo-600 px-3 py-2 text-white"
      >
        {visible ? "Hide message" : "Show message"}
      </button>
      {visible && <p className="mt-3 rounded-lg bg-indigo-50 p-3 text-indigo-800">Welcome to React state!</p>}
    </section>
  )
}