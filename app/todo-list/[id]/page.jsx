'use client';

import { useState, useEffect,use } from 'react';
import Link from 'next/link';
import { getTodoById, updateTodo, deleteTodo } from "./../../../lib/todoService";
import { useRouter } from 'next/navigation';

export default function TodoDetailPage({ params }) {
  const [todo, setTodo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editedTitle, setEditedTitle] = useState('');
 
  const router = useRouter();
  const { id } = use(params);

  useEffect(() => {
    const fetchTodo = async () => {
      try {
        setLoading(true);
        const todoData = await getTodoById(id);
       
        if (!todoData) {
          setError('Todo not found');
          return;
        }
       
        setTodo(todoData);
        setEditedTitle(todoData.title);
      } catch (err) {
        setError('Failed to load todo');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchTodo();
  }, [id]);

  const handleToggleComplete = async () => {
    try {
      await updateTodo(id, { completed: !todo.completed });
      setTodo({ ...todo, completed: !todo.completed });
    } catch (err) {
      console.error('Error updating todo:', err);
    }
  };

  const handleSaveEdit = async () => {
    try {
      await updateTodo(id, { title: editedTitle });
      setTodo({ ...todo, title: editedTitle });
      setIsEditing(false);
    } catch (err) {
      console.error('Error updating todo:', err);
    }
  };

  const handleDelete = async () => {
    try {
      await deleteTodo(id);
      router.push('/todo-list');
    } catch (err) {
      console.error('Error deleting todo:', err);
    }
  };

  if (loading) {
    return <div className="container mx-auto p-4">Loading...</div>;
  }

  if (error) {
    return (
      <div className="container mx-auto p-4">
        <p className="text-red-500">{error}</p>
        <Link href="/todo-list" className="text-blue-500 hover:underline mt-4 inline-block">
          Back to Todos
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-4 max-w-2xl">
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex justify-between items-center mb-4">
          <h1 className="text-2xl font-bold">Todo Details</h1>
          <Link href="/todo-list" className="text-blue-500 hover:underline">
            Back to List
          </Link>
        </div>

        {isEditing ? (
          <div className="mb-4">
            <input
              type="text"
              value={editedTitle}
              onChange={(e) => setEditedTitle(e.target.value)}
              className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <div className="flex space-x-2 mt-2">
              <button
                onClick={handleSaveEdit}
                className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded"
              >
                Save
              </button>
              <button
                onClick={() => setIsEditing(false)}
                className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded"
              >
                Cancel
              </button>
            </div>
          </div>
        ) : (
          <div className="mb-4">
            <h2 className="text-xl">{todo.title}</h2>
            <div className="flex space-x-2 mt-2">
              <button
                onClick={() => setIsEditing(true)}
                className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded"
              >
                Edit
              </button>
              <button
                onClick={handleDelete}
                className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded"
              >
                Delete
              </button>
            </div>
          </div>
        )}

        <div className="mt-4 pt-4 border-t">
          <p className="mb-2">
            <span className="font-semibold">Status:</span>{' '}
            <span className={todo.completed ? 'text-green-500' : 'text-yellow-500'}>
              {todo.completed ? 'Completed' : 'Pending'}
            </span>
          </p>
          <button
            onClick={handleToggleComplete}
            className={`px-4 py-2 rounded ${
              todo.completed
                ? 'bg-yellow-500 hover:bg-yellow-600'
                : 'bg-green-500 hover:bg-green-600'
            } text-white`}
          >
            Mark as {todo.completed ? 'Pending' : 'Completed'}
          </button>

          <p className="mt-4 text-sm text-gray-500">
            Created: {new Date(todo.createdAt).toLocaleString()}
          </p>
          {todo.updatedAt && (
            <p className="text-sm text-gray-500">
              Last Updated: {new Date(todo.updatedAt).toLocaleString()}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

