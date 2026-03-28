// import React, { useState, useEffect } from 'react';
// import { getPrograms, getDepartments, getSessions } from '../../../services/studentAssistantService';

// const AdmissionForm = ({ initialData, onSubmit, onCancel }) => {
//   const [formData, setFormData] = useState({
//     studentName: initialData?.studentName || '',
//     studentEmail: initialData?.studentEmail || '',
//     phone: initialData?.phone || '',
//     program: initialData?.program || '',
//     department: initialData?.department || '',
//     admissionDate: initialData?.admissionDate || '',
//     session: initialData?.session || '',
//     semester: initialData?.semester || 1,
//     status: initialData?.status || 'Pending',
//     remarks: initialData?.remarks || ''
//   });

//   const [programs, setPrograms] = useState([]);
//   const [departments, setDepartments] = useState([]);
//   const [sessions, setSessions] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const fetchOptions = async () => {
//       setLoading(true);
//       try {
//         const [progs, depts, sess] = await Promise.all([
//           getPrograms(),
//           getDepartments(),
//           getSessions()
//         ]);
//         setPrograms(progs);
//         setDepartments(depts);
//         setSessions(sess);
//       } catch (error) {
//         console.error('Error fetching options:', error);
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchOptions();
//   }, []);

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData(prev => ({ ...prev, [name]: value }));
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     onSubmit(formData);
//   };

//   if (loading) {
//     return <div className="text-center py-4">Loading...</div>;
//   }

//   return (
//     <form onSubmit={handleSubmit} className="space-y-4">
//       <div className="grid grid-cols-2 gap-4">
//         <div>
//           <label className="block text-sm font-medium text-gray-700 mb-2">
//             Student Name *
//           </label>
//           <input
//             type="text"
//             name="studentName"
//             value={formData.studentName}
//             onChange={handleChange}
//             required
//             className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//           />
//         </div>
//         <div>
//           <label className="block text-sm font-medium text-gray-700 mb-2">
//             Student Email *
//           </label>
//           <input
//             type="email"
//             name="studentEmail"
//             value={formData.studentEmail}
//             onChange={handleChange}
//             required
//             className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//           />
//         </div>
//       </div>

//       <div>
//         <label className="block text-sm font-medium text-gray-700 mb-2">
//           Phone *
//         </label>
//         <input
//           type="tel"
//           name="phone"
//           value={formData.phone}
//           onChange={handleChange}
//           required
//           className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//         />
//       </div>

//       <div className="grid grid-cols-2 gap-4">
//         <div>
//           <label className="block text-sm font-medium text-gray-700 mb-2">
//             Department *
//           </label>
//           <select
//             name="department"
//             value={formData.department}
//             onChange={handleChange}
//             required
//             className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//           >
//             <option value="">Select Department</option>
//             {departments.map(dept => (
//               <option key={dept} value={dept}>{dept}</option>
//             ))}
//           </select>
//         </div>
//         <div>
//           <label className="block text-sm font-medium text-gray-700 mb-2">
//             Program *
//           </label>
//           <select
//             name="program"
//             value={formData.program}
//             onChange={handleChange}
//             required
//             className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//           >
//             <option value="">Select Program</option>
//             {programs.map(prog => (
//               <option key={prog} value={prog}>{prog}</option>
//             ))}
//           </select>
//         </div>
//       </div>

//       <div className="grid grid-cols-2 gap-4">
//         <div>
//           <label className="block text-sm font-medium text-gray-700 mb-2">
//             Session *
//           </label>
//           <select
//             name="session"
//             value={formData.session}
//             onChange={handleChange}
//             required
//             className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//           >
//             <option value="">Select Session</option>
//             {sessions.map(sess => (
//               <option key={sess} value={sess}>{sess}</option>
//             ))}
//           </select>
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

//       <div className="grid grid-cols-2 gap-4">
//         <div>
//           <label className="block text-sm font-medium text-gray-700 mb-2">
//             Admission Date *
//           </label>
//           <input
//             type="date"
//             name="admissionDate"
//             value={formData.admissionDate}
//             onChange={handleChange}
//             required
//             className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//           />
//         </div>
//         <div>
//           <label className="block text-sm font-medium text-gray-700 mb-2">
//             Status *
//           </label>
//           <select
//             name="status"
//             value={formData.status}
//             onChange={handleChange}
//             required
//             className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//           >
//             <option value="Pending">Pending</option>
//             <option value="Admitted">Admitted</option>
//             <option value="Rejected">Rejected</option>
//           </select>
//         </div>
//       </div>

//       <div>
//         <label className="block text-sm font-medium text-gray-700 mb-2">
//           Remarks
//         </label>
//         <textarea
//           name="remarks"
//           value={formData.remarks}
//           onChange={handleChange}
//           rows={3}
//           className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//           placeholder="Optional remarks"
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

// export default AdmissionForm;



import React, { useState, useEffect } from 'react';
import {
  UserIcon,
  EnvelopeIcon,
  PhoneIcon,
  BuildingOfficeIcon,
  AcademicCapIcon,
  CalendarIcon,
  CheckIcon,
  XMarkIcon,
  DocumentTextIcon
} from '@heroicons/react/24/outline';
import { getPrograms, getDepartments, getSessions } from '../../../services/studentAssistantService';

