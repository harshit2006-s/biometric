import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { MdClose, MdPhotoCamera } from 'react-icons/md';
import FormInput from '../device/FormInput';
import FormSelect from '../device/FormSelect';

export default function EmployeeModal({ isOpen, onClose, employee, onSave }) {
  const isEditMode = !!employee;
  const { register, handleSubmit, reset, formState: { errors } } = useForm();
  const [photoPreview, setPhotoPreview] = useState(null);

  useEffect(() => {
    if (isOpen) {
      if (isEditMode) {
        reset({
          name: employee.name,
          employeeId: employee.employeeId,
          department: employee.department,
          designation: employee.designation,
          email: employee.email,
          mobile: employee.mobile,
          address: employee.address,
          cardNumber: employee.cardNumber,
          device: employee.device,
          status: employee.status,
        });
        setPhotoPreview(employee.photo);
      } else {
        reset({
          name: '',
          employeeId: '',
          department: '',
          designation: '',
          email: '',
          mobile: '',
          address: '',
          cardNumber: '',
          device: '',
          status: 'Active',
        });
        setPhotoPreview(null);
      }
    }
  }, [isOpen, isEditMode, employee, reset]);

  if (!isOpen) return null;

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Create a local blob URL for preview
      const objectUrl = URL.createObjectURL(file);
      setPhotoPreview(objectUrl);
    }
  };

  const onSubmit = (data) => {
    const finalData = {
      ...data,
      photo: photoPreview || `https://ui-avatars.com/api/?name=${data.name.replace(' ', '+')}&background=random`,
      id: isEditMode ? employee.id : Date.now().toString(),
      lastAttendance: isEditMode ? employee.lastAttendance : 'N/A',
      fingerprintCount: isEditMode ? employee.fingerprintCount : 0,
      faceRegistered: isEditMode ? employee.faceRegistered : false,
      joiningDate: isEditMode ? employee.joiningDate : new Date().toLocaleDateString(),
    };
    onSave(finalData);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity" onClick={onClose} />
      
      <div className="relative bg-white rounded-2xl shadow-xl w-full max-w-3xl max-h-[90vh] flex flex-col overflow-hidden animate-in fade-in zoom-in duration-200">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 bg-gray-50/50">
          <h2 className="text-xl font-bold text-gray-800">{isEditMode ? 'Edit Employee' : 'Add New Employee'}</h2>
          <button onClick={onClose} className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-colors">
            <MdClose className="text-2xl" />
          </button>
        </div>
        
        <div className="flex-1 overflow-y-auto p-6">
          <form id="employee-form" onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            
            {/* Photo Upload Area */}
            <div className="flex flex-col items-center mb-8">
              <div className="relative group cursor-pointer">
                <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-dashed border-gray-300 bg-gray-50 flex items-center justify-center group-hover:border-primary transition-colors">
                  {photoPreview ? (
                    <img src={photoPreview} alt="Preview" className="w-full h-full object-cover" />
                  ) : (
                    <MdPhotoCamera className="text-3xl text-gray-400 group-hover:text-primary transition-colors" />
                  )}
                </div>
                <div className="absolute inset-0 bg-black/50 rounded-full opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                  <span className="text-white text-xs font-medium">Upload</span>
                </div>
                <input 
                  type="file" 
                  accept="image/*" 
                  className="absolute inset-0 opacity-0 cursor-pointer"
                  onChange={handlePhotoChange}
                />
              </div>
              <p className="text-xs text-gray-500 mt-2">Recommended: 256x256px</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FormInput 
                label="Full Name"
                placeholder="John Doe"
                error={errors.name}
                registration={register('name', { required: 'Name is required' })}
              />
              <FormInput 
                label="Employee ID"
                placeholder="EMP-XXXX"
                error={errors.employeeId}
                registration={register('employeeId', { required: 'Employee ID is required' })}
              />
              <FormSelect 
                label="Department"
                options={[
                  { label: 'Engineering', value: 'Engineering' },
                  { label: 'Human Resources', value: 'Human Resources' },
                  { label: 'Marketing', value: 'Marketing' },
                  { label: 'Sales', value: 'Sales' },
                  { label: 'Finance', value: 'Finance' },
                  { label: 'Operations', value: 'Operations' },
                  { label: 'IT Support', value: 'IT Support' },
                  { label: 'Management', value: 'Management' },
                ]}
                error={errors.department}
                registration={register('department', { required: 'Department is required' })}
              />
              <FormInput 
                label="Designation"
                placeholder="e.g. Software Engineer"
                error={errors.designation}
                registration={register('designation', { required: 'Designation is required' })}
              />
              <FormInput 
                label="Email Address"
                placeholder="john.doe@example.com"
                type="email"
                error={errors.email}
                registration={register('email', { required: 'Email is required' })}
              />
              <FormInput 
                label="Mobile Number"
                placeholder="+1 (555) 000-0000"
                error={errors.mobile}
                registration={register('mobile', { required: 'Mobile is required' })}
              />
              <FormInput 
                label="Card Number"
                placeholder="CARD-XXXXXX"
                error={errors.cardNumber}
                registration={register('cardNumber', { required: 'Card Number is required' })}
              />
              <FormSelect 
                label="Assign Device"
                options={[
                  { label: 'Main Gate Device', value: 'Main Gate Device' },
                  { label: 'Reception Device', value: 'Reception Device' },
                  { label: 'Factory Device', value: 'Factory Device' },
                  { label: 'Warehouse Device', value: 'Warehouse Device' },
                  { label: 'Floor 2 Device', value: 'Floor 2 Device' },
                ]}
                error={errors.device}
                registration={register('device', { required: 'Device assignment is required' })}
              />
              <div className="md:col-span-2">
                <FormInput 
                  label="Address"
                  placeholder="123 Street Name, City, State, Zip"
                  error={errors.address}
                  registration={register('address', { required: 'Address is required' })}
                />
              </div>
              <FormSelect 
                label="Status"
                options={[
                  { label: 'Active', value: 'Active' },
                  { label: 'Inactive', value: 'Inactive' },
                  { label: 'Suspended', value: 'Suspended' },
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
            form="employee-form"
            className="px-6 py-2 bg-primary hover:bg-blue-700 text-white font-medium rounded-xl transition-colors shadow-sm shadow-primary/30"
          >
            {isEditMode ? 'Save Changes' : 'Add Employee'}
          </button>
        </div>
      </div>
    </div>
  );
}
