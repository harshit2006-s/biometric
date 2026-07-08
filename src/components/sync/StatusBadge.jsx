import { MdCheckCircle, MdError, MdTimer, MdWifiOff, MdCancel } from 'react-icons/md';

export default function StatusBadge({ status }) {
  const config = {
    'Success': { color: 'text-green-600 bg-green-50 border-green-200', icon: MdCheckCircle },
    'Failed': { color: 'text-red-600 bg-red-50 border-red-200', icon: MdError },
    'Timeout': { color: 'text-orange-600 bg-orange-50 border-orange-200', icon: MdTimer },
    'Offline': { color: 'text-gray-600 bg-gray-100 border-gray-300', icon: MdWifiOff },
    'Not Compatible': { color: 'text-purple-600 bg-purple-50 border-purple-200', icon: MdCancel },
  };

  const conf = config[status] || config['Failed'];
  const Icon = conf.icon;

  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border ${conf.color}`}>
      <Icon className="text-sm" />
      {status}
    </span>
  );
}