const AdmissionForm = ({ initialData, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    studentName: initialData?.studentName || '',
    studentEmail: initialData?.studentEmail || '',
    phone: initialData?.phone || '',
    program: initialData?.program || '',
    department: initialData?.department || '',
    admissionDate: initialData?.admissionDate || '',
    session: initialData?.session || '',
    semester: initialData?.semester || 1,
    status: initialData?.status || 'Pending',
    remarks: initialData?.remarks || ''
  });

  const [programs, setPrograms] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    const fetchOptions = async () => {
      setLoading(true);
      try {
        const [progs, depts, sess] = await Promise.all([
          getPrograms(),
          getDepartments(),
          getSessions()
        ]);
        setPrograms(progs);
        setDepartments(depts);
        setSessions(sess);
      } catch (error) {
        console.error('Error fetching options:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchOptions();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.studentName.trim()) newErrors.studentName = 'Student name is required';
    if (!formData.studentEmail.trim()) newErrors.studentEmail = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.studentEmail)) newErrors.studentEmail = 'Email is invalid';
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
    else if (!/^\d{10}$/.test(formData.phone.replace(/\D/g, ''))) newErrors.phone = 'Phone must be 10 digits';
    if (!formData.department) newErrors.department = 'Please select a department';
    if (!formData.program) newErrors.program = 'Please select a program';
    if (!formData.session) newErrors.session = 'Please select a session';
    if (!formData.semester) newErrors.semester = 'Semester is required';
    else if (formData.semester < 1 || formData.semester > 12) newErrors.semester = 'Semester must be between 1 and 12';
    if (!formData.admissionDate) newErrors.admissionDate = 'Admission date is required';
    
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

  if (loading) {
    return (
      <div className="flex justify-center items-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-500"></div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <InputField icon={UserIcon} label="Student Name" name="studentName" placeholder="John Doe" />
        <InputField icon={EnvelopeIcon} label="Student Email" name="studentEmail" type="email" placeholder="student@college.edu" />
      </div>

      <InputField icon={PhoneIcon} label="Phone Number" name="phone" type="tel" placeholder="9876543210" />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="mb-4">
          <label className="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">
            Department *
          </label>
          <div className="relative">
            <BuildingOfficeIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-500" />
            <select
              name="department"
              value={formData.department}
              onChange={handleChange}
              className={`w-full pl-10 pr-3 py-2.5 bg-gray-800/50 border rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all cursor-pointer ${
                errors.department ? 'border-red-500' : 'border-gray-700 focus:border-purple-500'
              }`}
            >
              <option value="">Select Department</option>
              {departments.map(dept => (
                <option key={dept} value={dept}>{dept}</option>
              ))}
            </select>
          </div>
          {errors.department && <p className="mt-1 text-xs text-red-400">{errors.department}</p>}
        </div>

        <div className="mb-4">
          <label className="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">
            Program *
          </label>
          <div className="relative">
            <AcademicCapIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-500" />
            <select
              name="program"
              value={formData.program}
              onChange={handleChange}
              className={`w-full pl-10 pr-3 py-2.5 bg-gray-800/50 border rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all cursor-pointer ${
                errors.program ? 'border-red-500' : 'border-gray-700 focus:border-purple-500'
              }`}
            >
              <option value="">Select Program</option>
              {programs.map(prog => (
                <option key={prog} value={prog}>{prog}</option>
              ))}
            </select>
          </div>
          {errors.program && <p className="mt-1 text-xs text-red-400">{errors.program}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="mb-4">
          <label className="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">
            Session *
          </label>
          <div className="relative">
            <CalendarIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-500" />
            <select
              name="session"
              value={formData.session}
              onChange={handleChange}
              className={`w-full pl-10 pr-3 py-2.5 bg-gray-800/50 border rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all cursor-pointer ${
                errors.session ? 'border-red-500' : 'border-gray-700 focus:border-purple-500'
              }`}
            >
              <option value="">Select Session</option>
              {sessions.map(sess => (
                <option key={sess} value={sess}>{sess}</option>
              ))}
            </select>
          </div>
          {errors.session && <p className="mt-1 text-xs text-red-400">{errors.session}</p>}
        </div>

        <InputField icon={CalendarIcon} label="Semester" name="semester" type="number" placeholder="e.g., 1" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <InputField icon={CalendarIcon} label="Admission Date" name="admissionDate" type="date" placeholder="YYYY-MM-DD" />
        
        <div className="mb-4">
          <label className="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">
            Status *
          </label>
          <div className="relative">
            <CheckIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-500" />
            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
              className="w-full pl-10 pr-3 py-2.5 bg-gray-800/50 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all cursor-pointer"
            >
              <option value="Pending">Pending</option>
              <option value="Admitted">Admitted</option>
              <option value="Rejected">Rejected</option>
            </select>
          </div>
        </div>
      </div>

      <div className="mb-4">
        <label className="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">
          Remarks
        </label>
        <div className="relative">
          <DocumentTextIcon className="absolute left-3 top-3 w-4 h-4 text-gray-500" />
          <textarea
            name="remarks"
            value={formData.remarks}
            onChange={handleChange}
            rows={3}
            className="w-full pl-10 pr-3 py-2.5 bg-gray-800/50 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all resize-none"
            placeholder="Optional remarks"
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
          {initialData ? 'Update Admission' : 'Create Admission'}
        </button>
      </div>
    </form>
  );
};

export default AdmissionForm;