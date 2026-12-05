// Görev ekleme formu (Ekle işlemi)
import { useState } from 'react';

function TodoForm({ onAdd }) {
  const [text, setText] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault(); // Sayfanın yenilenmesini engelle
    if (!text.trim()) return; // Boş görev eklenmesin
    onAdd(text);
    setText('');
  };

  return (
    <form onSubmit={handleSubmit} className="d-flex gap-2 mb-4">
      <input
        type="text"
        className="form-control"
        placeholder="Yeni görev yaz..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button type="submit" className="btn btn-primary px-4">
        Ekle
      </button>
    </form>
  );
}

export default TodoForm;