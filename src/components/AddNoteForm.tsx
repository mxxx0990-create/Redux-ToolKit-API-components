import React, { useState } from 'react';
// ТВОЯ ЗАДАЧА: импортировать useAppDispatch и экшен addNote

const AddNoteForm: React.FC = () => {
  // const dispatch = useAppDispatch();
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (title.trim() && content.trim()) {
      // ТВОЯ ЗАДАЧА: Задиспатчить addNote (передать title и content)
      // В Thunk ты должен будешь добавить likes: 0 по умолчанию
      
      setTitle('');
      setContent('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-[#1e293b] p-6 rounded-lg border border-slate-700 mb-8 shadow-lg">
      <h2 className="text-xl font-bold text-slate-100 mb-4">Создать заметку</h2>
      <input
        type="text"
        placeholder="Заголовок..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="w-full bg-[#0f172a] text-slate-200 border border-slate-600 rounded p-3 mb-4 focus:border-rose-500 outline-none"
      />
      <textarea
        placeholder="Текст заметки..."
        value={content}
        onChange={(e) => setContent(e.target.value)}
        className="w-full bg-[#0f172a] text-slate-200 border border-slate-600 rounded p-3 mb-4 focus:border-rose-500 outline-none resize-none h-24"
      />
      <button 
        type="submit"
        className="bg-rose-600 hover:bg-rose-700 text-white px-6 py-2 rounded font-medium transition-colors"
      >
        Добавить
      </button>
    </form>
  );
};

export default AddNoteForm;