export default function StatusBadge({ status }) {
  const getBadgeStyle = () => {
    switch (status) {
      case 'Online':
        return 'bg-green-100 text-green-700 border-green-200';
      case 'Offline':
        return 'bg-red-100 text-red-700 border-red-200';
      case 'Maintenance':
        return 'bg-orange-100 text-orange-700 border-orange-200';
      case 'Error':
        return 'bg-gray-100 text-gray-700 border-gray-300';
      default:
        return 'bg-gray-50 text-gray-500 border-gray-200';
    }
  };

  return (
    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold border ${getBadgeStyle()}`}>
      <span className={`w-1.5 h-1.5 rounded-full mr-1.5 ${
        status === 'Online' ? 'bg-green-500' : 
        status === 'Offline' ? 'bg-red-500' : 
        status === 'Maintenance' ? 'bg-orange-500' : 'bg-gray-500'
      }`}></span>
      {status}
    </span>
  );
}
