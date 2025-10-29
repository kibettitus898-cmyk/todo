import React from 'react';
import { NoteCategory } from '../types';

interface NoteCategoryFilterProps {
  categories: NoteCategory[];
  activeCategory: string;
  setActiveCategory: (category: string) => void;
}

const NoteCategoryFilter: React.FC<NoteCategoryFilterProps> = ({ categories, activeCategory, setActiveCategory }) => {
  const allCategories = ['all', ...categories];

  return (
    <div className="flex flex-wrap justify-center items-center gap-2 p-1 rounded-lg w-full sm:w-auto">
      {allCategories.map((category) => (
        <button
          key={category}
          onClick={() => setActiveCategory(category)}
          className={`px-4 py-2 text-sm font-semibold rounded-md transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-opacity-50 flex-grow sm:flex-grow-0 ${
            activeCategory === category
              ? 'bg-indigo-600 text-white shadow'
              : 'bg-transparent text-gray-600 hover:bg-slate-200 dark:text-gray-300 dark:hover:bg-gray-600'
          }`}
          aria-pressed={activeCategory === category}
        >
          {category.charAt(0).toUpperCase() + category.slice(1)}
        </button>
      ))}
    </div>
  );
};

export default NoteCategoryFilter;
