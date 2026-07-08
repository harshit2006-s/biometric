export default function FormTextarea({ label, placeholder, error, registration }) {
  return (
    <div className="flex flex-col gap-1.5 w-full">
      <label className="text-sm font-semibold text-gray-700">{label}</label>
      <textarea
        placeholder={placeholder}
        rows="3"
        className={`w-full bg-gray-50 border rounded-xl p-4 outline-none transition-all duration-300 focus:bg-white focus:ring-2 focus:ring-primary/20 resize-none ${
          error ? 'border-red-400 focus:border-red-500' : 'border-gray-200 focus:border-primary'
        }`}
        {...registration}
      />
      {error && <span className="text-xs font-medium text-red-500 mt-1">{error.message}</span>}
    </div>
  );
}
