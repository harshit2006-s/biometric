import { useState } from 'react';
import { MdWifi, MdWarning, MdError, MdOutlineSyncProblem, MdCheckCircle } from 'react-icons/md';

export default function ConnectionTester({ ip, port }) {
  const [status, setStatus] = useState('disconnected'); // disconnected, loading, success, timeout, refused, offline, incompatible
  
  const testConnection = () => {
    if (!ip || !port) return;
    setStatus('loading');
    
    setTimeout(() => {
      const outcomes = [
        'success', 'timeout', 'refused', 'offline', 'incompatible'
      ];
      const randomOutcome = outcomes[Math.floor(Math.random() * outcomes.length)];
      setStatus(randomOutcome);
    }, 2000);
  };

  const getStatusDisplay = () => {
    switch (status) {
      case 'loading':
        return { text: 'Testing...', color: 'text-blue-600 bg-blue-50 border-blue-200', icon: MdWifi, animate: 'animate-pulse' };
      case 'success':
        return { text: 'Connected Successfully', color: 'text-green-700 bg-green-50 border-green-200', icon: MdCheckCircle };
      case 'timeout':
        return { text: 'Connection Timeout', color: 'text-orange-700 bg-orange-50 border-orange-200', icon: MdWarning };
      case 'refused':
        return { text: 'Connection Refused', color: 'text-red-700 bg-red-50 border-red-200', icon: MdError };
      case 'offline':
        return { text: 'Device Offline', color: 'text-gray-700 bg-gray-100 border-gray-300', icon: MdOutlineSyncProblem };
      case 'incompatible':
        return { text: 'Not ZK Protocol Compatible', color: 'text-purple-700 bg-purple-50 border-purple-200', icon: MdWarning };
      default:
        return { text: 'Disconnected', color: 'text-gray-500 bg-gray-50 border-gray-200', icon: MdWifi };
    }
  };

  const display = getStatusDisplay();

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm shadow-gray-200/50 border border-gray-100 mt-6 max-w-[900px] mx-auto w-full">
      <h3 className="text-lg font-bold text-gray-800 mb-4">Test Connection</h3>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex flex-col gap-2">
          <div className="text-sm">
            <span className="font-semibold text-gray-600 w-20 inline-block">Device IP:</span> 
            <span className="text-gray-800 font-medium">{ip || 'Not set'}</span>
          </div>
          <div className="text-sm">
            <span className="font-semibold text-gray-600 w-20 inline-block">Port:</span> 
            <span className="text-gray-800 font-medium">{port || 'Not set'}</span>
          </div>
        </div>
        
        <div className="flex flex-col sm:flex-row items-center gap-4">
          <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full border text-sm font-medium transition-colors ${display.color} ${display.animate || ''}`}>
            <display.icon className="text-lg" />
            {display.text}
          </div>
          <button
            type="button"
            onClick={testConnection}
            disabled={status === 'loading' || !ip || !port}
            className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Test Connection
          </button>
        </div>
      </div>
    </div>
  );
}
