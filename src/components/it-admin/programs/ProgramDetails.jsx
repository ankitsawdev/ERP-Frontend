// import React from "react";

// const ProgramDetails = ({ program, onClose, onEdit }) => {
//   if (!program) return null;

//   return (
//     <div className="space-y-6">
//       {/* Header with icon and title */}
//       <div className="flex items-center space-x-2 border-b border-gray-200 pb-3">
//         <svg
//           className="w-6 h-6 text-blue-600"
//           fill="none"
//           stroke="currentColor"
//           viewBox="0 0 24 24"
//           xmlns="http://www.w3.org/2000/svg"
//         >
//           <path
//             strokeLinecap="round"
//             strokeLinejoin="round"
//             strokeWidth={2}
//             d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
//           />
//         </svg>
//         <h3 className="text-xl font-semibold text-gray-800">
//           Program Information
//         </h3>
//       </div>

//       {/* Details grid */}
//       <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
//         {/* Code */}
//         <div className="flex items-start space-x-3">
//           <svg
//             className="w-5 h-5 text-gray-400 mt-0.5"
//             fill="none"
//             stroke="currentColor"
//             viewBox="0 0 24 24"
//             xmlns="http://www.w3.org/2000/svg"
//           >
//             <path
//               strokeLinecap="round"
//               strokeLinejoin="round"
//               strokeWidth={2}
//               d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z"
//             />
//           </svg>
//           <div>
//             <p className="text-xs uppercase tracking-wider text-gray-500">
//               Code
//             </p>
//             <p className="text-gray-900 font-medium">{program.code}</p>
//           </div>
//         </div>

//         {/* Name */}
//         <div className="flex items-start space-x-3">
//           <svg
//             className="w-5 h-5 text-gray-400 mt-0.5"
//             fill="none"
//             stroke="currentColor"
//             viewBox="0 0 24 24"
//             xmlns="http://www.w3.org/2000/svg"
//           >
//             <path
//               strokeLinecap="round"
//               strokeLinejoin="round"
//               strokeWidth={2}
//               d="M7 20h10M5 8h14M5 12h14M5 16h14M9 4h6"
//             />
//           </svg>
//           <div>
//             <p className="text-xs uppercase tracking-wider text-gray-500">
//               Name
//             </p>
//             <p className="text-gray-900 font-medium">{program.name}</p>
//           </div>
//         </div>

//         {/* Department */}
//         <div className="flex items-start space-x-3">
//           <svg
//             className="w-5 h-5 text-gray-400 mt-0.5"
//             fill="none"
//             stroke="currentColor"
//             viewBox="0 0 24 24"
//             xmlns="http://www.w3.org/2000/svg"
//           >
//             <path
//               strokeLinecap="round"
//               strokeLinejoin="round"
//               strokeWidth={2}
//               d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
//             />
//           </svg>
//           <div>
//             <p className="text-xs uppercase tracking-wider text-gray-500">
//               Department
//             </p>
//             <p className="text-gray-900 font-medium">
//               {program.departmentName}
//             </p>
//           </div>
//         </div>

//         {/* Duration */}
//         <div className="flex items-start space-x-3">
//           <svg
//             className="w-5 h-5 text-gray-400 mt-0.5"
//             fill="none"
//             stroke="currentColor"
//             viewBox="0 0 24 24"
//             xmlns="http://www.w3.org/2000/svg"
//           >
//             <path
//               strokeLinecap="round"
//               strokeLinejoin="round"
//               strokeWidth={2}
//               d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
//             />
//           </svg>
//           <div>
//             <p className="text-xs uppercase tracking-wider text-gray-500">
//               Duration
//             </p>
//             <p className="text-gray-900 font-medium">
//               {program.duration} years
//             </p>
//           </div>
//         </div>

