import React, { useMemo } from 'react';
import { Note } from '../types';
import NoteItem from './NoteItem';

export type NoteSortOption = 'newest' | 'oldest' | 'title-asc' | 'title-desc';

interface NoteListProps {
  notes: Note[];
  onUpdate: (id: string, updates: Partial<Note>) => void;
  onDelete: (id: string) => void;
  sortOption: NoteSortOption;
  categoryFilter: string;
}

const NoteList: React.FC<NoteListProps> = ({ notes, onUpdate, onDelete, sortOption, categoryFilter }) => {
    const filteredAndSortedNotes = useMemo(() => {
        let filtered = notes.filter(note => 
            categoryFilter === 'all' || note.category === categoryFilter
        );

        return filtered.sort((a, b) => {
            switch (sortOption) {
                case 'newest':
                    return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
                case 'oldest':
                    return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
                case 'title-asc':
                    return a.title.localeCompare(b.title);
                case 'title-desc':
                    return b.title.localeCompare(a.title);
                default:
                    return 0;
            }
        });
    }, [notes, sortOption, categoryFilter]);

    if (filteredAndSortedNotes.length === 0) {
        return <p className="text-center text-gray-500 dark:text-gray-400 mt-8">No notes found. Create one to get started! 📓</p>
    }

    return (
        <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
            {filteredAndSortedNotes.map(note => (
                <NoteItem key={note.id} note={note} onUpdate={onUpdate} onDelete={onDelete} />
            ))}
        </div>
    );
};

export default NoteList;
