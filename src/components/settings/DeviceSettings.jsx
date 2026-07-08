import SettingsCard from './SettingsCard';
import ToggleSwitch from './ToggleSwitch';

export default function DeviceSettings({ config, onChange }) {
  const handleChange = (field, value) => {
    onChange('device', { ...config.device, [field]: value });
  };

  return (
    <div className="space-y-6">
      <SettingsCard 
        title="Connection Defaults" 
        description="Global parameters for biometric device communication."
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Default Device Port</label>
            <input 
              type="number" 
              value={config.device.defaultPort}
              onChange={(e) => handleChange('defaultPort', e.target.value)}
              className="w-full px-4 py-2 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm"
            />
            <p className="text-xs text-gray-400 mt-1">Usually 4370 for ZKTeco devices.</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Connection Timeout (ms)</label>
            <input 
              type="number" 
              value={config.device.timeout}
              onChange={(e) => handleChange('timeout', e.target.value)}
              className="w-full px-4 py-2 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Sync Interval (Minutes)</label>
            <input 
              type="number" 
              value={config.device.syncInterval}
              onChange={(e) => handleChange('syncInterval', e.target.value)}
              className="w-full px-4 py-2 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Retry Attempts</label>
            <input 
              type="number" 
              value={config.device.retryAttempts}
              onChange={(e) => handleChange('retryAttempts', e.target.value)}
              className="w-full px-4 py-2 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm"
            />
          </div>
        </div>
      </SettingsCard>

      <SettingsCard 
        title="Sync Policies" 
        description="Configure how data is processed during synchronization."
      >
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-800">Auto Sync Enabled</p>
              <p className="text-xs text-gray-500 mt-0.5">Automatically pull logs at the configured interval.</p>
            </div>
            <ToggleSwitch 
              enabled={config.device.autoSync} 
              onChange={(val) => handleChange('autoSync', val)} 
            />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-800">Duplicate Detection</p>
              <p className="text-xs text-gray-500 mt-0.5">Prevent identical punches from being inserted.</p>
            </div>
            <ToggleSwitch 
              enabled={config.device.duplicateDetection} 
              onChange={(val) => handleChange('duplicateDetection', val)} 
            />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-800">Offline Detection</p>
              <p className="text-xs text-gray-500 mt-0.5">Ping devices periodically to check health status.</p>
            </div>
            <ToggleSwitch 
              enabled={config.device.offlineDetection} 
              onChange={(val) => handleChange('offlineDetection', val)} 
            />
          </div>
        </div>
      </SettingsCard>
    </div>
  );
}
