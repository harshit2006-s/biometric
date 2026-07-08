export default function FormSelect({ label, options, error, icon: Icon, registration }) {
  return (
    <div className="flex flex-col gap-1.5 w-full">
      <label className="text-sm font-semibold text-gray-700">{label}</label>
      <div className="relative group">
        {Icon && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary transition-colors pointer-events-none">
            <Icon className="text-xl" />
          </div>
        )}
        <select
          className={`w-full bg-gray-50 border rounded-xl py-2.5 appearance-none outline-none transition-all duration-300 focus:bg-white focus:ring-2 focus:ring-primary/20 ${
            Icon ? 'pl-10 pr-10' : 'pl-4 pr-10'
          } ${error ? 'border-red-400 focus:border-red-500' : 'border-gray-200 focus:border-primary'}`}
          {...registration}
        >
          <option value="">Select an option</option>
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        {/* Custom dropdown arrow */}
        <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
        </div>
      </div>
      {error && <span className="text-xs font-medium text-red-500 mt-1">{error.message}</span>}
    </div>
  );
}
