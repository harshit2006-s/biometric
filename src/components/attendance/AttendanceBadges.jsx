import { MdFingerprint, MdFace, MdCreditCard, MdPassword, MdLogin, MdLogout, MdFreeBreakfast } from 'react-icons/md';

export const StatusBadge = ({ status }) => {
  const styles = {
    'Present': 'bg-green-100 text-green-700 border-green-200',
    'Late': 'bg-orange-100 text-orange-700 border-orange-200',
    'Absent': 'bg-red-100 text-red-700 border-red-200',
    'Half Day': 'bg-blue-100 text-blue-700 border-blue-200',
    'Missing Punch': 'bg-gray-100 text-gray-700 border-gray-300',
  };

  const style = styles[status] || 'bg-gray-50 text-gray-500 border-gray-200';

  return (
    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold border ${style}`}>
      {status}
    </span>
  );
};

export const TypeBadge = ({ type }) => {
  const config = {
    'IN': { color: 'text-green-600 bg-green-50 border-green-100', icon: MdLogin },
    'OUT': { color: 'text-red-600 bg-red-50 border-red-100', icon: MdLogout },
    'Break In': { color: 'text-blue-600 bg-blue-50 border-blue-100', icon: MdFreeBreakfast },
    'Break Out': { color: 'text-orange-600 bg-orange-50 border-orange-100', icon: MdFreeBreakfast },
  };

  const conf = config[type] || { color: 'text-gray-600 bg-gray-50 border-gray-100', icon: MdLogin };
  const Icon = conf.icon;

  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium border ${conf.color}`}>
      <Icon className="text-sm" />
      {type}
    </span>
  );
};

export const VerificationBadge = ({ mode }) => {
  const config = {
    'Fingerprint': { color: 'text-purple-600 bg-purple-50', icon: MdFingerprint },
    'Face': { color: 'text-blue-600 bg-blue-50', icon: MdFace },
    'Card': { color: 'text-emerald-600 bg-emerald-50', icon: MdCreditCard },
    'Password': { color: 'text-slate-600 bg-slate-50', icon: MdPassword },
  };

  const conf = config[mode] || { color: 'text-gray-600 bg-gray-50', icon: MdFingerprint };
  const Icon = conf.icon;

  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium ${conf.color}`}>
      <Icon className="text-sm" />
      {mode}
    </span>
  );
};
