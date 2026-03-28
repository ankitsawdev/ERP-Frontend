// import React from "react";
// import {
//   XMarkIcon,
//   PencilIcon,
//   EnvelopeIcon,
//   PhoneIcon,
//   BuildingOfficeIcon,
//   UserCircleIcon,
//   CalendarIcon,
//   ClockIcon,
//   ShieldCheckIcon,
//   IdentificationIcon,
// } from "@heroicons/react/24/outline";

// const ITAdminDetails = ({ admin, onClose, onEdit }) => {
//   if (!admin) return null;

//   const getStatusBadge = (status) => {
//     return status === "active"
//       ? "bg-green-500/20 text-green-400 border-green-500/30"
//       : "bg-red-500/20 text-red-400 border-red-500/30";
//   };

//   const DetailItem = ({ icon: Icon, label, value }) => (
//     <div className="bg-gray-800/30 rounded-xl p-4 border border-gray-700/50 hover:border-gray-600 transition-all">
//       <div className="flex items-center gap-2 mb-2">
//         <Icon className="w-4 h-4 text-purple-400" />
//         <label className="text-xs font-semibold uppercase tracking-wider text-gray-400">
//           {label}
//         </label>
//       </div>
//       <p className="text-gray-200 font-medium break-all">{value || "—"}</p>
//     </div>
//   );

//   return (
//     <>
//       <style>{`
//         .details-container {
//           font-family: 'DM Sans', sans-serif;
//         }
        
//         @keyframes slideIn {
//           from {
//             opacity: 0;
//             transform: translateY(10px);
//           }
//           to {
//             opacity: 1;
//             transform: translateY(0);
//           }
//         }
        
//         .animate-slide-in {
//           animation: slideIn 0.3s ease-out;
//         }
        
//         .profile-header {
//           background: linear-gradient(135deg, rgba(124, 58, 237, 0.1) 0%, rgba(37, 99, 235, 0.1) 100%);
//           border-radius: 20px;
//           padding: 24px;
//           margin-bottom: 24px;
//           border: 1px solid rgba(255,255,255,0.08);
//         }
        
//         .avatar-wrapper {
//           background: linear-gradient(135deg, #7C3AED 0%, #2563EB 100%);
//           padding: 3px;
//           border-radius: 50%;
//         }
        
//         .avatar-inner {
//           width: 64px;
//           height: 64px;
//           background: rgba(10, 10, 15, 0.9);
//           border-radius: 50%;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//         }
        
//         .status-badge {
//           display: inline-flex;
//           align-items: center;
//           gap: 6px;
//           padding: 5px 12px;
//           border-radius: 30px;
//           font-size: 12px;
//           font-weight: 600;
//           border: 1px solid;
//           backdrop-filter: blur(10px);
//         }
        
//         .action-button {
//           padding: 10px 20px;
//           border-radius: 12px;
//           font-weight: 500;
//           transition: all 0.2s ease;
//           cursor: pointer;
//           display: inline-flex;
//           align-items: center;
//           gap: 8px;
//         }
        
//         .action-button-secondary {
//           background: rgba(255, 255, 255, 0.05);
//           border: 1px solid rgba(255, 255, 255, 0.1);
//           color: rgba(255, 255, 255, 0.7);
//         }
        
//         .action-button-secondary:hover {
//           background: rgba(255, 255, 255, 0.1);
//           border-color: rgba(255, 255, 255, 0.2);
//           color: white;
//           transform: translateY(-1px);
//         }
        
//         .action-button-primary {
//           background: linear-gradient(135deg, #7C3AED 0%, #2563EB 100%);
//           border: none;
//           color: white;
//           box-shadow: 0 4px 12px rgba(124, 58, 237, 0.3);
//         }
        
//         .action-button-primary:hover {
//           transform: translateY(-2px);
//           box-shadow: 0 6px 20px rgba(124, 58, 237, 0.4);
//         }
        
//         .detail-grid {
//           display: grid;
//           grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
//           gap: 16px;
//           margin-bottom: 24px;
//         }
//       `}</style>

//       <div className="details-container animate-slide-in">
//         {/* Profile Header */}
//         <div className="profile-header">
//           <div className="flex items-center gap-4">
//             <div className="avatar-wrapper">
//               <div className="avatar-inner">
//                 <UserCircleIcon className="w-10 h-10 text-white" />
//               </div>
//             </div>
//             <div className="flex-1">
//               <div className="flex items-center gap-3 flex-wrap">
//                 <h3 className="text-xl font-bold text-white">{admin.name}</h3>
//                 <span
//                   className={`status-badge ${getStatusBadge(admin.status)}`}
//                 >
//                   <span
//                     className={`w-1.5 h-1.5 rounded-full ${admin.status === "active" ? "bg-green-400" : "bg-red-400"}`}
//                   ></span>
//                   {admin.status.charAt(0).toUpperCase() + admin.status.slice(1)}
//                 </span>
//               </div>
//               <p className="text-sm text-gray-400 mt-1">
//                 {admin.role || "IT Administrator"}
//               </p>
//             </div>
//             <button
//               onClick={onClose}
//               className="p-2 rounded-lg hover:bg-white/10 transition-colors"
//             >
//               <XMarkIcon className="w-5 h-5 text-gray-400" />
//             </button>
//           </div>
//         </div>

