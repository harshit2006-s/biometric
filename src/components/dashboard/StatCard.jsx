export default function StatCard({ title, value, change, icon: Icon, theme }) {
  const themeClasses = {
    blue: 'bg-blue-50 text-blue-600',
    green: 'bg-green-50 text-green-600',
    red: 'bg-red-50 text-red-600',
    purple: 'bg-purple-50 text-purple-600',
    orange: 'bg-orange-50 text-orange-600',
    yellow: 'bg-yellow-50 text-yellow-600',
  };

  const currentTheme = themeClasses[theme] || themeClasses.blue;

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm shadow-gray-200/50 border border-gray-100 hover:shadow-md transition-all duration-300 group cursor-default">
      <div className="flex items-center justify-between mb-4">
        <div className={`p-3 rounded-xl ${currentTheme} transition-transform duration-300 group-hover:scale-110`}>
          <Icon className="text-2xl" />
        </div>
        {change && (
          <span className={`text-sm font-semibold px-2 py-1 rounded-full ${change.startsWith('+') ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
            {change}
          </span>
        )}
      </div>
      <div>
        <h3 className="text-gray-500 font-medium text-sm mb-1">{title}</h3>
        <p className="text-3xl font-bold text-gray-800">{value}</p>
      </div>
    </div>
  );
}
