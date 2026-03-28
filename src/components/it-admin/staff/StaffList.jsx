// import React from 'react';

// const StaffList = ({ staff, type, onEdit, onDelete }) => {
//   const getDisplayFields = () => {
//     switch (type) {
//       case 'accountants':
//       case 'librarians':
//         return ['name', 'email', 'phone', 'department', 'joiningDate', 'status'];
//       case 'programAssistants':
//         return ['name', 'email', 'phone', 'department', 'assignedPrograms', 'joiningDate', 'status'];
//       case 'studentAssistants':
//         return ['name', 'email', 'phone', 'department', 'role', 'joiningDate', 'status'];
//       default:
//         return ['name', 'email', 'phone', 'department', 'joiningDate', 'status'];
//     }
//   };

//   const fields = getDisplayFields();

//   return (
//     <div className="bg-white rounded-lg shadow-md overflow-hidden">
//       <table className="min-w-full divide-y divide-gray-200">
//         <thead className="bg-gray-50">
//           <tr>
//             {fields.map((field) => (
//               <th key={field} className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                 {field.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
//               </th>
//             ))}
//             <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
//               Actions
//             </th>
//           </tr>
//         </thead>
//         <tbody className="bg-white divide-y divide-gray-200">
//           {staff.map((member) => (
//             <tr key={member.id} className="hover:bg-gray-50">
//               {fields.map((field) => (
//                 <td key={field} className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
//                   {field === 'assignedPrograms' ? member[field]?.length || 0 : member[field] || '-'}
//                 </td>
//               ))}
//               <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
//                 <button
//                   onClick={() => onEdit(member)}
//                   className="text-green-600 hover:text-green-900 mr-3"
//                 >
//                   Edit
//                 </button>
//                 <button
//                   onClick={() => onDelete(member)}
//                   className="text-red-600 hover:text-red-900"
//                 >
//                   Delete
//                 </button>
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// };

// export default StaffList;


import React from 'react';
import {
  UserCircleIcon,
  PencilIcon,
  TrashIcon,
  EnvelopeIcon,
  PhoneIcon,
  BuildingOfficeIcon,
  CalendarIcon,
  BriefcaseIcon,
  AcademicCapIcon
} from '@heroicons/react/24/outline';

const StaffList = ({ staff, type, onEdit, onDelete }) => {
  const getDisplayFields = () => {
    switch (type) {
      case 'accountants':
      case 'librarians':
        return ['name', 'email', 'phone', 'department', 'joiningDate', 'status'];
      case 'programAssistants':
        return ['name', 'email', 'phone', 'department', 'assignedPrograms', 'joiningDate', 'status'];
      case 'studentAssistants':
        return ['name', 'email', 'phone', 'department', 'role', 'joiningDate', 'status'];
      default:
        return ['name', 'email', 'phone', 'department', 'joiningDate', 'status'];
    }
  };

  const fields = getDisplayFields();

  const getFieldIcon = (field) => {
    const icons = {
      name: UserCircleIcon,
      email: EnvelopeIcon,
      phone: PhoneIcon,
      department: BuildingOfficeIcon,
      joiningDate: CalendarIcon,
      status: null,
      role: BriefcaseIcon,
      assignedPrograms: AcademicCapIcon
    };
    return icons[field];
  };

  const getFieldValue = (member, field) => {
    if (field === 'assignedPrograms') {
      return member[field]?.length || 0;
    }
    return member[field] || '-';
  };

  const getStatusBadge = (status) => {
    return status === 'active' 
      ? 'bg-green-500/20 text-green-400 border-green-500/30' 
      : 'bg-red-500/20 text-red-400 border-red-500/30';
  };

  const getFieldLabel = (field) => {
    const labels = {
      name: 'Name',
      email: 'Email',
      phone: 'Phone',
      department: 'Department',
      joiningDate: 'Joined',
      status: 'Status',
      role: 'Role',
      assignedPrograms: 'Programs'
    };
    return labels[field] || field.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase());
  };

  return (
    <>
      <style>{`
        .staff-table-container {
          background: rgba(255,255,255,0.02);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 20px;
          overflow: hidden;
        }
        
        .staff-table {
          width: 100%;
          border-collapse: collapse;
        }
        
        .staff-table th {
          text-align: left;
          padding: 16px 20px;
          font-size: 11px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: rgba(255,255,255,0.5);
          border-bottom: 1px solid rgba(255,255,255,0.08);
          background: rgba(255,255,255,0.02);
        }
        
        .staff-table td {
          padding: 16px 20px;
          font-size: 14px;
          color: rgba(255,255,255,0.8);
          border-bottom: 1px solid rgba(255,255,255,0.05);
        }
        
        .staff-table tr {
          transition: background 0.2s ease;
        }
        
        .staff-table tr:hover {
          background: rgba(255,255,255,0.03);
        }
        
        .status-badge {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 4px 10px;
          border-radius: 20px;
          font-size: 11px;
          font-weight: 600;
          border: 1px solid;
        }
        
        .action-btn {
          padding: 6px;
          background: transparent;
          border: none;
          cursor: pointer;
          border-radius: 8px;
          transition: all 0.2s ease;
          margin: 0 4px;
        }
        
        .action-btn:hover {
          background: rgba(255,255,255,0.1);
          transform: scale(1.05);
        }
        
        .empty-state {
          text-align: center;
          padding: 60px 20px;
          color: rgba(255,255,255,0.4);
        }
        
        .programs-badge {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 4px 10px;
          background: rgba(124, 58, 237, 0.2);
          border: 1px solid rgba(124, 58, 237, 0.3);
          border-radius: 8px;
          font-size: 12px;
          font-weight: 500;
          color: #a78bfa;
        }
      `}</style>

      <div className="staff-table-container">
        <table className="staff-table">
          <thead>
            <tr>
              {fields.map((field) => (
                <th key={field}>{getFieldLabel(field)}</th>
              ))}
              <th className="text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {staff.length === 0 ? (
              <tr>
                <td colSpan={fields.length + 1} className="empty-state">
                  <UserCircleIcon className="w-12 h-12 mx-auto mb-3 opacity-50" />
                  <p>No staff members found</p>
                </td>
              </tr>
            ) : (
              staff.map((member) => (
                <tr key={member.id}>
                  {fields.map((field) => (
                    <td key={field}>
                      {field === 'status' ? (
                        <span className={`status-badge ${getStatusBadge(member[field])}`}>
                          <span className={`w-1.5 h-1.5 rounded-full ${member[field] === 'active' ? 'bg-green-400' : 'bg-red-400'}`}></span>
                          {member[field]}
                        </span>
                      ) : field === 'assignedPrograms' ? (
                        <span className="programs-badge">
                          <AcademicCapIcon className="w-3 h-3" />
                          {getFieldValue(member, field)} Programs
                        </span>
                      ) : (
                        <span className="flex items-center gap-2">
                          {getFieldIcon(field) && React.createElement(getFieldIcon(field), { className: "w-4 h-4 text-gray-500" })}
                          {getFieldValue(member, field)}
                        </span>
                      )}
                    </td>
                  ))}
                  <td className="text-right">
                    <button
                      onClick={() => onEdit(member)}
                      className="action-btn text-green-400 hover:text-green-300"
                      title="Edit"
                    >
                      <PencilIcon className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => onDelete(member)}
                      className="action-btn text-red-400 hover:text-red-300"
                      title="Delete"
                    >
                      <TrashIcon className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </>
  );
};

export default StaffList;