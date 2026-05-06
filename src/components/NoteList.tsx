import React, { useEffect } from 'react';
import NoteItem from './NoteItem';
// ТВОЯ ЗАДАЧА: импортировать useAppSelector, useAppDispatch, fetchNotes

const NoteList: React.FC = () => {
  // const dispatch = useAppDispatch();
  
  // ТВОЯ ЗАДАЧА: Достать items и status из стейта
  // const notes = ...
  // const status = ...
  
  // ВРЕМЕННАЯ ЗАГЛУШКА (удали, когда подключишь Redux)
  const notes: any[] = []; 
  const status = 'idle';

  // ТВОЯ ЗАДАЧА: Написать useEffect, который делает dispatch(fetchNotes()) при монтировании

  if (status === 'loading') {
    return <div className="text-center text-rose-500 font-bold mt-10 animate-pulse">Загрузка данных с сервера...</div>;
  }

  if (status === 'error') {
    return <div className="text-center text-red-500 mt-10">Ошибка загрузки! Проверь json-server.</div>;
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {notes.map((note) => (
        <NoteItem key={note.id} note={note} />
      ))}
      {notes.length === 0 && status === 'success' && (
        <div className="col-span-2 text-center text-slate-500">Заметок пока нет.</div>
      )}
    </div>
  );
};

export default NoteList;