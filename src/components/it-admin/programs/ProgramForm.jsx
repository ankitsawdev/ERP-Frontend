// import React, { useState } from 'react';

// const ProgramForm = ({ departments, initialData, onSubmit, onCancel }) => {
//   const [formData, setFormData] = useState({
//     code: initialData?.code || '',
//     name: initialData?.name || '',
//     departmentId: initialData?.departmentId || '',
//     duration: initialData?.duration || '',
//     description: initialData?.description || ''
//   });

//   const handleChange = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value
//     });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     onSubmit(formData);
//   };

//   return (
//     <form onSubmit={handleSubmit} className="space-y-4">
//       <div>
//         <label className="block text-sm font-medium text-gray-700 mb-2">
//           Program Code *
//         </label>
//         <input
//           type="text"
//           name="code"
//           value={formData.code}
//           onChange={handleChange}
//           required
//           className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//           placeholder="e.g., BSCS, MSCS"
//         />
//       </div>

//       <div>
//         <label className="block text-sm font-medium text-gray-700 mb-2">
//           Program Name *
//         </label>
//         <input
//           type="text"
//           name="name"
//           value={formData.name}
//           onChange={handleChange}
//           required
//           className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//           placeholder="e.g., Bachelor of Science in Computer Science"
//         />
//       </div>

//       <div>
//         <label className="block text-sm font-medium text-gray-700 mb-2">
//           Department *
//         </label>
//         <select
//           name="departmentId"
//           value={formData.departmentId}
//           onChange={handleChange}
//           required
//           className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//         >
//           <option value="">Select Department</option>
//           {departments.map((dept) => (
//             <option key={dept.id} value={dept.id}>
//               {dept.name}
//             </option>
//           ))}
//         </select>
//       </div>

//       <div>
//         <label className="block text-sm font-medium text-gray-700 mb-2">
//           Duration (years) *
//         </label>
//         <input
//           type="number"
//           name="duration"
//           value={formData.duration}
//           onChange={handleChange}
//           required
//           min="1"
//           max="6"
//           className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//         />
//       </div>

//       <div>
//         <label className="block text-sm font-medium text-gray-700 mb-2">
//           Description
//         </label>
//         <textarea
//           name="description"
//           value={formData.description}
//           onChange={handleChange}
//           rows={3}
//           className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//           placeholder="Program description"
//         />
//       </div>

//       <div className="flex justify-end space-x-3 pt-4">
//         <button
//           type="button"
//           onClick={onCancel}
//           className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
//         >
//           Cancel
//         </button>
//         <button
//           type="submit"
//           className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
//         >
//           {initialData ? 'Update' : 'Create'}
//         </button>
//       </div>
//     </form>
//   );
// };

// export default ProgramForm;


import React, { useState } from 'react';
import {
  CodeBracketIcon,
  AcademicCapIcon,
  BuildingOfficeIcon,
  ClockIcon,
  DocumentTextIcon,
  CheckIcon
} from '@heroicons/react/24/outline';

const ProgramForm = ({ departments, initialData, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    code: initialData?.code || '',
    name: initialData?.name || '',
    departmentId: initialData?.departmentId || '',
    duration: initialData?.duration || '',
    description: initialData?.description || ''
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
    
    if (!formData.code.trim()) {
      newErrors.code = 'Program code is required';
    } else if (formData.code.length > 10) {
      newErrors.code = 'Code must be less than 10 characters';
    }
    
    if (!formData.name.trim()) {
      newErrors.name = 'Program name is required';
    }
    
    if (!formData.departmentId) {
      newErrors.departmentId = 'Please select a department';
    }
    
    if (!formData.duration) {
      newErrors.duration = 'Duration is required';
    } else if (formData.duration < 1 || formData.duration > 6) {
      newErrors.duration = 'Duration must be between 1 and 6 years';
    }
    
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
    <div className="mb-5">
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
      <InputField
        icon={CodeBracketIcon}
        label="Program Code"
        name="code"
        placeholder="e.g., BSCS, MSCS"
      />

      <InputField
        icon={AcademicCapIcon}
        label="Program Name"
        name="name"
        placeholder="e.g., Bachelor of Science in Computer Science"
      />

      <div className="mb-5">
        <label className="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">
          Department *
        </label>
        <div className="relative">
          <BuildingOfficeIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-500" />
          <select
            name="departmentId"
            value={formData.departmentId}
            onChange={handleChange}
            className={`w-full pl-10 pr-3 py-2.5 bg-gray-800/50 border rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all cursor-pointer ${
              errors.departmentId ? 'border-red-500' : 'border-gray-700 focus:border-purple-500'
            }`}
          >
            <option value="">Select Department</option>
            {departments.map((dept) => (
              <option key={dept.id} value={dept.id}>
                {dept.name}
              </option>
            ))}
          </select>
        </div>
        {errors.departmentId && <p className="mt-1 text-xs text-red-400">{errors.departmentId}</p>}
      </div>

      <InputField
        icon={ClockIcon}
        label="Duration (years)"
        name="duration"
        type="number"
        placeholder="e.g., 4"
      />

      <div className="mb-5">
        <label className="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">
          Description
        </label>
        <div className="relative">
          <DocumentTextIcon className="absolute left-3 top-3 w-4 h-4 text-gray-500" />
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows={4}
            className="w-full pl-10 pr-3 py-2.5 bg-gray-800/50 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all resize-none"
            placeholder="Program description"
          />
        </div>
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
          {initialData ? 'Update Program' : 'Create Program'}
        </button>
      </div>
    </form>
  );
};

export default ProgramForm;