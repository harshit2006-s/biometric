import { useState } from 'react';
import { MdRefresh } from 'react-icons/md';
import { AiOutlineLoading3Quarters } from 'react-icons/ai';

export default function RetryButton({ syncId, onRetryResult }) {
  const [isRetrying, setIsRetrying] = useState(false);

  const handleRetry = () => {
    setIsRetrying(true);
    
    setTimeout(() => {
      const outcomes = ['Success', 'Failed', 'Offline', 'Timeout'];
      // Bias slightly towards Success on retry
      const rand = Math.random();
      const status = rand > 0.4 ? 'Success' : outcomes[Math.floor(Math.random() * outcomes.length)];
      
      const hasError = status !== 'Success';
      const errors = ['Connection Timeout', 'Connection Refused', 'Device Offline', 'Invalid Response Payload'];
      const errorMessage = hasError ? errors[Math.floor(Math.random() * errors.length)] : null;
      
      onRetryResult(syncId, {
        status,
        errorMessage,
        duration: `${(Math.floor(200 + Math.random() * 2000) / 1000).toFixed(1)}s`,
        finishedAt: new Date().toLocaleString(),
        recordsPulled: status === 'Success' ? Math.floor(Math.random() * 20) : 0,
        recordsInserted: status === 'Success' ? Math.floor(Math.random() * 20) : 0,
      });
      setIsRetrying(false);
    }, 2000);
  };

  return (
    <button 
      onClick={handleRetry}
      disabled={isRetrying}
      className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors group relative disabled:opacity-50 disabled:hover:bg-transparent"
    >
      {isRetrying ? (
        <AiOutlineLoading3Quarters className="text-lg animate-spin" />
      ) : (
        <MdRefresh className="text-lg" />
      )}
      <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-gray-800 text-white text-xs rounded opacity-0 pointer-events-none group-hover:opacity-100 whitespace-nowrap transition-opacity z-10">
        Retry Sync
      </div>
    </button>
  );
}
