export default function FormInput({ label, type = 'text', placeholder, error, icon: Icon, registration }) {
  return (
    <div className="flex flex-col gap-1.5 w-full">
      <label className="text-sm font-semibold text-gray-700">{label}</label>
      <div className="relative group">
        {Icon && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary transition-colors">
            <Icon className="text-xl" />
          </div>
        )}
        <input
          type={type}
          placeholder={placeholder}
          className={`w-full bg-gray-50 border rounded-xl py-2.5 outline-none transition-all duration-300 focus:bg-white focus:ring-2 focus:ring-primary/20 ${
            Icon ? 'pl-10 pr-4' : 'px-4'
          } ${error ? 'border-red-400 focus:border-red-500' : 'border-gray-200 focus:border-primary'}`}
          {...registration}
        />
      </div>
      {error && <span className="text-xs font-medium text-red-500 mt-1">{error.message}</span>}
    </div>
  );
}
