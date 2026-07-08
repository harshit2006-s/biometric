export default function LoadingSkeleton() {
  return (
    <div className="w-full bg-white rounded-t-2xl overflow-hidden">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="border-b border-gray-100 bg-gray-50/50">
            {Array.from({ length: 9 }).map((_, i) => (
              <th key={i} className="py-4 px-4">
                <div className="h-4 bg-gray-200 rounded w-20 animate-pulse"></div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {Array.from({ length: 10 }).map((_, rowIndex) => (
            <tr key={rowIndex} className="border-b border-gray-50">
              <td className="py-3 px-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gray-200 animate-pulse"></div>
                  <div>
                    <div className="h-4 bg-gray-200 rounded w-24 mb-2 animate-pulse"></div>
                    <div className="h-3 bg-gray-100 rounded w-16 animate-pulse"></div>
                  </div>
                </div>
              </td>
              {Array.from({ length: 8 }).map((_, colIndex) => (
                <td key={colIndex} className="py-3 px-4">
                  <div className={`h-4 bg-gray-200 rounded animate-pulse ${colIndex % 2 === 0 ? 'w-24' : 'w-16'}`}></div>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
