import React, { useState } from 'react';
import { Note, NoteCategory } from '../types';

interface NoteItemProps {
  note: Note;
  onUpdate: (id: string, updates: Partial<Note>) => void;
  onDelete: (id: string) => void;
}

const categoryColors: Record<NoteCategory, string> = {
    work: 'bg-blue-200 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
    personal: 'bg-green-200 text-green-800 dark:bg-green-900 dark:text-green-200',
    ideas: 'bg-yellow-200 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
    reminders: 'bg-purple-200 text-purple-800 dark:bg-purple-900 dark:text-purple-200',
    tools: 'bg-gray-200 text-gray-800 dark:bg-gray-600 dark:text-gray-200',
    links: 'bg-pink-200 text-pink-800 dark:bg-pink-900 dark:text-pink-200',
    credentials: 'bg-red-200 text-red-800 dark:bg-red-900 dark:text-red-200',
};

const NoteItem: React.FC<NoteItemProps> = ({ note, onUpdate, onDelete }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(note.title);
  const [editContent, setEditContent] = useState(note.content);

  const handleUpdate = () => {
    if (editTitle.trim() || editContent.trim()) {
      // Fix: Removed `updatedAt` from the call to `onUpdate`.
      // The parent `updateNote` function in App.tsx already handles setting the timestamp.
      // This also resolves the type error where a string (`new Date().toISOString()`) was passed for a number (`note.updatedAt`).
      onUpdate(note.id, { title: editTitle, content: editContent });
      setIsEditing(false);
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-4 flex flex-col justify-between transition-all duration-300 hover:shadow-lg">
      {isEditing ? (
        <div className="flex flex-col gap-2">
          <input
            type="text"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            className="text-lg font-bold bg-transparent border-b-2 border-indigo-500 focus:outline-none w-full"
            placeholder="Title"
            autoFocus
          />
          <textarea
            value={editContent}
            onChange={(e) => setEditContent(e.target.value)}
            className="mt-2 text-gray-700 dark:text-gray-300 bg-transparent border-b-2 border-indigo-500 focus:outline-none w-full h-24"
            placeholder="Content"
          />
          <div className="flex justify-end gap-2 mt-2">
            <button onClick={handleUpdate} className="px-3 py-1 text-sm bg-green-500 text-white rounded hover:bg-green-600">Save</button>
            <button onClick={() => setIsEditing(false)} className="px-3 py-1 text-sm bg-gray-300 dark:bg-gray-600 rounded hover:bg-gray-400">Cancel</button>
          </div>
        </div>
      ) : (
        <div>
          <div className="flex justify-between items-start">
            <h3 className="text-lg font-bold text-gray-800 dark:text-gray-100 mb-2">{note.title}</h3>
            <span className={`text-xs font-semibold px-2 py-1 rounded-full ${categoryColors[note.category]}`}>{note.category}</span>
          </div>
          <p className="text-gray-700 dark:text-gray-300 break-words whitespace-pre-wrap">{note.content}</p>
        </div>
      )}
      
      {!isEditing && (
        <div className="flex items-center justify-between mt-4 text-xs text-gray-500 dark:text-gray-400">
          <span>Updated: {new Date(note.updatedAt).toLocaleDateString()}</span>
          <div className="flex gap-2">
            <button onClick={() => setIsEditing(true)} className="p-1 hover:text-blue-500">✏️</button>
            <button onClick={() => onDelete(note.id)} className="p-1 hover:text-red-500">🗑️</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default NoteItem;