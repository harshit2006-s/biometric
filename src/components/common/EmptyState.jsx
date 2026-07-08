import { MdFolderOff } from 'react-icons/md';

export default function EmptyState({ 
  icon: Icon = MdFolderOff, 
  title = "No Data Available", 
  description = "There are currently no records to display.", 
  action 
}) {
  return (
    <div className="flex flex-col items-center justify-center p-16 text-center bg-white rounded-t-2xl border-b border-gray-100">
      <div className="w-24 h-24 mb-6 bg-gray-50 rounded-full flex items-center justify-center shadow-inner">
        <Icon className="text-5xl text-gray-300" />
      </div>
      <h3 className="text-xl font-bold text-gray-800 mb-2">{title}</h3>
      <p className="text-gray-500 max-w-md">{description}</p>
      {action && (
        <div className="mt-6">
          {action}
        </div>
      )}
    </div>
  );
}
