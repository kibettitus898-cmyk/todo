import React, { useState, useEffect, useCallback } from 'react';
import { Todo, Filter, Priority, Subtask, Note, NoteCategory } from './types';
import { useAppContext } from './contexts/AppContext';

// Firebase Imports
// Fix: Use Firebase v8 namespaced API to resolve import errors.
// Fix: Use compat imports for v8 syntax.
import firebase from 'firebase/compat/app';
import 'firebase/compat/auth';
import 'firebase/compat/firestore';
import { auth, db } from '../firebase';


import AddTodoForm from './components/AddTodoForm';
import TodoList from './components/TodoList';
import FilterControls from './components/FilterControls';
import SortControls from './components/SortControls';
import ThemeSwitcher from './components/ThemeSwitcher';
import ViewSwitcher from './components/ViewSwitcher';
import AddNoteForm from './components/AddNoteForm';
import NoteList from './components/NoteList';
import { NoteSortOption } from './components/NoteList';
import NoteSortControls from './components/NoteSortControls';
import NoteCategoryFilter from './components/NoteCategoryFilter';
import Login from './components/Login';

const App: React.FC = () => {
  // App-wide state
  const { theme, setTheme } = useAppContext();
  const [activeView, setActiveView] = useState<'todos' | 'notes'>('todos');
  // Fix: Use firebase.User type from v8 SDK.
  const [user, setUser] = useState<firebase.User | null>(null);
  const [loading, setLoading] = useState(true);

  // --- Data State ---
  const [todos, setTodos] = useState<Todo[]>([]);
  const [notes, setNotes] = useState<Note[]>([]);

  // --- UI State ---
  const [filter, setFilter] = useState<Filter>('all');
  const [sortByPriority, setSortByPriority] = useState(false);
  const [sortByDueDate, setSortByDueDate] = useState(false);
  const [noteSortOption, setNoteSortOption] = useState<NoteSortOption>('newest');
  const [noteCategoryFilter, setNoteCategoryFilter] = useState<string>('all');

  // --- Authentication Listener ---
  useEffect(() => {
    // Fix: Use v8 namespaced API for onAuthStateChanged.
    const unsubscribe = auth.onAuthStateChanged((currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  // --- Real-time Data Listeners ---
  useEffect(() => {
    if (!user) {
      setTodos([]);
      setNotes([]);
      return;
    }

    // Todos listener
    // Fix: Use v8 namespaced API for Firestore queries.
    const todosQuery = db.collection('todos').where('userId', '==', user.uid);
    const unsubscribeTodos = todosQuery.onSnapshot((snapshot) => {
      const todosData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })) as Todo[];
      setTodos(todosData);
    });

    // Notes listener
    // Fix: Use v8 namespaced API for Firestore queries.
    const notesQuery = db.collection('notes').where('userId', '==', user.uid);
    const unsubscribeNotes = notesQuery.onSnapshot((snapshot) => {
      const notesData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })) as Note[];
      setNotes(notesData);
    });

    return () => {
      unsubscribeTodos();
      unsubscribeNotes();
    };
  }, [user]);
  
  // --- TODO CRUD Operations ---
  const addTodo = useCallback(async (todo: { text: string; priority: Priority; dueDate?: string }) => {
    if (!user) return;
    // Fix: Use v8 namespaced API to add a document.
    await db.collection('todos').add({
      ...todo,
      userId: user.uid,
      completed: false,
      subtasks: [],
    });
  }, [user]);

  const updateTodo = useCallback(async (id: string, updates: Partial<Omit<Todo, 'id'>>) => {
    // Fix: Use v8 namespaced API to update a document.
    const todoDocRef = db.collection('todos').doc(id);
    await todoDocRef.update(updates);
  }, []);
  
  const toggleTodo = useCallback(async (id: string) => {
    const todoToToggle = todos.find(t => t.id === id);
    if (todoToToggle) {
        await updateTodo(id, { completed: !todoToToggle.completed });
    }
  }, [todos, updateTodo]);

  const deleteTodo = useCallback(async (id: string) => {
    // Fix: Use v8 namespaced API to delete a document.
    await db.collection('todos').doc(id).delete();
  }, []);

  // Subtask handlers
  const addSubtask = useCallback(async (todoId: string, text: string) => {
      const newSubtask: Subtask = { id: crypto.randomUUID(), text, completed: false };
      const todo = todos.find(t => t.id === todoId);
      if (todo) {
        await updateTodo(todoId, { subtasks: [...todo.subtasks, newSubtask] });
      }
  }, [todos, updateTodo]);

  const toggleSubtask = useCallback(async (todoId: string, subtaskId: string) => {
      const todo = todos.find(t => t.id === todoId);
      if (todo) {
          const newSubtasks = todo.subtasks.map(st => st.id === subtaskId ? {...st, completed: !st.completed} : st);
          await updateTodo(todoId, { subtasks: newSubtasks });
      }
  }, [todos, updateTodo]);
  
  const deleteSubtask = useCallback(async (todoId: string, subtaskId: string) => {
      const todo = todos.find(t => t.id === todoId);
      if (todo) {
          const newSubtasks = todo.subtasks.filter(st => st.id !== subtaskId);
          await updateTodo(todoId, { subtasks: newSubtasks });
      }
  }, [todos, updateTodo]);

  const updateSubtask = useCallback(async (todoId: string, subtaskId: string, newText: string) => {
      const todo = todos.find(t => t.id === todoId);
      if (todo) {
          const newSubtasks = todo.subtasks.map(st => st.id === subtaskId ? {...st, text: newText} : st);
          await updateTodo(todoId, { subtasks: newSubtasks });
      }
  }, [todos, updateTodo]);

  // --- Notes CRUD Operations ---
  const addNote = useCallback(async (note: { title: string; content: string; category: NoteCategory }) => {
    if (!user) return;
    const now = Date.now();
    // Fix: Use v8 namespaced API to add a document.
    await db.collection('notes').add({
      ...note,
      userId: user.uid,
      createdAt: now,
      updatedAt: now,
    });
  }, [user]);

  const updateNote = useCallback(async (id: string, updates: Partial<Omit<Note, 'id'>>) => {
    // Fix: Use v8 namespaced API to update a document.
    const noteDocRef = db.collection('notes').doc(id);
    await noteDocRef.update({ ...updates, updatedAt: Date.now() });
  }, []);

  const deleteNote = useCallback(async (id: string) => {
    // Fix: Use v8 namespaced API to delete a document.
    await db.collection('notes').doc(id).delete();
  }, []);

  const noteCategories = Array.from(new Set(notes.map(n => n.category))) as NoteCategory[];

  const handleSignOut = async () => {
    try {
        // Fix: Use v8 namespaced API for signOut.
        await auth.signOut();
    } catch (error) {
        console.error("Error signing out: ", error);
    }
  };

  if (loading) {
    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-gray-900">
            <p className="text-xl">Loading...</p>
        </div>
    );
  }

  return (
    <div className={`min-h-screen font-sans transition-colors duration-500 ${theme === 'dark' ? 'dark bg-gray-900 text-gray-100' : 'bg-slate-50 text-gray-900'}`}>
        {!user ? (
            <Login />
        ) : (
            <div className="container mx-auto max-w-4xl p-4 sm:p-6 lg:p-8 relative">
                <div className="absolute top-0 right-0 flex items-center gap-2">
                    <button onClick={handleSignOut} className="p-2 text-sm font-semibold text-gray-600 dark:text-gray-300 hover:text-indigo-500 dark:hover:text-indigo-400">Sign Out</button>
                    <ThemeSwitcher theme={theme} setTheme={setTheme} />
                </div>
                
                <header className="text-center my-6">
                <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-800 dark:text-white tracking-tight">
                    <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-500 to-purple-500">
                        {activeView === 'todos' ? 'TaskMaster' : 'InfoVault'}
                    </span>
                </h1>
                <p className="text-gray-500 dark:text-gray-400 mt-2">Your all-in-one productivity hub.</p>
                </header>

                <main className="space-y-6">
                    <ViewSwitcher activeView={activeView} setActiveView={setActiveView} />

                    {activeView === 'todos' ? (
                        <div className="space-y-6 p-4 bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm rounded-xl shadow-lg">
                            <AddTodoForm addTodo={addTodo} />
                            <div className="flex flex-col sm:flex-row justify-between items-center gap-4 p-2 rounded-lg bg-slate-100 dark:bg-gray-700/50">
                                <FilterControls filter={filter} setFilter={setFilter} />
                                <SortControls sortByPriority={sortByPriority} setSortByPriority={setSortByPriority} sortByDueDate={sortByDueDate} setSortByDueDate={setSortByDueDate} />
                            </div>
                            <TodoList
                                todos={todos}
                                filter={filter}
                                sortByPriority={sortByPriority}
                                sortByDueDate={sortByDueDate}
                                onToggle={toggleTodo}
                                onDelete={deleteTodo}
                                onUpdate={updateTodo}
                                onAddSubtask={addSubtask}
                                onToggleSubtask={toggleSubtask}
                                onDeleteSubtask={deleteSubtask}
                                onUpdateSubtask={updateSubtask}
                            />
                        </div>
                    ) : (
                        <div className="space-y-6 p-4 bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm rounded-xl shadow-lg">
                            <AddNoteForm addNote={addNote} />
                            <div className="flex flex-col sm:flex-row justify-between items-center gap-4 p-2 rounded-lg bg-slate-100 dark:bg-gray-700/50">
                                <NoteCategoryFilter categories={noteCategories} activeCategory={noteCategoryFilter} setActiveCategory={setNoteCategoryFilter} />
                                <NoteSortControls sortOption={noteSortOption} setSortOption={setNoteSortOption} />
                            </div>
                            <NoteList 
                                notes={notes} 
                                onUpdate={updateNote} 
                                onDelete={deleteNote} 
                                sortOption={noteSortOption} 
                                categoryFilter={noteCategoryFilter}
                            />
                        </div>
                    )}
                </main>
            </div>
        )}
    </div>
  );
};

export default App;