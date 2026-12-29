import { useEffect, useState } from 'react';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export default function App() {
  const [health, setHealth] = useState(null);
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState('');
  const [error, setError] = useState('');

  const loadData = async () => {
    try {
      const [hRes, tRes] = await Promise.all([
        fetch(`${API}/api/health`),
        fetch(`${API}/api/todos`),
      ]);
      if (hRes.ok) setHealth(await hRes.json());
      if (tRes.ok) setTodos(await tRes.json());
    } catch {
      setError('Backend unreachable');
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const addTodo = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    setError('');
    const res = await fetch(`${API}/api/todos`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title }),
    });
    if (res.ok) {
      setTitle('');
      loadData();
    } else {
      const data = await res.json();
      setError(data.error || 'Failed to add task');
    }
  };

  const toggleTodo = async (id) => {
    await fetch(`${API}/api/todos/${id}`, { method: 'PATCH' });
    loadData();
  };

  const deleteTodo = async (id) => {
    await fetch(`${API}/api/todos/${id}`, { method: 'DELETE' });
    loadData();
  };

  return (
    <div style={{ maxWidth: 560, margin: '40px auto', fontFamily: 'system-ui, sans-serif', padding: '0 16px' }}>
      <h1>CSE343 Lab 10 — Task Manager</h1>
      <p style={{ color: '#555' }}>
        API Status:{' '}
        <strong style={{ color: health?.status === 'ok' ? 'green' : 'crimson' }}>
          {health ? `${health.status} (DB: ${health.db})` : 'checking...'}
        </strong>
      </p>

      <form onSubmit={addTodo} style={{ display: 'flex', gap: 8, marginBottom: 20 }}>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Add a new task..."
          style={{ flex: 1, padding: '8px 12px', fontSize: 16 }}
        />
        <button type="submit" style={{ padding: '8px 16px', fontSize: 16, cursor: 'pointer' }}>
          Add
        </button>
      </form>

      {error && <p style={{ color: 'crimson' }}>{error}</p>}

      <ul style={{ listStyle: 'none', padding: 0 }}>
        {todos.map((t) => (
          <li
            key={t._id}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '10px 12px',
              borderBottom: '1px solid #eee',
            }}
          >
            <span
              onClick={() => toggleTodo(t._id)}
              style={{
                cursor: 'pointer',
                textDecoration: t.completed ? 'line-through' : 'none',
                color: t.completed ? '#888' : '#111',
              }}
            >
              {t.title}
            </span>
            <button onClick={() => deleteTodo(t._id)} style={{ cursor: 'pointer' }}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
