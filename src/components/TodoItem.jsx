export default function TodoItem({ todo, onToggle, onDelete }) {

  return (
    <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200 mb-2">

      <div className="flex items-center gap-3">

        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
          className="w-4 h-4 accent-blue-500 cursor-pointer"
        />

        <span className={todo.completed ? "line-through text-gray-400" : "text-gray-700"}>
          {todo.text}
        </span>

      </div>

      <button
        onClick={() => onDelete(todo.id)}
        className="text-red-400 hover:text-red-600 text-sm transition"
      >
        ✕
      </button>

    </div>
  );
}