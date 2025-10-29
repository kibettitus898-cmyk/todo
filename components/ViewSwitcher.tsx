import React from 'react';

interface ViewSwitcherProps {
  activeView: 'todos' | 'notes';
  setActiveView: (view: 'todos' | 'notes') => void;
}

const ViewSwitcher: React.FC<ViewSwitcherProps> = ({ activeView, setActiveView }) => {
  const views: { id: 'todos' | 'notes'; label: string; icon: React.ReactNode }[] = [
    { 
      id: 'todos', 
      label: 'To-Do List',
      icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" /></svg>
    },
    { 
      id: 'notes', 
      label: 'Info Vault',
      icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
    },
  ];

  return (
    <div className="flex justify-center items-center gap-2 bg-slate-100 dark:bg-gray-700/50 p-2 rounded-lg">
      {views.map((view) => (
        <button
          key={view.id}
          onClick={() => setActiveView(view.id)}
          className={`flex-1 flex items-center justify-center gap-2 px-4 py-2 text-sm font-semibold rounded-md transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-opacity-50 ${
            activeView === view.id
              ? 'bg-white dark:bg-gray-800 text-indigo-600 dark:text-indigo-400 shadow'
              : 'bg-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200'
          }`}
          aria-pressed={activeView === view.id}
        >
          {view.icon}
          {view.label}
        </button>
      ))}
    </div>
  );
};

export default ViewSwitcher;
