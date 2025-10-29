import React from 'react';
import { Filter } from '../types';

interface FilterControlsProps {
  filter: Filter;
  setFilter: (filter: Filter) => void;
}

const filterOptions: { value: Filter; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'active', label: 'Active' },
  { value: 'completed', label: 'Completed' },
];

const FilterControls: React.FC<FilterControlsProps> = ({ filter, setFilter }) => {
  return (
    <div className="flex justify-center items-center gap-2 p-1 rounded-lg w-full sm:w-auto">
      {filterOptions.map((option) => (
        <button
          key={option.value}
          onClick={() => setFilter(option.value)}
          className={`px-4 py-2 text-sm font-semibold rounded-md transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-opacity-50 flex-grow sm:flex-grow-0 ${
            filter === option.value
              ? 'bg-indigo-600 text-white shadow'
              : 'bg-transparent text-gray-600 hover:bg-slate-200 dark:text-gray-300 dark:hover:bg-gray-600'
          }`}
          aria-pressed={filter === option.value}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
};

export default FilterControls;