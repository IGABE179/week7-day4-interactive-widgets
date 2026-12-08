// Reads the same tasks array as TaskBoard, so both always agree
export default function TaskSummary({ tasks }) {
  const completed = tasks.filter((task) => task.done).length // derived, not stored

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <h2 className="font-bold">E · Task summary</h2>
      <dl className="mt-3 grid grid-cols-3 gap-2 text-center">
        <div className="rounded-lg bg-slate-50 p-3">
          <dt className="text-xs text-slate-500">Total</dt>
          <dd className="text-2xl font-bold">{tasks.length}</dd>
        </div>
        <div className="rounded-lg bg-green-50 p-3">
          <dt className="text-xs text-slate-500">Completed</dt>
          <dd className="text-2xl font-bold text-green-700">{completed}</dd>
        </div>
        <div className="rounded-lg bg-amber-50 p-3">
          <dt className="text-xs text-slate-500">Remaining</dt>
          <dd className="text-2xl font-bold text-amber-700">{tasks.length - completed}</dd>
        </div>
      </dl>
    </section>
  )
}