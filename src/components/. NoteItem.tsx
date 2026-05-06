import React from 'react';
import { type Note } from '../types';
// ТВОЯ ЗАДАЧА: импортировать useAppDispatch, deleteNote, likeNote

interface NoteItemProps {
  note: Note;
}

const NoteItem: React.FC<NoteItemProps> = ({ note }) => {
  // const dispatch = useAppDispatch();

  return (
    <div className="bg-[#1e293b] border border-slate-700 p-5 rounded-lg shadow flex flex-col justify-between">
      <div>
        <h3 className="text-lg font-bold text-slate-100 mb-2">{note.title}</h3>
        <p className="text-slate-400 text-sm mb-4">{note.content}</p>
      </div>
      
      <div className="flex justify-between items-center pt-4 border-t border-slate-700/50">
        <button 
          // ТВОЯ ЗАДАЧА: Задиспатчить likeNote (PATCH запрос, увеличиваем likes на +1)
          // Подсказка: передай { id: note.id, likes: note.likes + 1 }
          className="text-rose-500 hover:text-rose-400 font-medium flex items-center gap-1"
        >
          ❤️ {note.likes}
        </button>
        
        <button 
          // ТВОЯ ЗАДАЧА: Задиспатчить deleteNote (передать note.id)
          className="text-slate-500 hover:text-slate-300 text-sm transition-colors"
        >
          Удалить
        </button>
      </div>
    </div>
  );
};

export default NoteItem;