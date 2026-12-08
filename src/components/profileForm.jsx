import { useState } from "react"

export default function ProfileForm() {
  // One object holds every field
  const [form, setForm] = useState({ name: "", track: "Frontend", available: false })
  const [message, setMessage] = useState("")
  const [isError, setIsError] = useState(false)

  // One handler for all fields: the input's name matches the object key
  function handleChange(e) {
    const { name, type, value, checked } = e.target
    setForm((prev) => ({ ...prev, [name]: type === "checkbox" ? checked : value }))
  }

  function handleSubmit(e) {
    e.preventDefault() // stop the page from reloading
    if (!form.name.trim()) {
      setIsError(true)
      setMessage("Please enter your name.")
      return
    }
    setIsError(false)
    setMessage(`Saved ${form.name.trim()} (${form.track}, ${form.available ? "available" : "not available"}).`)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <h2 className="font-bold">C · Profile form</h2>
      <label className="block text-sm font-medium">
        Full name
        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          className="mt-1 w-full rounded-lg border border-slate-300 p-2"
        />
      </label>
      <label className="block text-sm font-medium">
        Track
        <select
          name="track"
          value={form.track}
          onChange={handleChange}
          className="mt-1 w-full rounded-lg border border-slate-300 p-2"
        >
          <option value="Frontend">Frontend</option>
          <option value="Backend">Backend</option>
          <option value="Mobile">Mobile</option>
        </select>
      </label>
      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" name="available" checked={form.available} onChange={handleChange} />
        Available for projects
      </label>
      <button type="submit" className="rounded-lg bg-indigo-600 px-4 py-2 text-white">
        Save profile
      </button>
      {message && (
        <p role="status" className={isError ? "text-sm text-red-600" : "text-sm text-green-700"}>
          {message}
        </p>
      )}
    </form>
  )
}