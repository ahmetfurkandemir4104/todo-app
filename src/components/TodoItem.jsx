// Tek bir görev satırı (Güncelle ve Sil işlemleri)
import { useState } from 'react';

function TodoItem({ todo, onToggle, onUpdate, onDelete }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.title);

  const handleSave = () => {
    if (!editText.trim()) return;
    onUpdate(todo.id, editText);
    setIsEditing(false);
  };

  return (
    <li className="list-group-item d-flex align-items-center gap-2">
      {/* Tamamlandı işaretleme */}
      <input
        type="checkbox"
        className="form-check-input mt-0"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
      />

      {/* Düzenleme modu açıksa input, değilse görev metni */}
      {isEditing ? (
        <input
          type="text"
          className="form-control form-control-sm"
          value={editText}
          onChange={(e) => setEditText(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSave()}
          autoFocus
        />
      ) : (
        <span
          className={`flex-grow-1 ${todo.completed ? 'text-decoration-line-through text-muted' : ''}`}
        >
          {todo.title}
        </span>
      )}

      {/* Butonlar */}
      {isEditing ? (
        <button className="btn btn-success btn-sm" onClick={handleSave}>
          Kaydet
        </button>
      ) : (
        <button className="btn btn-outline-secondary btn-sm" onClick={() => setIsEditing(true)}>
          Düzenle
        </button>
      )}
      <button className="btn btn-outline-danger btn-sm" onClick={() => onDelete(todo.id)}>
        Sil
      </button>
    </li>
  );
}

export default TodoItem;