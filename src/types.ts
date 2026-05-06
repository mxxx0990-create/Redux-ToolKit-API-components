// types.ts
export interface Note {
  id: string;
  title: string;
  content: string;
  likes: number;
}

export interface NoteState {
  items: Note[];
  status: 'idle' | 'loading' | 'success' | 'error';
}