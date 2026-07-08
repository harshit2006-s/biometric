import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import toast, { Toaster } from 'react-hot-toast';

import SettingsSidebar from '../components/settings/SettingsSidebar';
import SaveBar from '../components/settings/SaveBar';
import GeneralSettings from '../components/settings/GeneralSettings';
import CompanySettings from '../components/settings/CompanySettings';
import DeviceSettings from '../components/settings/DeviceSettings';
import NotificationSettings from '../components/settings/NotificationSettings';
import AppearanceSettings from '../components/settings/AppearanceSettings';
import ImportExport from '../components/settings/ImportExport';
import BackupSettings from '../components/settings/BackupSettings';
import AboutSection from '../components/settings/AboutSection';

const INITIAL_CONFIG = {
  general: {
    appName: 'BioTrack',
    language: 'English',
    timezone: 'UTC',
    dateFormat: 'DD/MM/YYYY',
    timeFormat: '12h',
    autoRefresh: '5'
  },
  company: {
    name: 'ABC Industries',
    gst: '29GGGGG1314R9Z6',
    email: 'admin@abcindustries.com',
    phone: '+1 234 567 8900',
    website: 'https://abcindustries.com',
    address: '123 Tech Park',
    city: 'San Francisco',
    state: 'CA',
    country: 'USA',
    postalCode: '94105',
    logo: null
  },
  device: {
    defaultPort: '4370',
    timeout: '5000',
    syncInterval: '15',
    retryAttempts: '3',
    autoSync: true,
    duplicateDetection: true,
    offlineDetection: true
  },
  notifications: {
    desktop: true,
    email: true,
    sound: true,
    notifyFailedSync: true,
    notifyOffline: true,
    notifySuccessSync: false,
    dailyReport: true,
    weeklyReport: true
  },
  appearance: {
    theme: 'system',
    accentColor: 'blue',
    compactSidebar: false,
    roundedCards: true,
    animations: true
  }
};

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState('general');
  const [config, setConfig] = useState(INITIAL_CONFIG);
  const [savedConfig, setSavedConfig] = useState(INITIAL_CONFIG);
  const [isSaving, setIsSaving] = useState(false);

  const isDirty = JSON.stringify(config) !== JSON.stringify(savedConfig);

  const handleConfigChange = (section, newSectionData) => {
    setConfig(prev => ({
      ...prev,
      [section]: newSectionData
    }));
  };

  const handleSave = () => {
    setIsSaving(true);
    setTimeout(() => {
      setSavedConfig(config);
      setIsSaving(false);
      toast.success('Settings saved successfully');
    }, 1000);
  };

  const handleDiscard = () => {
    if (window.confirm('Are you sure you want to discard your unsaved changes?')) {
      setConfig(savedConfig);
      toast.error('Changes discarded');
    }
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'general':
        return <GeneralSettings config={config} onChange={handleConfigChange} />;
      case 'company':
        return <CompanySettings config={config} onChange={handleConfigChange} />;
      case 'device':
        return <DeviceSettings config={config} onChange={handleConfigChange} />;
      case 'notifications':
        return <NotificationSettings config={config} onChange={handleConfigChange} />;
      case 'appearance':
        return <AppearanceSettings config={config} onChange={handleConfigChange} />;
      case 'import-export':
        return <ImportExport />;
      case 'backup':
        return <BackupSettings />;
      case 'about':
        return <AboutSection />;
      default:
        return null;
    }
  };

  return (
    <div className="flex flex-col h-full w-full relative pb-20">
      <Toaster position="top-right" />
      
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-800">Settings</h1>
        <p className="text-gray-500 mt-1">Manage your platform preferences and configuration.</p>
      </div>

      <div className="flex flex-col md:flex-row gap-8 flex-1 items-start">
        <SettingsSidebar activeTab={activeTab} onTabChange={setActiveTab} />
        
        <div className="flex-1 w-full max-w-4xl relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              {renderContent()}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <SaveBar 
        isDirty={isDirty} 
        isSaving={isSaving} 
        onSave={handleSave} 
        onDiscard={handleDiscard} 
      />
    </div>
  );
}
