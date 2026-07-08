export default function FilterBar({ label, options, value, onChange }) {
  return (
    <div className="flex items-center gap-2">
      <span className="text-sm font-medium text-gray-600 hidden xl:block">{label}:</span>
      <select 
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="bg-white border border-gray-200 text-gray-700 text-sm rounded-lg focus:ring-primary focus:border-primary block p-2 outline-none cursor-pointer max-w-[150px] truncate"
      >
        <option value="All">All {label}</option>
        {options.map(opt => (
          <option key={opt} value={opt}>{opt}</option>
        ))}
      </select>
    </div>
  );
}
