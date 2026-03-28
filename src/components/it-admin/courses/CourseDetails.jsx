// import React from "react";

// const CourseDetails = ({ course, onClose, onEdit, onAssign }) => {
//   if (!course) return null;

//   return (
//     <div className="space-y-4">
//       <div className="grid grid-cols-2 gap-4">
//         <div>
//           <label className="text-sm font-medium text-gray-500">Code</label>
//           <p className="text-gray-900">{course.code}</p>
//         </div>
//         <div>
//           <label className="text-sm font-medium text-gray-500">Name</label>
//           <p className="text-gray-900">{course.name}</p>
//         </div>
//         <div>
//           <label className="text-sm font-medium text-gray-500">
//             Department
//           </label>
//           <p className="text-gray-900">{course.departmentName}</p>
//         </div>
//         <div>
//           <label className="text-sm font-medium text-gray-500">Program</label>
//           <p className="text-gray-900">{course.programName}</p>
//         </div>
//         <div>
//           <label className="text-sm font-medium text-gray-500">Credits</label>
//           <p className="text-gray-900">{course.credits}</p>
//         </div>
//         <div>
//           <label className="text-sm font-medium text-gray-500">Semester</label>
//           <p className="text-gray-900">{course.semester}</p>
//         </div>
//         <div>
//           <label className="text-sm font-medium text-gray-500">
//             Assigned Faculty
//           </label>
//           <p className="text-gray-900">
//             {course.facultyName || "Not Assigned"}
//           </p>
//         </div>
//         <div>
//           <label className="text-sm font-medium text-gray-500">
//             Created At
//           </label>
//           <p className="text-gray-900">
//             {new Date(course.createdAt).toLocaleString()}
//           </p>
//         </div>
//         <div className="col-span-2">
//           <label className="text-sm font-medium text-gray-500">
//             Description
//           </label>
//           <p className="text-gray-900">
//             {course.description || "No description provided"}
//           </p>
//         </div>
//       </div>

//       <div className="flex justify-end space-x-3 pt-4">
//         <button
//           onClick={onClose}
//           className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
//         >
//           Close
//         </button>
//         {!course.facultyId && (
//           <button
//             onClick={onAssign}
//             className="px-4 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700"
//           >
//             Assign Faculty
//           </button>
//         )}
//         <button
//           onClick={onEdit}
//           className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
//         >
//           Edit Course
//         </button>
//       </div>
//     </div>
//   );
// };

// export default CourseDetails;




import React from 'react';
import {
  XMarkIcon,
  PencilIcon,
  CodeBracketIcon,
  AcademicCapIcon,
  BuildingOfficeIcon,
  BookOpenIcon,
  UserGroupIcon,
  CalendarIcon,
  DocumentTextIcon,
  UserPlusIcon,
  StarIcon
} from '@heroicons/react/24/outline';

const CourseDetails = ({ course, onClose, onEdit, onAssign }) => {
  if (!course) return null;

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

  const getFacultyStatusBadge = (hasFaculty) => {
    return hasFaculty
      ? 'bg-green-500/20 text-green-400 border-green-500/30'
      : 'bg-orange-500/20 text-orange-400 border-orange-500/30';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-br from-purple-500/10 to-blue-500/10 rounded-xl p-5 border border-purple-500/20">
        <div className="flex items-start gap-4">
          <div className="flex-shrink-0">
            <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center">
              <BookOpenIcon className="w-7 h-7 text-white" />
            </div>
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-3 flex-wrap">
              <h3 className="text-xl font-bold text-white">{course.name}</h3>
              <span className="px-2.5 py-1 bg-purple-500/20 text-purple-400 rounded-lg text-xs font-mono">
                {course.code}
              </span>
              <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium border ${getFacultyStatusBadge(course.facultyId)}`}>
                <UserGroupIcon className="w-3 h-3" />
                {course.facultyName ? 'Faculty Assigned' : 'No Faculty Assigned'}
              </span>
            </div>
            <p className="text-sm text-gray-400 mt-1">Course Information</p>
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
        <DetailItem icon={CodeBracketIcon} label="Course Code" value={course.code} />
        <DetailItem icon={BookOpenIcon} label="Course Name" value={course.name} />
        <DetailItem icon={BuildingOfficeIcon} label="Department" value={course.departmentName} />
        <DetailItem icon={AcademicCapIcon} label="Program" value={course.programName} />
        <DetailItem icon={StarIcon} label="Credits" value={`${course.credits} Credits`} />
        <DetailItem icon={CalendarIcon} label="Semester" value={`Semester ${course.semester}`} />
        <DetailItem icon={UserGroupIcon} label="Assigned Faculty" value={course.facultyName || 'Not Assigned'} />
        <DetailItem icon={CalendarIcon} label="Created At" value={new Date(course.createdAt).toLocaleString()} />
        <div className="md:col-span-2">
          <DetailItem icon={DocumentTextIcon} label="Description" value={course.description || 'No description provided'} />
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex justify-end gap-3 pt-4 border-t border-gray-700">
        <button
          onClick={onClose}
          className="px-4 py-2 rounded-lg bg-gray-700 text-gray-300 hover:bg-gray-600 transition-colors"
        >
          Close
        </button>
        {!course.facultyId && (
          <button
            onClick={onAssign}
            className="px-4 py-2 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:from-purple-600 hover:to-pink-600 transition-all flex items-center gap-2"
          >
            <UserPlusIcon className="w-4 h-4" />
            Assign Faculty
          </button>
        )}
        <button
          onClick={onEdit}
          className="px-4 py-2 rounded-lg bg-gradient-to-r from-purple-500 to-blue-500 text-white hover:from-purple-600 hover:to-blue-600 transition-all flex items-center gap-2"
        >
          <PencilIcon className="w-4 h-4" />
          Edit Course
        </button>
      </div>
    </div>
  );
};

export default CourseDetails;