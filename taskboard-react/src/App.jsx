import { useEffect, useState } from "react";

const API = "https://taskboard-df767.containers.snapdeploy.app";

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [filter, setFilter] = useState("all");

  const load = async () => {
    const res = await fetch(`${API}/tasks`);
    setTasks(await res.json());
  };

  useEffect(() => {
    load();
  }, []);

  const addTask = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    await fetch(`${API}/tasks`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, done: false, description }),
    });
    setTitle("");
    setDescription("")
    load();
  };

  const toggle = async (task) => {
    await fetch(`${API}/tasks/${task.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: task.title, done: !task.done }),
    });
    load();
  };

  const remove = async (id) => {
    await fetch(`${API}/tasks/${id}`, { method: "DELETE" });
    load();
  };
const shown = tasks.filter(t => filter === "all" ? true : filter === "done" ? t.done : !t.done);
const doneCount = tasks.filter(t => t.done).length
const todoCount = tasks.length - doneCount
  return (
    <div style={{ maxWidth: 480, margin: "40px auto", fontFamily: "sans-serif" }}>
      <h1>TaskBoard</h1>
      <form onSubmit={addTask}>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="New task"
        />
        <input value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Description" />
        <button type="submit">Add</button>
      </form>
      <div style={{ margin: "12px 0", display: "flex", gap: 8, justifyContent: "center" }}>
  <button style={{ background: "#2563eb", color: "white", border: "none", padding: "6px 12px", borderRadius: 6 }} onClick={() => setFilter("all")}>All</button>
  <button style={{ background: "#2454eb", color: "white", border: "none", padding: "6px 12px", borderRadius: 6 }}onClick={() => setFilter("done")}>Done</button>
  <button style={{ background: "#2563eb", color: "white", border: "none", padding: "6px 12px", borderRadius: 6 }}onClick={() => setFilter("todo")}>To do</button>
</div>
<p>Done: {doneCount} / To do: {todoCount}</p>
<div style={{ background: "#ddd", borderRadius: 6, height: 12 }}>
  <div style={{ width: `${tasks.length ? (doneCount / tasks.length) * 100 : 0}%`, background: "#16a34a", height: 12, borderRadius: 6 }} />
</div>
      <ul>
        {shown.map((t) => (
          <li key={t.id} style={{ border: "1px solid #ccc", borderRadius: 8, padding: 8, marginBottom: 8, listStyle: "none" }}>
            <input type="checkbox" checked={t.done} onChange={() => toggle(t)} />
            <span style={{ textDecoration: t.done ? "line-through" : "none" }}>
              {t.title}
            </span>
            <small style={{ margin: "0 16px", color: "gray" }}>{t.description}</small>
            <button onClick={() => remove(t.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}