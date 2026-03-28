// import React, { useState } from 'react';

// const StaffForm = ({ type, initialData, onSubmit, onCancel, fields }) => {
//   const [formData, setFormData] = useState(
//     fields.reduce((acc, field) => {
//       acc[field] = initialData?.[field] || '';
//       return acc;
//     }, {})
//   );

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

//   const getFieldType = (field) => {
//     if (field === 'joiningDate') return 'date';
//     if (field === 'email') return 'email';
//     if (field === 'assignedPrograms') return 'number';
//     return 'text';
//   };

//   const getFieldLabel = (field) => {
//     return field.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase());
//   };

//   return (
//     <form onSubmit={handleSubmit} className="space-y-4">
//       {fields.map((field) => (
//         <div key={field}>
//           <label className="block text-sm font-medium text-gray-700 mb-2">
//             {getFieldLabel(field)} {field !== 'assignedPrograms' && field !== 'status' && '*'}
//           </label>
//           {field === 'status' ? (
//             <select
//               name={field}
//               value={formData[field]}
//               onChange={handleChange}
//               className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//             >
//               <option value="active">Active</option>
//               <option value="inactive">Inactive</option>
//             </select>
//           ) : (
//             <input
//               type={getFieldType(field)}
//               name={field}
//               value={formData[field]}
//               onChange={handleChange}
//               required={field !== 'assignedPrograms' && field !== 'status'}
//               className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//               placeholder={`Enter ${getFieldLabel(field)}`}
//             />
//           )}
//         </div>
//       ))}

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

// export default StaffForm;



import React, { useState } from 'react';
import {
  UserIcon,
  EnvelopeIcon,
  PhoneIcon,
  BuildingOfficeIcon,
  CalendarIcon,
  ShieldCheckIcon,
  BriefcaseIcon,
  AcademicCapIcon,
  CheckIcon
} from '@heroicons/react/24/outline';

const StaffForm = ({ type, initialData, onSubmit, onCancel, fields }) => {
  const [formData, setFormData] = useState(
    fields.reduce((acc, field) => {
      acc[field] = initialData?.[field] || '';
      return acc;
    }, {})
  );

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
    
    if (!formData.name?.trim()) {
      newErrors.name = 'Name is required';
    }
    
    if (!formData.email?.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }
    
    if (!formData.phone?.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^\d{10}$/.test(formData.phone.replace(/\D/g, ''))) {
      newErrors.phone = 'Phone number must be 10 digits';
    }
    
    if (!formData.department?.trim()) {
      newErrors.department = 'Department is required';
    }
    
    if (!formData.joiningDate) {
      newErrors.joiningDate = 'Joining date is required';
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

  const getFieldIcon = (field) => {
    const icons = {
      name: UserIcon,
      email: EnvelopeIcon,
      phone: PhoneIcon,
      department: BuildingOfficeIcon,
      joiningDate: CalendarIcon,
      status: ShieldCheckIcon,
      role: BriefcaseIcon,
      assignedPrograms: AcademicCapIcon
    };
    return icons[field] || UserIcon;
  };

  const getFieldType = (field) => {
    if (field === 'joiningDate') return 'date';
    if (field === 'email') return 'email';
    if (field === 'assignedPrograms') return 'number';
    return 'text';
  };

  const getFieldLabel = (field) => {
    const labels = {
      name: 'Full Name',
      email: 'Email Address',
      phone: 'Phone Number',
      department: 'Department',
      joiningDate: 'Joining Date',
      status: 'Status',
      role: 'Role',
      assignedPrograms: 'Assigned Programs'
    };
    return labels[field] || field.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase());
  };

  const getPlaceholder = (field) => {
    const placeholders = {
      name: 'John Doe',
      email: 'staff@college.edu',
      phone: '9876543210',
      department: 'IT Services',
      role: 'e.g., Senior Assistant',
      assignedPrograms: 'Number of programs to assign'
    };
    return placeholders[field] || `Enter ${getFieldLabel(field).toLowerCase()}`;
  };

  const InputField = ({ field }) => {
    const Icon = getFieldIcon(field);
    const isRequired = field !== 'assignedPrograms' && field !== 'status';
    
    return (
      <div className="mb-4">
        <label className="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">
          {getFieldLabel(field)} {isRequired && '*'}
        </label>
        <div className="relative">
          <Icon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-500" />
          {field === 'status' ? (
            <select
              name={field}
              value={formData[field]}
              onChange={handleChange}
              className="w-full pl-10 pr-3 py-2.5 bg-gray-800/50 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all cursor-pointer"
            >
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
          ) : (
            <input
              type={getFieldType(field)}
              name={field}
              value={formData[field]}
              onChange={handleChange}
              required={isRequired}
              placeholder={getPlaceholder(field)}
              className={`w-full pl-10 pr-3 py-2.5 bg-gray-800/50 border rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all ${
                errors[field] ? 'border-red-500' : 'border-gray-700 focus:border-purple-500'
              }`}
            />
          )}
        </div>
        {errors[field] && <p className="mt-1 text-xs text-red-400">{errors[field]}</p>}
      </div>
    );
  };

  const getTypeTitle = () => {
    const titles = {
      accountants: 'Accountant',
      librarians: 'Librarian',
      programAssistants: 'Program Assistant',
      studentAssistants: 'Student Assistant'
    };
    return titles[type] || type.slice(0, -1);
  };

  return (
    <>
      <style>{`
        .staff-form-container {
          font-family: 'DM Sans', sans-serif;
        }
        .form-header {
          background: linear-gradient(135deg, rgba(124, 58, 237, 0.1) 0%, rgba(37, 99, 235, 0.1) 100%);
          border-bottom: 1px solid rgba(255,255,255,0.08);
          padding: 20px 24px;
          margin: -24px -24px 24px -24px;
        }
      `}</style>

      <div className="staff-form-container">
        <div className="form-header">
          <h3 className="text-xl font-bold text-white">
            {initialData ? `Edit ${getTypeTitle()}` : `Add New ${getTypeTitle()}`}
          </h3>
          <p className="text-sm text-gray-400 mt-1">
            {initialData ? 'Update staff information' : 'Create a new staff account'}
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="space-y-2">
            {fields.map((field) => (
              <InputField key={field} field={field} />
            ))}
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
              {initialData ? 'Update' : 'Create'}
            </button>
          </div>
        </form>
      </div>
    </>
  );
};

export default StaffForm;