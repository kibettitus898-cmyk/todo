import React, { useState, useMemo } from 'react';
import { Todo, Subtask, Priority } from '../types';

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onUpdate: (id: string, updates: Partial<Todo>) => void;
  onToggleSubtask: (todoId: string, subtaskId: string) => void;
  onAddSubtask: (todoId: string, text: string) => void;
  onDeleteSubtask: (todoId: string, subtaskId: string) => void;
  onUpdateSubtask: (todoId: string, subtaskId: string, newText: string) => void;
}

const priorityClasses = {
  high: 'border-red-500',
  medium: 'border-yellow-500',
  low: 'border-blue-500',
};

const PriorityIcon: React.FC<{ priority: Priority }> = ({ priority }) => {
  switch (priority) {
    case 'high':
      return <span title="High Priority" className="text-lg">❗️</span>;
    case 'medium':
      return <span title="Medium Priority" className="text-lg">⭐</span>;
    case 'low':
      return <span title="Low Priority" className="text-lg">🔵</span>;
    default:
      return null;
  }
};

const TodoItem: React.FC<TodoItemProps> = ({ 
    todo, 
    onToggle, 
    onDelete, 
    onUpdate,
    onToggleSubtask,
    onAddSubtask,
    onDeleteSubtask,
    onUpdateSubtask,
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);
  const [isAddingSubtask, setIsAddingSubtask] = useState(false);
  const [newSubtaskText, setNewSubtaskText] = useState('');

  const handleUpdate = () => {
    if (editText.trim()) {
      onUpdate(todo.id, { text: editText });
      setIsEditing(false);
    }
  };

  const handleAddSubtask = (e: React.FormEvent) => {
    e.preventDefault();
    if (newSubtaskText.trim()) {
      onAddSubtask(todo.id, newSubtaskText);
      setNewSubtaskText('');
      setIsAddingSubtask(false);
    }
  };

  const subtaskProgress = useMemo(() => {
    if (todo.subtasks.length === 0) {
      return { completed: 0, total: 0, percentage: 0 };
    }
    const completed = todo.subtasks.filter(st => st.completed).length;
    const total = todo.subtasks.length;
    return {
      completed,
      total,
      percentage: Math.round((completed / total) * 100),
    };
  }, [todo.subtasks]);

  const getProgressBarColor = (percentage: number) => {
    if (percentage === 100) return 'bg-green-500';
    if (percentage >= 67) return 'bg-blue-500';
    if (percentage >= 34) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  return (
    <li className={`flex flex-col p-4 rounded-lg transition-all duration-300 ${todo.completed ? 'bg-slate-100 dark:bg-gray-700/50' : 'bg-white dark:bg-gray-800'} border-l-4 ${priorityClasses[todo.priority]}`}>
      <div className="flex items-center gap-3">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
          className="h-5 w-5 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500 cursor-pointer"
        />
        <PriorityIcon priority={todo.priority} />
        {isEditing ? (
          <input
            type="text"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            onBlur={handleUpdate}
            onKeyDown={(e) => e.key === 'Enter' && handleUpdate()}
            className="flex-grow bg-transparent border-b-2 border-indigo-500 focus:outline-none"
            autoFocus
          />
        ) : (
          <span
            className={`flex-grow cursor-pointer ${todo.completed ? 'line-through text-gray-500' : ''}`}
            onClick={() => setIsEditing(true)}
          >
            {todo.text}
          </span>
        )}
         {todo.dueDate && (
          <span className={`text-xs px-2 py-1 rounded-full ${new Date(todo.dueDate) < new Date() && !todo.completed ? 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200' : 'bg-gray-200 text-gray-700 dark:bg-gray-600 dark:text-gray-200'}`}>
            {new Date(todo.dueDate).toLocaleDateString()}
          </span>
        )}
        <button onClick={() => setIsEditing(true)} className="p-1 text-gray-400 hover:text-blue-500">✏️</button>
        <button onClick={() => onDelete(todo.id)} className="p-1 text-gray-400 hover:text-red-500">🗑️</button>
      </div>
      
      {/* Subtask Progress Bar */}
      {subtaskProgress.total > 0 && (
        <div className="pl-12 pt-3 flex items-center gap-2">
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                <div 
                    className={`h-2 rounded-full transition-all duration-500 ease-out ${getProgressBarColor(subtaskProgress.percentage)}`}
                    style={{ width: `${subtaskProgress.percentage}%`}}
                ></div>
            </div>
            <span className="text-xs font-medium text-gray-500 dark:text-gray-400 whitespace-nowrap">
                {subtaskProgress.completed} / {subtaskProgress.total}
            </span>
        </div>
      )}

      {/* Subtask Section */}
      <div className="pl-12 pt-2">
          <div className="border-l-2 border-slate-200 dark:border-gray-600 pl-4 space-y-2 py-2">
              {todo.subtasks.map(subtask => (
                  <SubtaskItem 
                      key={subtask.id}
                      todoId={todo.id}
                      subtask={subtask}
                      onToggle={onToggleSubtask}
                      onDelete={onDeleteSubtask}
                      onUpdate={onUpdateSubtask}
                  />
              ))}
              
              {/* Add Subtask Controls */}
              {isAddingSubtask ? (
                <form onSubmit={handleAddSubtask} className="flex gap-2 items-center">
                  <input
                    type="text"
                    value={newSubtaskText}
                    onChange={(e) => setNewSubtaskText(e.target.value)}
                    placeholder="New subtask"
                    className="flex-grow bg-transparent border-b border-gray-400 dark:border-gray-500 focus:outline-none text-sm"
                    autoFocus
                  />
                  <button type="submit" className="text-green-500 hover:text-green-600 text-sm font-semibold">Add</button>
                  <button type="button" onClick={() => setIsAddingSubtask(false)} className="text-red-500 hover:text-red-600 text-sm font-semibold">Cancel</button>
                </form>
              ) : (
                <button onClick={() => setIsAddingSubtask(true)} className="text-sm text-indigo-500 hover:underline">➕ Add Subtask</button>
              )}
          </div>
      </div>
    </li>
  );
};


interface SubtaskItemProps {
    todoId: string;
    subtask: Subtask;
    onToggle: (todoId: string, subtaskId: string) => void;
    onDelete: (todoId: string, subtaskId: string) => void;
    onUpdate: (todoId: string, subtaskId: string, newText: string) => void;
}

const SubtaskItem: React.FC<SubtaskItemProps> = ({ todoId, subtask, onToggle, onDelete, onUpdate }) => {
    const [isEditing, setIsEditing] = useState(false);
    const [editText, setEditText] = useState(subtask.text);

    const handleUpdate = () => {
        if(editText.trim()) {
            onUpdate(todoId, subtask.id, editText);
            setIsEditing(false);
        }
    }

    return (
        <li className="flex items-center gap-2 text-sm">
            <button onClick={() => onToggle(todoId, subtask.id)} className="flex items-center justify-center w-5 h-5">
                {subtask.completed ? (
                    <svg xmlns="http://www.w.org/2000/svg" className="h-5 w-5 text-green-500" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                ) : (
                    <div className="w-4 h-4 border-2 border-gray-400 dark:border-gray-500 rounded-full"></div>
                )}
            </button>
            {isEditing ? (
                <input
                    type="text"
                    value={editText}
                    onChange={e => setEditText(e.target.value)}
                    onBlur={handleUpdate}
                    onKeyDown={e => e.key === 'Enter' && handleUpdate()}
                    className="flex-grow bg-transparent border-b border-indigo-400 focus:outline-none"
                    autoFocus
                />
            ) : (
                <span className={`flex-grow cursor-pointer ${subtask.completed ? 'line-through text-gray-500' : ''}`} onClick={() => setIsEditing(true)}>
                    {subtask.text}
                </span>
            )}
            <button onClick={() => onDelete(todoId, subtask.id)} className="p-1 text-gray-400 hover:text-red-500 text-xs">🗑️</button>
        </li>
    );
};


export default TodoItem;