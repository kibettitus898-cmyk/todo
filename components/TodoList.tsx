import React, { useMemo } from 'react';
import { Todo, Filter } from '../types';
import TodoItem from './TodoItem';

interface TodoListProps {
  todos: Todo[];
  filter: Filter;
  sortByPriority: boolean;
  sortByDueDate: boolean;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onUpdate: (id: string, updates: Partial<Todo>) => void;
  onToggleSubtask: (todoId: string, subtaskId: string) => void;
  onAddSubtask: (todoId: string, text: string) => void;
  onDeleteSubtask: (todoId: string, subtaskId: string) => void;
  onUpdateSubtask: (todoId: string, subtaskId: string, newText: string) => void;
}

const priorityOrder = { high: 0, medium: 1, low: 2 };

const TodoList: React.FC<TodoListProps> = ({ 
    todos, 
    filter, 
    sortByPriority,
    sortByDueDate,
    ...rest 
}) => {

  const filteredAndSortedTodos = useMemo(() => {
    let filtered = todos.filter(todo => {
        if (filter === 'active') return !todo.completed;
        if (filter === 'completed') return todo.completed;
        return true;
    });

    return filtered.sort((a, b) => {
        if (sortByPriority && sortByDueDate) {
            if (a.dueDate && b.dueDate) {
                const dateA = new Date(a.dueDate).getTime();
                const dateB = new Date(b.dueDate).getTime();
                if (dateA !== dateB) return dateA - dateB;
            }
            return priorityOrder[a.priority] - priorityOrder[b.priority];
        }
        if (sortByDueDate) {
            if (!a.dueDate) return 1;
            if (!b.dueDate) return -1;
            return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
        }
        if (sortByPriority) {
            return priorityOrder[a.priority] - priorityOrder[b.priority];
        }
        return 0; // Keep original order if no sort is active
    });
  }, [todos, filter, sortByPriority, sortByDueDate]);

  if (filteredAndSortedTodos.length === 0) {
    const emptyMessages: Record<Filter, string> = {
        all: "Your list is empty. Add a task to get started! 🎉",
        active: "No active tasks. Great job! 👍",
        completed: "No completed tasks yet. Keep going! 💪",
    };
    return <p className="text-center text-gray-500 dark:text-gray-400 mt-8">{emptyMessages[filter]}</p>
  }

  return (
    <ul className="space-y-4">
      {filteredAndSortedTodos.map(todo => (
        <TodoItem key={todo.id} todo={todo} {...rest} />
      ))}
    </ul>
  );
};

export default TodoList;