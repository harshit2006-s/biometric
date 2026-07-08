import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { 
  MdBusiness, 
  MdImportantDevices, 
  MdWifi, 
  MdSettingsEthernet, 
  MdOutlineQrCode, 
  MdLocationOn,
  MdSave
} from 'react-icons/md';
import { AiOutlineLoading3Quarters } from 'react-icons/ai';

import FormInput from './FormInput';
import FormSelect from './FormSelect';
import FormTextarea from './FormTextarea';
import ConnectionTester from './ConnectionTester';
import SuccessModal from './SuccessModal';

export default function DeviceForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const { register, handleSubmit, watch, formState: { errors }, reset } = useForm({
    defaultValues: {
      port: 4370
    }
  });

  const watchIp = watch('ipAddress');
  const watchPort = watch('port');

  const onSubmit = () => {
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setShowSuccess(true);
    }, 1500);
  };

  const handleCloseModal = () => {
    setShowSuccess(false);
    reset(); // Clear form for adding another device
  };

  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)} className="bg-white rounded-2xl p-6 shadow-sm shadow-gray-200/50 border border-gray-100 max-w-[900px] mx-auto w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <FormSelect 
            label="Company Name"
            icon={MdBusiness}
            options={[
              { label: 'ABC Industries', value: 'ABC Industries' },
              { label: 'XYZ Technologies', value: 'XYZ Technologies' },
              { label: 'Sunrise Pvt Ltd', value: 'Sunrise Pvt Ltd' },
              { label: 'TechNova', value: 'TechNova' },
            ]}
            error={errors.companyName}
            registration={register('companyName', { required: 'Company Name is required' })}
          />

          <FormInput 
            label="Device Name"
            placeholder="Main Gate Device"
            icon={MdImportantDevices}
            error={errors.deviceName}
            registration={register('deviceName', { required: 'Device Name is required' })}
          />

          <FormSelect 
            label="Device Model"
            icon={MdImportantDevices}
            options={[
              { label: 'ZKTeco K40', value: 'ZKTeco K40' },
              { label: 'ZKTeco MB20', value: 'ZKTeco MB20' },
              { label: 'eSSL X990', value: 'eSSL X990' },
              { label: 'Realtime T52', value: 'Realtime T52' },
              { label: 'Morx Pro', value: 'Morx Pro' },
              { label: 'Other', value: 'Other' },
            ]}
            error={errors.deviceModel}
            registration={register('deviceModel', { required: 'Device Model is required' })}
          />

          <FormInput 
            label="Device IP Address"
            placeholder="192.168.1.201"
            icon={MdWifi}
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
            icon={MdSettingsEthernet}
            error={errors.port}
            registration={register('port', { 
              required: 'Port is required',
              min: { value: 1, message: 'Minimum port is 1' },
              max: { value: 65535, message: 'Maximum port is 65535' }
            })}
          />

          <FormInput 
            label="Serial Number"
            placeholder="SN-XXXXXX"
            icon={MdOutlineQrCode}
            error={errors.serialNumber}
            registration={register('serialNumber', { required: 'Serial Number is required' })}
          />

          <div className="md:col-span-2">
            <FormSelect 
              label="Installation Location"
              icon={MdLocationOn}
              options={[
                { label: 'Main Gate', value: 'Main Gate' },
                { label: 'Reception', value: 'Reception' },
                { label: 'Factory', value: 'Factory' },
                { label: 'Warehouse', value: 'Warehouse' },
                { label: 'Floor 2', value: 'Floor 2' },
              ]}
              error={errors.location}
              registration={register('location', { required: 'Installation Location is required' })}
            />
          </div>

          <div className="md:col-span-2">
            <FormTextarea 
              label="Device Description (Optional)"
              placeholder="Enter any additional details about this device..."
              error={errors.description}
              registration={register('description')}
            />
          </div>
        </div>

        <div className="mt-8 flex items-center justify-end gap-4 pt-6 border-t border-gray-100">
          <button 
            type="button" 
            onClick={() => reset()}
            className="px-6 py-2.5 text-gray-600 font-medium hover:bg-gray-100 rounded-xl transition-colors"
          >
            Cancel
          </button>
          <button 
            type="submit" 
            disabled={isSubmitting}
            className="flex items-center gap-2 px-6 py-2.5 bg-primary hover:bg-blue-700 text-white font-medium rounded-xl transition-colors shadow-sm shadow-primary/30 disabled:opacity-70 disabled:cursor-not-allowed min-w-[150px] justify-center"
          >
            {isSubmitting ? (
              <AiOutlineLoading3Quarters className="animate-spin text-lg" />
            ) : (
              <MdSave className="text-lg" />
            )}
            {isSubmitting ? 'Saving...' : 'Save Device'}
          </button>
        </div>
      </form>

      <ConnectionTester ip={watchIp} port={watchPort} />
      
      <SuccessModal isOpen={showSuccess} onClose={handleCloseModal} />
    </>
  );
}
