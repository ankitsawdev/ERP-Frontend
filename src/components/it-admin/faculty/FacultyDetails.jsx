// import React from "react";

// const FacultyDetails = ({ faculty, onClose, onEdit, onAssignCourses }) => {
//   if (!faculty) return null;

//   return (
//     <div className="space-y-4">
//       <div className="grid grid-cols-2 gap-4">
//         <div>
//           <label className="text-sm font-medium text-gray-500">Name</label>
//           <p className="text-gray-900">{faculty.name}</p>
//         </div>
//         <div>
//           <label className="text-sm font-medium text-gray-500">Email</label>
//           <p className="text-gray-900">{faculty.email}</p>
//         </div>
//         <div>
//           <label className="text-sm font-medium text-gray-500">Phone</label>
//           <p className="text-gray-900">{faculty.phone}</p>
//         </div>
//         <div>
//           <label className="text-sm font-medium text-gray-500">
//             Department
//           </label>
//           <p className="text-gray-900">{faculty.departmentName}</p>
//         </div>
//         <div>
//           <label className="text-sm font-medium text-gray-500">
//             Designation
//           </label>
//           <p className="text-gray-900">{faculty.designation}</p>
//         </div>
//         <div>
//           <label className="text-sm font-medium text-gray-500">
//             Qualification
//           </label>
//           <p className="text-gray-900">{faculty.qualification}</p>
//         </div>
//         <div>
//           <label className="text-sm font-medium text-gray-500">
//             Specialization
//           </label>
//           <p className="text-gray-900">
//             {faculty.specialization || "Not specified"}
//           </p>
//         </div>
//         <div>
//           <label className="text-sm font-medium text-gray-500">
//             Joining Date
//           </label>
//           <p className="text-gray-900">
//             {new Date(faculty.joiningDate).toLocaleDateString()}
//           </p>
//         </div>
//         <div>
//           <label className="text-sm font-medium text-gray-500">Status</label>
//           <p className="text-gray-900">
//             <span
//               className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
//                 faculty.status === "active"
//                   ? "bg-green-100 text-green-800"
//                   : "bg-red-100 text-red-800"
//               }`}
//             >
//               {faculty.status}
//             </span>
//           </p>
//         </div>
//         <div>
//           <label className="text-sm font-medium text-gray-500">
//             Courses Assigned
//           </label>
//           <p className="text-gray-900">{faculty.courses?.length || 0}</p>
//         </div>
//         <div className="col-span-2">
//           <label className="text-sm font-medium text-gray-500">
//             Created At
//           </label>
//           <p className="text-gray-900">
//             {new Date(faculty.createdAt).toLocaleString()}
//           </p>
//         </div>
//       </div>

//       {faculty.courses && faculty.courses.length > 0 && (
//         <div className="mt-4">
//           <label className="text-sm font-medium text-gray-500">
//             Assigned Courses
//           </label>
//           <div className="mt-2 flex flex-wrap gap-2">
//             {faculty.courses.map((courseId, idx) => (
//               <span
//                 key={idx}
//                 className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-sm"
//               >
//                 Course ID: {courseId}
//               </span>
//             ))}
//           </div>
//         </div>
//       )}

//       <div className="flex justify-end space-x-3 pt-4">
//         <button
//           onClick={onClose}
//           className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
//         >
//           Close
//         </button>
//         <button
//           onClick={onAssignCourses}
//           className="px-4 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700"
//         >
//           Manage Courses
//         </button>
//         <button
//           onClick={onEdit}
//           className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
//         >
//           Edit Faculty
//         </button>
//       </div>
//     </div>
//   );
// };

// export default FacultyDetails;


import React from 'react';
import {
  XMarkIcon,
  PencilIcon,
  UserCircleIcon,
  EnvelopeIcon,
  PhoneIcon,
  BuildingOfficeIcon,
  AcademicCapIcon,
  BookOpenIcon,
  CalendarIcon,
  UserGroupIcon,
  BriefcaseIcon,
  StarIcon
} from '@heroicons/react/24/outline';

const FacultyDetails = ({ faculty, onClose, onEdit, onAssignCourses }) => {
  if (!faculty) return null;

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

  const getStatusBadge = (status) => {
    return status === 'active' 
      ? 'bg-green-500/20 text-green-400 border-green-500/30' 
      : 'bg-red-500/20 text-red-400 border-red-500/30';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-br from-purple-500/10 to-blue-500/10 rounded-xl p-5 border border-purple-500/20">
        <div className="flex items-start gap-4">
          <div className="flex-shrink-0">
            <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center">
              <UserCircleIcon className="w-7 h-7 text-white" />
            </div>
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-3 flex-wrap">
              <h3 className="text-xl font-bold text-white">{faculty.name}</h3>
              <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${getStatusBadge(faculty.status)}`}>
                <span className={`w-1.5 h-1.5 rounded-full ${faculty.status === 'active' ? 'bg-green-400' : 'bg-red-400'}`}></span>
                {faculty.status}
              </span>
            </div>
            <p className="text-sm text-gray-400 mt-1">{faculty.designation} • {faculty.departmentName}</p>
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
        <DetailItem icon={UserCircleIcon} label="Full Name" value={faculty.name} />
        <DetailItem icon={EnvelopeIcon} label="Email" value={faculty.email} />
        <DetailItem icon={PhoneIcon} label="Phone" value={faculty.phone} />
        <DetailItem icon={BuildingOfficeIcon} label="Department" value={faculty.departmentName} />
        <DetailItem icon={BriefcaseIcon} label="Designation" value={faculty.designation} />
        <DetailItem icon={AcademicCapIcon} label="Qualification" value={faculty.qualification} />
        <DetailItem icon={StarIcon} label="Specialization" value={faculty.specialization || 'Not specified'} />
        <DetailItem icon={CalendarIcon} label="Joining Date" value={new Date(faculty.joiningDate).toLocaleDateString()} />
        <DetailItem icon={BookOpenIcon} label="Courses Assigned" value={faculty.courses?.length || 0} />
        <DetailItem icon={CalendarIcon} label="Created At" value={new Date(faculty.createdAt).toLocaleString()} />
      </div>

      {/* Assigned Courses Section */}
      {faculty.courses && faculty.courses.length > 0 && (
        <div className="mt-2">
          <div className="flex items-center gap-2 mb-3">
            <BookOpenIcon className="w-5 h-5 text-purple-400" />
            <h4 className="text-sm font-semibold uppercase tracking-wider text-gray-400">Assigned Courses</h4>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {faculty.courses.map((courseId, idx) => (
              <div key={idx} className="bg-purple-500/10 border border-purple-500/20 rounded-lg px-3 py-2">
                <p className="text-purple-300 text-sm font-mono">Course ID: {courseId}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex justify-end gap-3 pt-4 border-t border-gray-700">
        <button
          onClick={onClose}
          className="px-4 py-2 rounded-lg bg-gray-700 text-gray-300 hover:bg-gray-600 transition-colors"
        >
          Close
        </button>
        <button
          onClick={onAssignCourses}
          className="px-4 py-2 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:from-purple-600 hover:to-pink-600 transition-all flex items-center gap-2"
        >
          <BookOpenIcon className="w-4 h-4" />
          Manage Courses
        </button>
        <button
          onClick={onEdit}
          className="px-4 py-2 rounded-lg bg-gradient-to-r from-purple-500 to-blue-500 text-white hover:from-purple-600 hover:to-blue-600 transition-all flex items-center gap-2"
        >
          <PencilIcon className="w-4 h-4" />
          Edit Faculty
        </button>
      </div>
    </div>
  );
};

export default FacultyDetails;