import React from 'react';
import AddNoteForm from './components/AddNoteForm';
import NoteList from './components/NoteList';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#0f172a] p-8 font-sans">
      <div className="max-w-4xl mx-auto">
        
        <header className="mb-10 text-center">
          <h1 className="text-4xl font-extrabold text-slate-100 tracking-tight">
            Tech<span className="text-rose-600">Notes</span>
          </h1>
          <p className="text-slate-400 mt-2">Менеджер знаний разработчика</p>
        </header>

        <AddNoteForm />
        <NoteList />

      </div>
    </div>
  );
};

export default App;