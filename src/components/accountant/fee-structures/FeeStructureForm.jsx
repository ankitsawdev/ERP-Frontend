// import React, { useState } from 'react';

// const FeeStructureForm = ({ initialData, onSubmit, onCancel }) => {
//   const [formData, setFormData] = useState({
//     department: initialData?.department || '',
//     program: initialData?.program || '',
//     session: initialData?.session || '',
//     totalFee: initialData?.totalFee || '',
//     semesterFee: initialData?.semesterFee || ''
//   });

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData(prev => ({ ...prev, [name]: value }));
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     onSubmit(formData);
//   };

//   return (
//     <form onSubmit={handleSubmit} className="space-y-4">
//       <div>
//         <label className="block text-sm font-medium text-gray-700 mb-2">Department *</label>
//         <input
//           type="text"
//           name="department"
//           value={formData.department}
//           onChange={handleChange}
//           required
//           className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//         />
//       </div>
//       <div>
//         <label className="block text-sm font-medium text-gray-700 mb-2">Program *</label>
//         <input
//           type="text"
//           name="program"
//           value={formData.program}
//           onChange={handleChange}
//           required
//           className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//         />
//       </div>
//       <div>
//         <label className="block text-sm font-medium text-gray-700 mb-2">Session *</label>
//         <input
//           type="text"
//           name="session"
//           value={formData.session}
//           onChange={handleChange}
//           required
//           className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//         />
//       </div>
//       <div className="grid grid-cols-2 gap-4">
//         <div>
//           <label className="block text-sm font-medium text-gray-700 mb-2">Total Fee (₹) *</label>
//           <input
//             type="number"
//             name="totalFee"
//             value={formData.totalFee}
//             onChange={handleChange}
//             required
//             min="0"
//             step="1"
//             className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//           />
//         </div>
//         <div>
//           <label className="block text-sm font-medium text-gray-700 mb-2">Semester Fee (₹) *</label>
//           <input
//             type="number"
//             name="semesterFee"
//             value={formData.semesterFee}
//             onChange={handleChange}
//             required
//             min="0"
//             step="1"
//             className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//           />
//         </div>
//       </div>
//       <div className="flex justify-end space-x-3 pt-4">
//         <button type="button" onClick={onCancel} className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50">Cancel</button>
//         <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">{initialData ? 'Update' : 'Create'}</button>
//       </div>
//     </form>
//   );
// };

// export default FeeStructureForm;


import React, { useState } from 'react';
import {
  BuildingOfficeIcon,
  AcademicCapIcon,
  CalendarIcon,
  CurrencyRupeeIcon,
  BanknotesIcon,
  CheckIcon
} from '@heroicons/react/24/outline';

const FeeStructureForm = ({ initialData, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    department: initialData?.department || '',
    program: initialData?.program || '',
    session: initialData?.session || '',
    totalFee: initialData?.totalFee || '',
    semesterFee: initialData?.semesterFee || ''
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.department.trim()) newErrors.department = 'Department is required';
    if (!formData.program.trim()) newErrors.program = 'Program is required';
    if (!formData.session.trim()) newErrors.session = 'Session is required';
    if (!formData.totalFee) newErrors.totalFee = 'Total fee is required';
    else if (formData.totalFee <= 0) newErrors.totalFee = 'Total fee must be greater than 0';
    if (!formData.semesterFee) newErrors.semesterFee = 'Semester fee is required';
    else if (formData.semesterFee <= 0) newErrors.semesterFee = 'Semester fee must be greater than 0';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      onSubmit(formData);
    }
  };

  const InputField = ({ icon: Icon, label, name, type = "text", placeholder, required = true }) => (
    <div className="mb-4">
      <label className="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">
        {label} {required && '*'}
      </label>
      <div className="relative">
        <Icon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-500" />
        <input
          type={type}
          name={name}
          value={formData[name]}
          onChange={handleChange}
          placeholder={placeholder}
          className={`w-full pl-10 pr-3 py-2.5 bg-gray-800/50 border rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all ${
            errors[name] ? 'border-red-500' : 'border-gray-700 focus:border-purple-500'
          }`}
        />
      </div>
      {errors[name] && <p className="mt-1 text-xs text-red-400">{errors[name]}</p>}
    </div>
  );

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <InputField icon={BuildingOfficeIcon} label="Department" name="department" placeholder="e.g., Computer Science" />
      <InputField icon={AcademicCapIcon} label="Program" name="program" placeholder="e.g., B.Sc. Computer Science" />
      <InputField icon={CalendarIcon} label="Session" name="session" placeholder="e.g., 2024-2025" />
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <InputField icon={CurrencyRupeeIcon} label="Total Fee (₹)" name="totalFee" type="number" placeholder="50000" />
        <InputField icon={BanknotesIcon} label="Semester Fee (₹)" name="semesterFee" type="number" placeholder="12500" />
      </div>

      <div className="flex justify-end gap-3 pt-4 border-t border-gray-700 mt-6">
        <button
          type="button"
          onClick={onCancel}
          className="px-4 py-2 rounded-lg bg-gray-700 text-gray-300 hover:bg-gray-600 transition-colors"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="px-4 py-2 rounded-lg bg-gradient-to-r from-purple-500 to-blue-500 text-white hover:from-purple-600 hover:to-blue-600 transition-all flex items-center gap-2"
        >
          <CheckIcon className="w-4 h-4" />
          {initialData ? 'Update Fee Structure' : 'Create Fee Structure'}
        </button>
      </div>
    </form>
  );
};

export default FeeStructureForm;