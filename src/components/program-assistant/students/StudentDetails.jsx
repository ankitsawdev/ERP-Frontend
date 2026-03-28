// import React from 'react';

// const StudentDetails = ({ student, onClose, onEdit }) => {
//   if (!student) return null;

//   return (
//     <div className="space-y-4">
//       <div className="grid grid-cols-2 gap-4">
//         <div>
//           <label className="text-sm font-medium text-gray-500">Student ID</label>
//           <p className="text-gray-900">{student.studentId}</p>
//         </div>
//         <div>
//           <label className="text-sm font-medium text-gray-500">Name</label>
//           <p className="text-gray-900">{student.name}</p>
//         </div>
//         <div>
//           <label className="text-sm font-medium text-gray-500">Email</label>
//           <p className="text-gray-900">{student.email}</p>
//         </div>
//         <div>
//           <label className="text-sm font-medium text-gray-500">Phone</label>
//           <p className="text-gray-900">{student.phone}</p>
//         </div>
//         <div>
//           <label className="text-sm font-medium text-gray-500">Department</label>
//           <p className="text-gray-900">{student.department}</p>
//         </div>
//         <div>
//           <label className="text-sm font-medium text-gray-500">Program</label>
//           <p className="text-gray-900">{student.program}</p>
//         </div>
//         <div>
//           <label className="text-sm font-medium text-gray-500">Admission ID</label>
//           <p className="text-gray-900">{student.admissionId}</p>
//         </div>
//         <div>
//           <label className="text-sm font-medium text-gray-500">Status</label>
//           <p className="text-gray-900">
//             <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
//               student.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
//             }`}>
//               {student.status}
//             </span>
//           </p>
//         </div>
//         <div>
//           <label className="text-sm font-medium text-gray-500">Created At</label>
//           <p className="text-gray-900">{new Date(student.createdAt).toLocaleString()}</p>
//         </div>
//       </div>

//       <div className="flex justify-end space-x-3 pt-4">
//         <button
//           onClick={onClose}
//           className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
//         >
//           Close
//         </button>
//         <button
//           onClick={onEdit}
//           className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
//         >
//           Edit Student
//         </button>
//       </div>
//     </div>
//   );
// };

// export default StudentDetails;



import React from 'react';
import {
  XMarkIcon,
  PencilIcon,
  UserCircleIcon,
  EnvelopeIcon,
  PhoneIcon,
  AcademicCapIcon,
  BuildingOfficeIcon,
  CalendarIcon,
  IdentificationIcon,
  ShieldCheckIcon
} from '@heroicons/react/24/outline';

const StudentDetails = ({ student, onClose, onEdit }) => {
  if (!student) return null;

  const getStatusBadge = (status) => {
    return status === 'active' 
      ? 'bg-green-500/20 text-green-400 border-green-500/30' 
      : 'bg-red-500/20 text-red-400 border-red-500/30';
  };

  const DetailItem = ({ icon: Icon, label, value }) => (
    <div className="bg-gray-800/30 rounded-xl p-4 border border-gray-700/50 hover:border-gray-600 transition-all">
      <div className="flex items-center gap-2 mb-2">
        <Icon className="w-4 h-4 text-purple-400" />
        <label className="text-xs font-semibold uppercase tracking-wider text-gray-400">
          {label}
        </label>
      </div>
      <p className="text-gray-200 font-medium break-all">{value || '—'}</p>
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-br from-purple-500/10 to-blue-500/10 rounded-xl p-5 border border-purple-500/20">
        <div className="flex items-start gap-4">
          <div className="flex-shrink-0">
            <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center">
              <UserCircleIcon className="w-8 h-8 text-white" />
            </div>
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-3 flex-wrap">
              <h3 className="text-xl font-bold text-white">{student.name}</h3>
              <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${getStatusBadge(student.status)}`}>
                <span className={`w-1.5 h-1.5 rounded-full ${student.status === 'active' ? 'bg-green-400' : 'bg-red-400'}`}></span>
                {student.status}
              </span>
            </div>
            <p className="text-sm text-gray-400 mt-1">Student Information</p>
          </div>
          <button
            onClick={onClose}
            className="flex-shrink-0 p-2 rounded-lg hover:bg-white/10 transition-colors"
          >
            <XMarkIcon className="w-5 h-5 text-gray-400" />
          </button>
        </div>
      </div>

      {/* Details Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <DetailItem icon={IdentificationIcon} label="Student ID" value={student.studentId} />
        <DetailItem icon={UserCircleIcon} label="Name" value={student.name} />
        <DetailItem icon={EnvelopeIcon} label="Email" value={student.email} />
        <DetailItem icon={PhoneIcon} label="Phone" value={student.phone} />
        <DetailItem icon={BuildingOfficeIcon} label="Department" value={student.department} />
        <DetailItem icon={AcademicCapIcon} label="Program" value={student.program} />
        <DetailItem icon={IdentificationIcon} label="Admission ID" value={student.admissionId} />
        <DetailItem icon={CalendarIcon} label="Created At" value={new Date(student.createdAt).toLocaleString()} />
        <DetailItem icon={CalendarIcon} label="Enrollment Date" value={student.enrollmentDate ? new Date(student.enrollmentDate).toLocaleDateString() : '—'} />
      </div>

      {/* Action Buttons */}
      <div className="flex justify-end gap-3 pt-4 border-t border-gray-700">
        <button
          onClick={onClose}
          className="px-4 py-2 rounded-lg bg-gray-700 text-gray-300 hover:bg-gray-600 transition-colors"
        >
          Close
        </button>
        <button
          onClick={onEdit}
          className="px-4 py-2 rounded-lg bg-gradient-to-r from-purple-500 to-blue-500 text-white hover:from-purple-600 hover:to-blue-600 transition-all flex items-center gap-2"
        >
          <PencilIcon className="w-4 h-4" />
          Edit Student
        </button>
      </div>
    </div>
  );
};

export default StudentDetails;