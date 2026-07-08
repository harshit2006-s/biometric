import { MdSync, MdCheckCircle, MdError, MdWifiOff, MdTimer, MdHistory } from 'react-icons/md';

const Card = ({ title, value, icon: Icon, trend, colorClass, bgClass }) => (
  <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm shadow-gray-200/50 hover:shadow-md transition-shadow group">
    <div className="flex items-start justify-between">
      <div>
        <p className="text-sm font-medium text-gray-500 mb-1">{title}</p>
        <h3 className="text-2xl font-bold text-gray-800">{value}</h3>
      </div>
      <div className={`p-3 rounded-xl ${bgClass} ${colorClass} group-hover:scale-110 transition-transform`}>
        <Icon className="text-2xl" />
      </div>
    </div>
    <div className="mt-4 flex items-center text-sm">
      <span className={trend.startsWith('+') ? 'text-green-600 font-medium' : trend.startsWith('-') ? 'text-red-600 font-medium' : 'text-gray-500 font-medium'}>
        {trend}
      </span>
      <span className="text-gray-400 ml-2">vs yesterday</span>
    </div>
  </div>
);

export default function SyncSummaryCards() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 mb-6">
      <Card 
        title="Total Syncs" 
        value="4,821" 
        icon={MdSync} 
        trend="+14%" 
        colorClass="text-blue-600" 
        bgClass="bg-blue-50" 
      />
      <Card 
        title="Successful" 
        value="4,215" 
        icon={MdCheckCircle} 
        trend="+18%" 
        colorClass="text-green-600" 
        bgClass="bg-green-50" 
      />
      <Card 
        title="Failed Syncs" 
        value="213" 
        icon={MdError} 
        trend="-5%" 
        colorClass="text-red-600" 
        bgClass="bg-red-50" 
      />
      <Card 
        title="Offline Devices" 
        value="12" 
        icon={MdWifiOff} 
        trend="-2%" 
        colorClass="text-orange-600" 
        bgClass="bg-orange-50" 
      />
      <Card 
        title="Avg Sync Time" 
        value="1.2s" 
        icon={MdTimer} 
        trend="-0.1s" 
        colorClass="text-purple-600" 
        bgClass="bg-purple-50" 
      />
      <Card 
        title="Last Sync" 
        value="Just now" 
        icon={MdHistory} 
        trend="0 fails" 
        colorClass="text-emerald-600" 
        bgClass="bg-emerald-50" 
      />
    </div>
  );
}
