const FILTERS = ["all", "active", "completed"];

export default function TodoFilter({ current, onChange }) {

  return (
    <div className="flex gap-2 mb-4">

      {FILTERS.map((f) => (
        <button
          key={f}
          onClick={() => onChange(f)}
          className={`px-3 py-1 rounded-full text-sm capitalize transition ${
            current === f
              ? "bg-blue-500 text-white"
              : "bg-gray-200 text-gray-600 hover:bg-gray-300"
          }`}
        >
          {f}
        </button>
      ))}

    </div>
  );
}