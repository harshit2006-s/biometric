import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { MdClose } from 'react-icons/md';
import FormInput from './FormInput';
import FormSelect from './FormSelect';

export default function EditDeviceModal({ isOpen, onClose, device, onSave }) {
  const { register, handleSubmit, reset, formState: { errors } } = useForm();

  useEffect(() => {
    if (device && isOpen) {
      reset({
        deviceName: device.deviceName,
        company: device.company,
        ipAddress: device.ipAddress,
        port: device.port,
        location: device.location,
        status: device.status,
      });
    }
  }, [device, isOpen, reset]);

  if (!isOpen || !device) return null;

  const onSubmit = (data) => {
    onSave({ ...device, ...data });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity" onClick={onClose} />
      
      <div className="relative bg-white rounded-2xl shadow-xl w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden animate-in fade-in zoom-in duration-200">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 bg-gray-50/50">
          <h2 className="text-xl font-bold text-gray-800">Edit Device</h2>
          <button onClick={onClose} className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-colors">
            <MdClose className="text-2xl" />
          </button>
        </div>
        
        <div className="flex-1 overflow-y-auto p-6">
          <form id="edit-device-form" onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FormInput 
                label="Device Name"
                placeholder="Main Gate Device"
                error={errors.deviceName}
                registration={register('deviceName', { required: 'Device Name is required' })}
              />
              <FormSelect 
                label="Company Name"
                options={[
                  { label: 'ABC Industries', value: 'ABC Industries' },
                  { label: 'XYZ Technologies', value: 'XYZ Technologies' },
                  { label: 'Sunrise Pvt Ltd', value: 'Sunrise Pvt Ltd' },
                  { label: 'TechNova', value: 'TechNova' },
                  { label: 'Global Corp', value: 'Global Corp' },
                ]}
                error={errors.company}
                registration={register('company', { required: 'Company is required' })}
              />
              <FormInput 
                label="Device IP Address"
                placeholder="192.168.1.201"
                error={errors.ipAddress}
                registration={register('ipAddress', { 
                  required: 'IP Address is required',
                  pattern: {
                    value: /^(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$/,
                    message: 'Enter a valid IPv4 address'
                  }
                })}
              />
              <FormInput 
                label="Device Port"
                type="number"
                error={errors.port}
                registration={register('port', { 
                  required: 'Port is required',
                  min: { value: 1, message: 'Minimum port is 1' },
                  max: { value: 65535, message: 'Maximum port is 65535' }
                })}
              />
              <FormSelect 
                label="Installation Location"
                options={[
                  { label: 'Main Gate', value: 'Main Gate' },
                  { label: 'Reception', value: 'Reception' },
                  { label: 'Factory', value: 'Factory' },
                  { label: 'Warehouse', value: 'Warehouse' },
                  { label: 'Floor 2', value: 'Floor 2' },
                ]}
                error={errors.location}
                registration={register('location', { required: 'Location is required' })}
              />
              <FormSelect 
                label="Status"
                options={[
                  { label: 'Online', value: 'Online' },
                  { label: 'Offline', value: 'Offline' },
                  { label: 'Maintenance', value: 'Maintenance' },
                  { label: 'Error', value: 'Error' },
                ]}
                error={errors.status}
                registration={register('status', { required: 'Status is required' })}
              />
            </div>
          </form>
        </div>

        <div className="px-6 py-4 border-t border-gray-100 bg-gray-50 flex items-center justify-end gap-3">
          <button 
            type="button" 
            onClick={onClose}
            className="px-5 py-2 text-gray-600 font-medium hover:bg-gray-200 bg-gray-100 rounded-xl transition-colors"
          >
            Cancel
          </button>
          <button 
            type="submit" 
            form="edit-device-form"
            className="px-6 py-2 bg-primary hover:bg-blue-700 text-white font-medium rounded-xl transition-colors shadow-sm shadow-primary/30"
          >
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
}
