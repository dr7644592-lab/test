import { useState } from "react";

interface Task { id: number; text: string; done: boolean; }

const initialTasks: Task[] = [
  { id: 1, text: "Прочитать книгу", done: false },
  { id: 2, text: "Написать отзыв", done: true },
];

export function TaskStateDemo() {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);

  const addTask = () => {
    const newTask: Task = { id: Date.now(), text: "Новая задача", done: false };
    setTasks((prev) => [...prev, newTask]);
  };
  const toggleTask = (id: number) => {
    setTasks((prev) => prev.map(t => t.id === id ? { ...t, done: !t.done } : t));
  };
  const deleteTask = (id: number) => {
    setTasks((prev) => prev.filter(t => t.id !== id));
  };

  return (
    <div style={{ border: "1px solid #ccc", padding: 16, marginTop: 20, background: "white" }}>
      <h3>Демо задач</h3>
      <button onClick={addTask}>Добавить</button>
      <ul>
        {tasks.map((task) => (
          <li key={task.id} style={{ margin: "8px 0" }}>
            <span style={{ textDecoration: task.done ? "line-through" : "none", marginRight: 8 }}>{task.text}</span>
            <button onClick={() => toggleTask(task.id)}>Переключить</button>
            <button onClick={() => deleteTask(task.id)} style={{ marginLeft: 8 }}>Удалить</button>
          </li>
        ))}
      </ul>
      {tasks.length === 0 && <p>Список пуст</p>}
    </div>
  );
}