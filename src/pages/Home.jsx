// Ana sayfa: Görev durumu, CRUD işlemleri ve LocalStorage
import { useState, useEffect } from 'react';
import TodoForm from '../components/TodoForm';
import TodoList from '../components/TodoList';
import { createTodo } from '../interfaces/Todo';

const STORAGE_KEY = 'todo-app-items';

function Home() {
  // Sayfa açılırken görevleri LocalStorage'dan oku
  const [todos, setTodos] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Görevler her değiştiğinde LocalStorage'a kaydet
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
    } catch {
      // LocalStorage kullanılamıyorsa sessizce devam et
    }
  }, [todos]);

  // EKLE
  const addTodo = (title) => {
    setTodos([createTodo(title), ...todos]);
  };

  // GÜNCELLE - tamamlandı durumunu değiştir
  const toggleTodo = (id) => {
    setTodos(todos.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)));
  };

  // GÜNCELLE - görev metnini değiştir
  const updateTodo = (id, newTitle) => {
    setTodos(todos.map((t) => (t.id === id ? { ...t, title: newTitle.trim() } : t)));
  };

  // SİL
  const deleteTodo = (id) => {
    setTodos(todos.filter((t) => t.id !== id));
  };

  const completedCount = todos.filter((t) => t.completed).length;

  return (
    <div className="container py-5" style={{ maxWidth: '640px' }}>
      <div className="card shadow-sm">
        <div className="card-body p-4">
          <h1 className="h3 text-center mb-1">📝 Görev Listem</h1>
          <p className="text-center text-muted mb-4">
            {todos.length} görev · {completedCount} tamamlandı
          </p>

          <TodoForm onAdd={addTodo} />

          {/* LİSTELE */}
          <TodoList
            todos={todos}
            onToggle={toggleTodo}
            onUpdate={updateTodo}
            onDelete={deleteTodo}
          />
        </div>
      </div>
    </div>
  );
}

export default Home;