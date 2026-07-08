export default function StatusBadge({ status }) {
  const getBadgeStyle = () => {
    switch (status) {
      case 'Active':
        return 'bg-green-100 text-green-700 border-green-200';
      case 'Inactive':
        return 'bg-gray-100 text-gray-700 border-gray-300';
      case 'Suspended':
        return 'bg-orange-100 text-orange-700 border-orange-200';
      default:
        return 'bg-gray-50 text-gray-500 border-gray-200';
    }
  };

  return (
    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold border ${getBadgeStyle()}`}>
      <span className={`w-1.5 h-1.5 rounded-full mr-1.5 ${
        status === 'Active' ? 'bg-green-500' : 
        status === 'Inactive' ? 'bg-gray-500' : 
        status === 'Suspended' ? 'bg-orange-500' : 'bg-gray-500'
      }`}></span>
      {status}
    </span>
  );
}
