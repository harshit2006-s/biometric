import SettingsCard from './SettingsCard';
import { MdFingerprint, MdCode, MdMenuBook } from 'react-icons/md';
import { FaGithub } from 'react-icons/fa';

export default function AboutSection() {
  return (
    <div className="space-y-6">
      <SettingsCard title="Application Info">
        <div className="flex flex-col items-center justify-center py-8 border-b border-gray-100 mb-8">
          <div className="w-20 h-20 bg-primary/10 text-primary rounded-3xl flex items-center justify-center mb-4">
            <MdFingerprint className="text-5xl" />
          </div>
          <h2 className="text-2xl font-black tracking-tight text-gray-900">BioTrack EMS</h2>
          <p className="text-gray-500 mt-1">Enterprise Biometric Management</p>
          <div className="mt-4 px-3 py-1 bg-gray-100 text-gray-600 text-xs font-bold rounded-full">
            Version 2.4.0 (Stable)
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6">
          <div className="flex justify-between items-center py-2 border-b border-gray-50">
            <span className="text-sm text-gray-500">Developer</span>
            <span className="text-sm font-medium text-gray-800">Mabicons Technologies</span>
          </div>
          <div className="flex justify-between items-center py-2 border-b border-gray-50">
            <span className="text-sm text-gray-500">License</span>
            <span className="text-sm font-medium text-gray-800">Commercial SaaS</span>
          </div>
          <div className="flex justify-between items-center py-2 border-b border-gray-50">
            <span className="text-sm text-gray-500">React Version</span>
            <span className="text-sm font-medium text-gray-800 flex items-center gap-2"><MdCode className="text-blue-500" /> 19.0.0</span>
          </div>
          <div className="flex justify-between items-center py-2 border-b border-gray-50">
            <span className="text-sm text-gray-500">Environment</span>
            <span className="text-sm font-medium text-gray-800">Vite / Node</span>
          </div>
          <div className="flex justify-between items-center py-2 border-b border-gray-50">
            <span className="text-sm text-gray-500">Last Update</span>
            <span className="text-sm font-medium text-gray-800">July 8, 2026</span>
          </div>
          <div className="flex justify-between items-center py-2 border-b border-gray-50">
            <span className="text-sm text-gray-500">Support ID</span>
            <span className="text-sm font-mono text-gray-800">BT-9428-A1</span>
          </div>
        </div>

        <div className="mt-8 flex flex-col sm:flex-row items-center gap-4 justify-center">
          <button className="flex items-center gap-2 px-6 py-2.5 bg-gray-900 hover:bg-gray-800 text-white font-medium rounded-xl transition-colors text-sm w-full sm:w-auto justify-center">
            <FaGithub className="text-lg" />
            View Source
          </button>
          <button className="flex items-center gap-2 px-6 py-2.5 bg-white border border-gray-200 hover:bg-gray-50 text-gray-700 font-medium rounded-xl transition-colors text-sm w-full sm:w-auto justify-center">
            <MdMenuBook className="text-lg text-primary" />
            Documentation
          </button>
        </div>
      </SettingsCard>
    </div>
  );
}
