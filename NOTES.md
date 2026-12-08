# NOTES: Interactive Widgets

Week 7 · Day 4 classwork: events and `useState`.

## Part A. Events and state

**Why `let count` cannot update the screen:** changing a normal variable does not tell React to render again, and on the next render the function runs from the start, so `let count = 0` is created again.

**`onClick={handler}` vs `onClick={handler()}`:** the first passes the function, and React calls it on click. The second calls it immediately while rendering and passes its return value. Widget A shows a `let` button that stays at 0 (the Console shows the variable changing) next to a `useState` button that updates.

## Part B. Counter

- `+1`, `-1` and `+3` use updater functions: `setCount((c) => c + 1)`.
- `-1` uses `Math.max(0, c - 1)`, so it never goes below 0.
- **Three `setCount(count + 1)` vs three updaters:** `count` is a snapshot. If it is 0, all three calls ask for `0 + 1`, so the result is 1. Updaters are queued and each one receives the result of the previous one: 0 → 1 → 2 → 3.

## Part C. Toggle and form

- **Toggle:** boolean state, `setVisible((v) => !v)`, and `{visible && <p>…</p>}`.
- **Controlled form:** one `form` object `{ name, track, available }`. Every field has `value` (or `checked` for the checkbox) from state and the same `onChange={handleChange}`. The input `name` matches the object key, so `[name]: value` updates the right field with a copy: `{ ...prev, [name]: … }`.
- `handleSubmit` calls `e.preventDefault()` so the page doesn't reload, and shows "Please enter your name." when the name is empty.

## Part D. Task array and immutability

| Action | Code |
| --- | --- |
| Add | `setTasks((prev) => [...prev, task])` |
| Complete | `setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)))` |
| Remove | `setTasks((prev) => prev.filter((t) => t.id !== id))` |

No `push`, `splice` or `sort` on the state array. Each task gets a stable id from `crypto.randomUUID()`, used as its `key`. "No tasks yet." appears when the list is empty.

## Part E. Lifted state

**Who owns the task data:** `App`, because both `TaskBoard` and `TaskSummary` need it. `App` passes `tasks` down to both, plus `onAdd`, `onToggle` and `onRemove` to `TaskBoard`. When a child calls a callback, `App` updates the state, both children re-render with the new array, and the summary updates immediately.

**Five interactions I tested:** +3 shows 3; -1 at 0 stays 0; an empty name shows the error; adding and checking a task changes the summary to Total 2 / Completed 1; the Completed filter hides active tasks, and Remove updates both components.

**Optional challenge:** the All/Active/Completed filter is derived with `tasks.filter(…)` during render. There is no second copy of the list in state.

## Self-check answers

1. **Props vs state:** props come from the parent and are read-only; state is the component's own memory. A child can't change props directly; it can only update its own state (or call a parent's callback).
2. **`onClick={handleClick}` vs `onClick={handleClick()}`:** the first passes the function for later; the second runs it during render.
3. **`event.preventDefault()`:** stops the browser's default form submit, which reloads the page.
4. **`let count = 0`:** changing it doesn't trigger a render, and it's reset to 0 every time the component runs.
5. **useState returns:** the current value and a setter function.
6. **State as a snapshot:** each render sees fixed state values; a setter changes the value for the next render, not the current one.
7. **Three `setCount(count + 1)` from 0:** the result is 1, because all three use the same snapshot value 0.
8. **Updater form:** `setCount((c) => c + 1)`.
9. **Change the city without mutating:** `setUser((prev) => ({ ...prev, city: "Huye" }))`.
10. **Remove and toggle in an array:** remove with `prev.filter((t) => t.id !== id)`; toggle with `prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t))`.
11. **checked instead of value:** checkboxes (and radio buttons).
12. **Why onChange:** a controlled input shows the state value; without `onChange` updating that state, typing can't change it.
13. **Lift state:** when siblings need the same data. Example: `TaskBoard` changes the tasks and `TaskSummary` shows counts, so `App` owns them.
14. **Where Hooks go:** at the top level of a component or custom Hook. Never inside `if`, loops, event handlers or after an early return.