//         {/* Description */}
//         <div className="flex items-start space-x-3 col-span-1 sm:col-span-2">
//           <svg
//             className="w-5 h-5 text-gray-400 mt-0.5 flex-shrink-0"
//             fill="none"
//             stroke="currentColor"
//             viewBox="0 0 24 24"
//             xmlns="http://www.w3.org/2000/svg"
//           >
//             <path
//               strokeLinecap="round"
//               strokeLinejoin="round"
//               strokeWidth={2}
//               d="M4 6h16M4 10h16M4 14h16M4 18h16"
//             />
//           </svg>
//           <div>
//             <p className="text-xs uppercase tracking-wider text-gray-500">
//               Description
//             </p>
//             <p className="text-gray-900">
//               {program.description || "No description provided"}
//             </p>
//           </div>
//         </div>

//         {/* Created At */}
//         <div className="flex items-start space-x-3 col-span-1 sm:col-span-2">
//           <svg
//             className="w-5 h-5 text-gray-400 mt-0.5"
//             fill="none"
//             stroke="currentColor"
//             viewBox="0 0 24 24"
//             xmlns="http://www.w3.org/2000/svg"
//           >
//             <path
//               strokeLinecap="round"
//               strokeLinejoin="round"
//               strokeWidth={2}
//               d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
//             />
//           </svg>
//           <div>
//             <p className="text-xs uppercase tracking-wider text-gray-500">
//               Created At
//             </p>
//             <p className="text-gray-900">
//               {new Date(program.createdAt).toLocaleString()}
//             </p>
//           </div>
//         </div>
//       </div>

//       {/* Action Buttons */}
//       <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200">
//         <button
//           onClick={onClose}
//           className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors duration-200"
//         >
//           <svg
//             className="w-5 h-5"
//             fill="none"
//             stroke="currentColor"
//             viewBox="0 0 24 24"
//             xmlns="http://www.w3.org/2000/svg"
//           >
//             <path
//               strokeLinecap="round"
//               strokeLinejoin="round"
//               strokeWidth={2}
//               d="M6 18L18 6M6 6l12 12"
//             />
//           </svg>
//           <span>Close</span>
//         </button>
//         <button
//           onClick={onEdit}
//           className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200 shadow-sm hover:shadow"
//         >
//           <svg
//             className="w-5 h-5"
//             fill="none"
//             stroke="currentColor"
//             viewBox="0 0 24 24"
//             xmlns="http://www.w3.org/2000/svg"
//           >
//             <path
//               strokeLinecap="round"
//               strokeLinejoin="round"
//               strokeWidth={2}
//               d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
//             />
//           </svg>
//           <span>Edit Program</span>
//         </button>
//       </div>
//     </div>
//   );
// };

// export default ProgramDetails;




import React from 'react';
import {
  XMarkIcon,
  PencilIcon,
  CodeBracketIcon,
  AcademicCapIcon,
  BuildingOfficeIcon,
  ClockIcon,
  DocumentTextIcon,
  CalendarIcon
} from '@heroicons/react/24/outline';

const ProgramDetails = ({ program, onClose, onEdit }) => {
  if (!program) return null;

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
            <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center">
              <AcademicCapIcon className="w-7 h-7 text-white" />
            </div>
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-3 flex-wrap">
              <h3 className="text-xl font-bold text-white">{program.name}</h3>
              <span className="px-2.5 py-1 bg-purple-500/20 text-purple-400 rounded-lg text-xs font-mono">
                {program.code}
              </span>
            </div>
            <p className="text-sm text-gray-400 mt-1">Program Information</p>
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
        <DetailItem icon={CodeBracketIcon} label="Program Code" value={program.code} />
        <DetailItem icon={AcademicCapIcon} label="Program Name" value={program.name} />
        <DetailItem icon={BuildingOfficeIcon} label="Department" value={program.departmentName} />
        <DetailItem icon={ClockIcon} label="Duration" value={`${program.duration} years`} />
        <div className="md:col-span-2">
          <DetailItem icon={DocumentTextIcon} label="Description" value={program.description || 'No description provided'} />
        </div>
        <DetailItem icon={CalendarIcon} label="Created At" value={new Date(program.createdAt).toLocaleString()} />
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
          Edit Program
        </button>
      </div>
    </div>
  );
};

export default ProgramDetails;