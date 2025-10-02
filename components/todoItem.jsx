'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function TodoItem({ todo, onToggle, onDelete, onEdit }) {
  const router = useRouter()

  return (
    <div onClick={(() => router.push(`/todo-list/${todo.id}`))} className="flex items-center justify-between p-4 mb-2 bg-white rounded shadow">
      <div className="flex items-center">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
          className="mr-2 h-5 w-5"
        />
        <Link href={`/todo-list/${todo.id}`} className="hover:text-blue-500">
          <span className={todo.completed ? "line-through text-gray-500" : ""}>
            {todo.title}
          </span>
        </Link>
      </div>
      <div>
        <button
          onClick={() => onEdit(todo)}
          className="text-blue-500 hover:text-blue-700 mr-2"
        >
          Edit
        </button>
        <button
          onClick={() => onDelete(todo.id)}
          className="text-red-500 hover:text-red-700"
        >
          Delete
        </button>
      </div>
    </div>
  );
}

