// Fix: Define all the types used throughout the application.
export type Priority = 'low' | 'medium' | 'high';

export type Filter = 'all' | 'active' | 'completed';

export interface Subtask {
  id: string;
  text: string;
  completed: boolean;
}

export interface Todo {
  id: string;
  userId?: string; // To associate with a user
  text: string;
  priority: Priority;
  dueDate?: string;
  completed: boolean;
  subtasks: Subtask[];
}

export type NoteCategory = 'work' | 'personal' | 'ideas' | 'reminders' | 'tools' | 'links' | 'credentials';

export interface Note {
    id: string;
    userId?: string; // To associate with a user
    title: string;
    content: string;
    category: NoteCategory;
    createdAt: number; // Using number for timestamp
    updatedAt: number; // Using number for timestamp
}
