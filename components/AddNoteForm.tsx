import React, { useState } from 'react';
import { NoteCategory } from '../types';

interface AddNoteFormProps {
  addNote: (note: { title: string; content: string; category: NoteCategory }) => void;
}

const noteCategories: NoteCategory[] = ['work', 'personal', 'ideas', 'reminders', 'tools', 'links', 'credentials'];

const AddNoteForm: React.FC<AddNoteFormProps> = ({ addNote }) => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState<NoteCategory>('personal');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (title.trim() || content.trim()) {
      addNote({ title: title.trim(), content: content.trim(), category });
      setTitle('');
      setContent('');
      setCategory('personal');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4 p-4 bg-slate-100 dark:bg-gray-700/50 rounded-lg">
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="✨ Note Title"
        className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 transition duration-200 bg-white dark:bg-gray-700"
      />
      <textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="Type your thoughts here..."
        rows={4}
        className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 transition duration-200 bg-white dark:bg-gray-700"
      />
      <div className="flex flex-col sm:flex-row items-center gap-4">
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value as NoteCategory)}
          className="w-full sm:w-1/2 p-3 border border-gray-300 dark:border-gray-600 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 transition duration-200 bg-white dark:bg-gray-700"
        >
          {noteCategories.map(cat => (
            <option key={cat} value={cat}>{cat.charAt(0).toUpperCase() + cat.slice(1)}</option>
          ))}
        </select>
        <button type="submit" className="w-full sm:w-1/2 px-6 py-3 bg-indigo-600 text-white font-semibold rounded-lg shadow-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-opacity-75 transition duration-200">
          Add Note
        </button>
      </div>
    </form>
  );
};

export default AddNoteForm;