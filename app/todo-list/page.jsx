'use client';

import { useState, useEffect } from 'react';
import TodoForm from './../../components/todoForm';
import TodoList from './../../components/todoList';

import {
  getAllTodos,
  createTodo,
  updateTodo,
  deleteTodo
} from './../../lib/todoService';


export default function TodosPage() {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editingTodo, setEditingTodo] = useState(null);

  useEffect(() => {
    const fetchTodos = async () => {
      try {
        setLoading(true);
        const todosData = await getAllTodos();
        setTodos(todosData);
      } catch (err) {
        setError('Failed to load todos');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchTodos();
  }, []);

  const handleAddTodo = async (todo) => {
    try {
      const newTodo = await createTodo(todo);
      setTodos(prevTodos => [newTodo, ...prevTodos]);
    } catch (err) {
      setError('Failed to add todo');
      console.error(err);
    }
  };

  const handleToggleTodo = async (id) => {
    try {
      const todoToUpdate = todos.find(todo => todo.id === id);
      const updatedTodo = await updateTodo(id, {
        completed: !todoToUpdate.completed
      });
     
      setTodos(prevTodos =>
        prevTodos.map(todo =>
          todo.id === id ? { ...todo, completed: !todo.completed } : todo
        )
      );
    } catch (err) {
      setError('Failed to update todo');
      console.error(err);
    }
  };

  // Delete a todo
  const handleDeleteTodo = async (id) => {
    try {
      await deleteTodo(id);
      setTodos(prevTodos => prevTodos.filter(todo => todo.id !== id));
    } catch (err) {
      setError('Failed to delete todo');
      console.error(err);
    }
  };

  // Start editing a todo
  const handleEditStart = (todo) => {
    setEditingTodo(todo);
  };

  // Cancel editing
  const handleEditCancel = () => {
    setEditingTodo(null);
  };

  // Save edited todo
  const handleEditSave = async (updatedTodo) => {
    try {
      await updateTodo(updatedTodo.id, {
        title: updatedTodo.title
      });
     
      setTodos(prevTodos =>
        prevTodos.map(todo =>
          todo.id === updatedTodo.id ? { ...todo, title: updatedTodo.title } : todo
        )
      );
      setEditingTodo(null);
    } catch (err) {
      setError('Failed to update todo');
      console.error(err);
    }
  };

  if (loading) {
    return <div className="container mx-auto p-4">Loading...</div>;
  }

  if (error) {
    return <div className="container mx-auto p-4 text-red-500">{error}</div>;
  }

  return (
    <div className="container mx-auto p-4 max-w-2xl">
      <h1 className="text-2xl font-bold mb-6">Todo List</h1>
     
      {editingTodo ? (
        <div className="mb-6">
          <h2 className="text-xl mb-2">Edit Todo</h2>
          <div className="flex items-center">
            <input
              type="text"
              value={editingTodo.title}
              onChange={(e) => setEditingTodo({...editingTodo, title: e.target.value})}
              className="flex-grow px-4 py-2 border rounded-l focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              onClick={() => handleEditSave(editingTodo)}
              className="bg-green-500 hover:bg-green-600 text-white px-4 py-2"
            >
              Save
            </button>
            <button
              onClick={handleEditCancel}
              className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-r"
            >
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <TodoForm onSubmit={handleAddTodo} />
      )}
     
      <TodoList
        todos={todos}
        onToggle={handleToggleTodo}
        onDelete={handleDeleteTodo}
        onEdit={handleEditStart}
      />
    </div>
  );
}

