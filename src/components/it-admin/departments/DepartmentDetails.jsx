// import React from 'react';

// const DepartmentDetails = ({ department, onClose, onEdit }) => {
//   if (!department) return null;

//   return (
//     <div className="space-y-4">
//       <div className="grid grid-cols-2 gap-4">
//         <div>
//           <label className="text-sm font-medium text-gray-500">Code</label>
//           <p className="text-gray-900">{department.code}</p>
//         </div>
//         <div>
//           <label className="text-sm font-medium text-gray-500">Name</label>
//           <p className="text-gray-900">{department.name}</p>
//         </div>
//         <div>
//           <label className="text-sm font-medium text-gray-500">Head of Department</label>
//           <p className="text-gray-900">{department.hodName || 'Not Assigned'}</p>
//         </div>
//         <div>
//           <label className="text-sm font-medium text-gray-500">Created At</label>
//           <p className="text-gray-900">{new Date(department.createdAt).toLocaleString()}</p>
//         </div>
//         <div className="col-span-2">
//           <label className="text-sm font-medium text-gray-500">Description</label>
//           <p className="text-gray-900">{department.description || 'No description provided'}</p>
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
//           Edit Department
//         </button>
//       </div>
//     </div>
//   );
// };

// export default DepartmentDetails;



import React from 'react';
import {
  XMarkIcon,
  PencilIcon,
  BuildingOfficeIcon,
  CalendarIcon,
  UserCircleIcon,
  DocumentTextIcon,
  CodeBracketIcon
} from '@heroicons/react/24/outline';

const DepartmentDetails = ({ department, onClose, onEdit }) => {
  if (!department) return null;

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
              <BuildingOfficeIcon className="w-7 h-7 text-white" />
            </div>
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-3 flex-wrap">
              <h3 className="text-xl font-bold text-white">{department.name}</h3>
              <span className="px-2.5 py-1 bg-purple-500/20 text-purple-400 rounded-lg text-xs font-mono">
                {department.code}
              </span>
            </div>
            <p className="text-sm text-gray-400 mt-1">Department Information</p>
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
        <DetailItem icon={CodeBracketIcon} label="Department Code" value={department.code} />
        <DetailItem icon={BuildingOfficeIcon} label="Department Name" value={department.name} />
        <DetailItem icon={UserCircleIcon} label="Head of Department" value={department.hodName || 'Not Assigned'} />
        <DetailItem icon={CalendarIcon} label="Created At" value={new Date(department.createdAt).toLocaleString()} />
        <div className="md:col-span-2">
          <DetailItem icon={DocumentTextIcon} label="Description" value={department.description || 'No description provided'} />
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
        <button
          onClick={onEdit}
          className="px-4 py-2 rounded-lg bg-gradient-to-r from-purple-500 to-blue-500 text-white hover:from-purple-600 hover:to-blue-600 transition-all flex items-center gap-2"
        >
          <PencilIcon className="w-4 h-4" />
          Edit Department
        </button>
      </div>
    </div>
  );
};

export default DepartmentDetails;