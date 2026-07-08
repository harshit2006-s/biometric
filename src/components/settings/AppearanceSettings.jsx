import SettingsCard from './SettingsCard';
import ToggleSwitch from './ToggleSwitch';
import { MdDesktopWindows, MdDarkMode, MdLightMode } from 'react-icons/md';

export default function AppearanceSettings({ config, onChange }) {
  const handleChange = (field, value) => {
    onChange('appearance', { ...config.appearance, [field]: value });
  };

  const themes = [
    { id: 'light', label: 'Light', icon: MdLightMode },
    { id: 'dark', label: 'Dark', icon: MdDarkMode },
    { id: 'system', label: 'System', icon: MdDesktopWindows }
  ];

  const colors = [
    { id: 'blue', color: 'bg-blue-600' },
    { id: 'green', color: 'bg-green-600' },
    { id: 'purple', color: 'bg-purple-600' },
    { id: 'orange', color: 'bg-orange-600' },
    { id: 'red', color: 'bg-red-600' }
  ];

  return (
    <div className="space-y-6">
      <SettingsCard 
        title="Theme Preferences" 
        description="Customize the visual appearance of your dashboard."
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          {themes.map(t => {
            const Icon = t.icon;
            const isActive = config.appearance.theme === t.id;
            return (
              <button
                key={t.id}
                onClick={() => handleChange('theme', t.id)}
                className={`flex flex-col items-center gap-3 p-4 rounded-xl border-2 transition-all ${
                  isActive ? 'border-primary bg-primary/5' : 'border-gray-200 hover:border-primary/50 bg-white'
                }`}
              >
                <Icon className={`text-3xl ${isActive ? 'text-primary' : 'text-gray-400'}`} />
                <span className={`text-sm font-medium ${isActive ? 'text-primary' : 'text-gray-700'}`}>{t.label}</span>
              </button>
            )
          })}
        </div>

        <div className="mb-8">
          <label className="block text-sm font-medium text-gray-700 mb-4">Accent Color</label>
          <div className="flex gap-4">
            {colors.map(c => (
              <button
                key={c.id}
                onClick={() => handleChange('accentColor', c.id)}
                className={`w-10 h-10 rounded-full ${c.color} flex items-center justify-center transition-transform ${
                  config.appearance.accentColor === c.id ? 'ring-4 ring-offset-2 ring-gray-300 scale-110' : 'hover:scale-110'
                }`}
              >
                {config.appearance.accentColor === c.id && (
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                )}
              </button>
            ))}
          </div>
        </div>

      </SettingsCard>

      <SettingsCard 
        title="Interface Elements" 
        description="Fine-tune how UI components are rendered."
      >
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-800">Compact Sidebar</p>
              <p className="text-xs text-gray-500 mt-0.5">Use a slimmer navigation rail to maximize screen real estate.</p>
            </div>
            <ToggleSwitch 
              enabled={config.appearance.compactSidebar} 
              onChange={(val) => handleChange('compactSidebar', val)} 
            />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-800">Rounded Cards</p>
              <p className="text-xs text-gray-500 mt-0.5">Enable modern heavily rounded corners on all containers.</p>
            </div>
            <ToggleSwitch 
              enabled={config.appearance.roundedCards} 
              onChange={(val) => handleChange('roundedCards', val)} 
            />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-800">UI Animations</p>
              <p className="text-xs text-gray-500 mt-0.5">Enable smooth page transitions and hover effects.</p>
            </div>
            <ToggleSwitch 
              enabled={config.appearance.animations} 
              onChange={(val) => handleChange('animations', val)} 
            />
          </div>
        </div>
      </SettingsCard>
    </div>
  );
}