//         {/* Details Grid */}
//         <div className="detail-grid">
//           <DetailItem
//             icon={IdentificationIcon}
//             label="Full Name"
//             value={admin.name}
//           />
//           <DetailItem icon={EnvelopeIcon} label="Email" value={admin.email} />
//           <DetailItem
//             icon={PhoneIcon}
//             label="Phone Number"
//             value={admin.phone}
//           />
//           <DetailItem
//             icon={BuildingOfficeIcon}
//             label="Department"
//             value={admin.department}
//           />
//           <DetailItem
//             icon={ShieldCheckIcon}
//             label="Role"
//             value={admin.role || "IT Admin"}
//           />
//           <DetailItem
//             icon={CalendarIcon}
//             label="Created At"
//             value={new Date(admin.createdAt).toLocaleString()}
//           />
//           {admin.lastLogin && (
//             <DetailItem
//               icon={ClockIcon}
//               label="Last Login"
//               value={new Date(admin.lastLogin).toLocaleString()}
//             />
//           )}
//           {admin.updatedAt && (
//             <DetailItem
//               icon={ClockIcon}
//               label="Last Updated"
//               value={new Date(admin.updatedAt).toLocaleString()}
//             />
//           )}
//         </div>

//         {/* Action Buttons */}
//         <div className="flex justify-end gap-3 pt-4 border-t border-gray-700">
//           <button
//             onClick={onClose}
//             className="action-button action-button-secondary"
//           >
//             Close
//           </button>
//           <button
//             onClick={onEdit}
//             className="action-button action-button-primary"
//           >
//             <PencilIcon className="w-4 h-4" />
//             Edit Admin
//           </button>
//         </div>
//       </div>
//     </>
//   );
// };

// export default ITAdminDetails;



import React from 'react';
import { 
  XMarkIcon, 
  PencilIcon,
  EnvelopeIcon,
  PhoneIcon,
  BuildingOfficeIcon,
  UserCircleIcon,
  CalendarIcon,
  ClockIcon,
  ShieldCheckIcon,
  IdentificationIcon
} from '@heroicons/react/24/outline';

const ITAdminDetails = ({ admin, onClose, onEdit }) => {
  if (!admin) return null;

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
      {/* Profile Header */}
      <div className="bg-gradient-to-br from-purple-500/10 to-blue-500/10 rounded-xl p-5 border border-purple-500/20">
        <div className="flex items-start gap-4">
          <div className="flex-shrink-0">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 p-0.5">
              <div className="w-full h-full rounded-full bg-gray-900 flex items-center justify-center">
                <UserCircleIcon className="w-10 h-10 text-white" />
              </div>
            </div>
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-3 flex-wrap">
              <h3 className="text-xl font-bold text-white truncate">{admin.name}</h3>
              <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${getStatusBadge(admin.status)}`}>
                <span className={`w-1.5 h-1.5 rounded-full ${admin.status === 'active' ? 'bg-green-400' : 'bg-red-400'}`}></span>
                {admin.status.charAt(0).toUpperCase() + admin.status.slice(1)}
              </span>
            </div>
            <p className="text-sm text-gray-400 mt-1">{admin.role || 'IT Administrator'}</p>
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
        <DetailItem icon={IdentificationIcon} label="Full Name" value={admin.name} />
        <DetailItem icon={EnvelopeIcon} label="Email" value={admin.email} />
        <DetailItem icon={PhoneIcon} label="Phone Number" value={admin.phone} />
        <DetailItem icon={BuildingOfficeIcon} label="Department" value={admin.department} />
        <DetailItem icon={ShieldCheckIcon} label="Role" value={admin.role || 'IT Admin'} />
        <DetailItem icon={CalendarIcon} label="Created At" value={new Date(admin.createdAt).toLocaleString()} />
        {admin.lastLogin && (
          <DetailItem icon={ClockIcon} label="Last Login" value={new Date(admin.lastLogin).toLocaleString()} />
        )}
        {admin.updatedAt && (
          <DetailItem icon={ClockIcon} label="Last Updated" value={new Date(admin.updatedAt).toLocaleString()} />
        )}
      </div>

      {/* Action Buttons */}
      <div className="flex justify-end gap-3 pt-4 border-t border-gray-700 sticky bottom-0 bg-gradient-to-br from-gray-900 to-gray-800 pb-2">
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
          Edit Admin
        </button>
      </div>
    </div>
  );
};

export default ITAdminDetails;