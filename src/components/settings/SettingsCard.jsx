export default function SettingsCard({ title, description, children }) {
  return (
    <div className="bg-white rounded-2xl shadow-sm shadow-gray-200/50 border border-gray-100 overflow-hidden mb-6">
      <div className="px-6 py-5 border-b border-gray-50 bg-gray-50/30">
        <h3 className="text-lg font-bold text-gray-800">{title}</h3>
        {description && <p className="text-sm text-gray-500 mt-1">{description}</p>}
      </div>
      <div className="p-6">
        {children}
      </div>
    </div>
  );
}
