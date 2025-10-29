import React from 'react';

interface SortControlsProps {
  sortByPriority: boolean;
  setSortByPriority: (value: boolean) => void;
  sortByDueDate: boolean;
  setSortByDueDate: (value: boolean) => void;
}

const SortControls: React.FC<SortControlsProps> = ({ 
    sortByPriority, 
    setSortByPriority,
    sortByDueDate,
    setSortByDueDate,
}) => {
  return (
    <div className="flex items-center gap-2">
        <button
          onClick={() => setSortByPriority(!sortByPriority)}
          className={`p-2 rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-opacity-50 ${
            sortByPriority
              ? 'bg-indigo-600 text-white shadow'
              : 'bg-slate-100 text-gray-600 hover:bg-slate-200 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600'
          }`}
          aria-pressed={sortByPriority}
          title="Sort by priority"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 4h13M3 8h9m-9 4h6m4 0l4-4m0 0l4 4m-4-4v12" />
          </svg>
        </button>
        <button
          onClick={() => setSortByDueDate(!sortByDueDate)}
          className={`p-2 rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-opacity-50 ${
            sortByDueDate
              ? 'bg-indigo-600 text-white shadow'
              : 'bg-slate-100 text-gray-600 hover:bg-slate-200 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600'
          }`}
          aria-pressed={sortByDueDate}
          title="Sort by due date"
        >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
        </button>
    </div>
  );
};

export default SortControls;
