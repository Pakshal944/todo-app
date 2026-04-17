import { useRef } from "react";

export default function TodoInput({ onAdd }) {
  const inputRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    const text = inputRef.current.value.trim();

    if (!text) return;

    onAdd(text);
    inputRef.current.value = "";
    inputRef.current.focus();
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 mb-4">
      <input
        ref={inputRef}
        type="text"
        placeholder="Add a new todo..."
        className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
      />

      <button
        type="submit"
        className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
      >
        Add
      </button>
    </form>
  );
}
