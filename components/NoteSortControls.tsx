import React from 'react';
import { NoteSortOption } from './NoteList';

interface NoteSortControlsProps {
    sortOption: NoteSortOption;
    setSortOption: (option: NoteSortOption) => void;
}

const sortOptions: { value: NoteSortOption, label: string }[] = [
    { value: 'newest', label: '⬇️ Sort by Newest' },
    { value: 'oldest', label: '⬆️ Sort by Oldest' },
    { value: 'title-asc', label: '🔡 Sort by Title (A-Z)' },
    { value: 'title-desc', label: '🔠 Sort by Title (Z-A)' },
];

const NoteSortControls: React.FC<NoteSortControlsProps> = ({ sortOption, setSortOption }) => {
    return (
        <div className="flex items-center gap-2">
            <label htmlFor="note-sort" className="sr-only">Sort notes by</label>
            <select
                id="note-sort"
                value={sortOption}
                onChange={(e) => setSortOption(e.target.value as NoteSortOption)}
                className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 transition duration-200 bg-white dark:bg-gray-700 dark:text-white"
            >
                {sortOptions.map(option => (
                    <option key={option.value} value={option.value}>
                        {option.label}
                    </option>
                ))}
            </select>
        </div>
    );
};

export default NoteSortControls;