import DeviceForm from '../components/device/DeviceForm';

export default function AddDevicePage() {
  return (
    <div className="flex flex-col h-full w-full max-w-[900px] mx-auto pb-10">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-800">Add New Device</h1>
        <p className="text-gray-500 mt-2">
          Register a biometric attendance device to start syncing employee attendance.
        </p>
      </div>
      
      <DeviceForm />
    </div>
  );
}
