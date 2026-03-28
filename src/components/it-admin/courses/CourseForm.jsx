// import React, { useState, useEffect } from "react";

// const CourseForm = ({
//   departments,
//   programs,
//   initialData,
//   onSubmit,
//   onCancel,
// }) => {
//   const [formData, setFormData] = useState({
//     code: initialData?.code || "",
//     name: initialData?.name || "",
//     departmentId: initialData?.departmentId || "",
//     programId: initialData?.programId || "",
//     credits: initialData?.credits || "",
//     semester: initialData?.semester || "",
//     description: initialData?.description || "",
//   });

//   const [filteredPrograms, setFilteredPrograms] = useState([]);

//   useEffect(() => {
//     if (formData.departmentId) {
//       const filtered = programs.filter(
//         (p) => p.departmentId === parseInt(formData.departmentId),
//       );
//       setFilteredPrograms(filtered);
//     } else {
//       setFilteredPrograms([]);
//     }
//   }, [formData.departmentId, programs]);

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({
//       ...prev,
//       [name]: value,
//     }));
//     if (name === "departmentId") {
//       setFormData((prev) => ({ ...prev, programId: "" }));
//     }
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     onSubmit(formData);
//   };

//   return (
//     <form onSubmit={handleSubmit} className="space-y-4">
//       <div>
//         <label className="block text-sm font-medium text-gray-700 mb-2">
//           Course Code *
//         </label>
//         <input
//           type="text"
//           name="code"
//           value={formData.code}
//           onChange={handleChange}
//           required
//           className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//           placeholder="e.g., CS201"
//         />
//       </div>

//       <div>
//         <label className="block text-sm font-medium text-gray-700 mb-2">
//           Course Name *
//         </label>
//         <input
//           type="text"
//           name="name"
//           value={formData.name}
//           onChange={handleChange}
//           required
//           className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//           placeholder="e.g., Data Structures"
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
//           Program *
//         </label>
//         <select
//           name="programId"
//           value={formData.programId}
//           onChange={handleChange}
//           required
//           disabled={!formData.departmentId}
//           className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100"
//         >
//           <option value="">Select Program</option>
//           {filteredPrograms.map((prog) => (
//             <option key={prog.id} value={prog.id}>
//               {prog.name}
//             </option>
//           ))}
//         </select>
//       </div>

//       <div className="grid grid-cols-2 gap-4">
//         <div>
//           <label className="block text-sm font-medium text-gray-700 mb-2">
//             Credits *
//           </label>
//           <input
//             type="number"
//             name="credits"
//             value={formData.credits}
//             onChange={handleChange}
//             required
//             min="1"
//             max="6"
//             className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//           />
//         </div>
//         <div>
//           <label className="block text-sm font-medium text-gray-700 mb-2">
//             Semester *
//           </label>
//           <input
//             type="number"
//             name="semester"
//             value={formData.semester}
//             onChange={handleChange}
//             required
//             min="1"
//             max="12"
//             className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//           />
//         </div>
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
//           placeholder="Course description"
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
//           {initialData ? "Update" : "Create"}
//         </button>
//       </div>
//     </form>
//   );
// };

// export default CourseForm;


import React, { useState, useEffect } from 'react';
import {
  CodeBracketIcon,
  BookOpenIcon,
  BuildingOfficeIcon,
  AcademicCapIcon,
  StarIcon,
  CalendarIcon,
  DocumentTextIcon,
  CheckIcon
} from '@heroicons/react/24/outline';

const CourseForm = ({ departments, programs, initialData, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    code: initialData?.code || '',
    name: initialData?.name || '',
    departmentId: initialData?.departmentId || '',
    programId: initialData?.programId || '',
    credits: initialData?.credits || '',
    semester: initialData?.semester || '',
    description: initialData?.description || ''
  });

  const [filteredPrograms, setFilteredPrograms] = useState([]);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (formData.departmentId) {
      const filtered = programs.filter(p => p.departmentId === parseInt(formData.departmentId));
      setFilteredPrograms(filtered);
    } else {
      setFilteredPrograms([]);
    }
  }, [formData.departmentId, programs]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
    if (name === 'departmentId') {
      setFormData(prev => ({ ...prev, programId: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.code.trim()) {
      newErrors.code = 'Course code is required';
    } else if (formData.code.length > 10) {
      newErrors.code = 'Code must be less than 10 characters';
    }
    
    if (!formData.name.trim()) {
      newErrors.name = 'Course name is required';
    }
    
    if (!formData.departmentId) {
      newErrors.departmentId = 'Please select a department';
    }
    
    if (!formData.programId) {
      newErrors.programId = 'Please select a program';
    }
    
    if (!formData.credits) {
      newErrors.credits = 'Credits are required';
    } else if (formData.credits < 1 || formData.credits > 6) {
      newErrors.credits = 'Credits must be between 1 and 6';
    }
    
    if (!formData.semester) {
      newErrors.semester = 'Semester is required';
    } else if (formData.semester < 1 || formData.semester > 12) {
      newErrors.semester = 'Semester must be between 1 and 12';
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
        label="Course Code"
        name="code"
        placeholder="e.g., CS201"
      />

      <InputField
        icon={BookOpenIcon}
        label="Course Name"
        name="name"
        placeholder="e.g., Data Structures"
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

      <div className="mb-5">
        <label className="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">
          Program *
        </label>
        <div className="relative">
          <AcademicCapIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-500" />
          <select
            name="programId"
            value={formData.programId}
            onChange={handleChange}
            disabled={!formData.departmentId}
            className={`w-full pl-10 pr-3 py-2.5 bg-gray-800/50 border rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${
              errors.programId ? 'border-red-500' : 'border-gray-700 focus:border-purple-500'
            }`}
          >
            <option value="">Select Program</option>
            {filteredPrograms.map((prog) => (
              <option key={prog.id} value={prog.id}>
                {prog.name}
              </option>
            ))}
          </select>
        </div>
        {errors.programId && <p className="mt-1 text-xs text-red-400">{errors.programId}</p>}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <InputField
          icon={StarIcon}
          label="Credits"
          name="credits"
          type="number"
          placeholder="e.g., 3"
        />
        <InputField
          icon={CalendarIcon}
          label="Semester"
          name="semester"
          type="number"
          placeholder="e.g., 3"
        />
      </div>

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
            placeholder="Course description"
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
          {initialData ? 'Update Course' : 'Create Course'}
        </button>
      </div>
    </form>
  );
};

export default CourseForm;