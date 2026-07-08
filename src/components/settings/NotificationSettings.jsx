import SettingsCard from './SettingsCard';
import ToggleSwitch from './ToggleSwitch';

export default function NotificationSettings({ config, onChange }) {
  const handleChange = (field, value) => {
    onChange('notifications', { ...config.notifications, [field]: value });
  };

  const ToggleRow = ({ label, description, field }) => (
    <div className="flex items-center justify-between">
      <div>
        <p className="text-sm font-medium text-gray-800">{label}</p>
        <p className="text-xs text-gray-500 mt-0.5">{description}</p>
      </div>
      <ToggleSwitch 
        enabled={config.notifications[field]} 
        onChange={(val) => handleChange(field, val)} 
      />
    </div>
  );

  return (
    <div className="space-y-6">
      <SettingsCard 
        title="Delivery Channels" 
        description="Choose where you want to receive alerts."
      >
        <div className="space-y-6">
          <ToggleRow 
            label="Desktop Notifications" 
            description="Receive browser push notifications." 
            field="desktop" 
          />
          <ToggleRow 
            label="Email Notifications" 
            description="Receive alerts at the primary company email." 
            field="email" 
          />
          <ToggleRow 
            label="Sound Alerts" 
            description="Play a subtle chime for critical events." 
            field="sound" 
          />
        </div>
      </SettingsCard>

      <SettingsCard 
        title="Event Triggers" 
        description="Select which events trigger a notification."
      >
        <div className="space-y-6">
          <ToggleRow 
            label="Failed Synchronization" 
            description="Notify when a device fails to sync logs." 
            field="notifyFailedSync" 
          />
          <ToggleRow 
            label="Offline Device" 
            description="Notify when a device becomes unreachable." 
            field="notifyOffline" 
          />
          <ToggleRow 
            label="Successful Synchronization" 
            description="Notify on every successful sync (High volume)." 
            field="notifySuccessSync" 
          />
        </div>
      </SettingsCard>

      <SettingsCard 
        title="Scheduled Reports" 
        description="Automated attendance digests."
      >
        <div className="space-y-6">
          <ToggleRow 
            label="Daily Digest" 
            description="Receive a summary of attendance at 6 PM daily." 
            field="dailyReport" 
          />
          <ToggleRow 
            label="Weekly Report" 
            description="Receive a comprehensive report every Friday." 
            field="weeklyReport" 
          />
        </div>
      </SettingsCard>
    </div>
  );
}
