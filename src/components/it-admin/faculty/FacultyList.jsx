
// import React from 'react';

// const FacultyList = ({ faculty, onEdit, onView, onDelete, onAssignCourses }) => {
//   return (
//     <div className="bg-white rounded-lg shadow-md overflow-hidden">
//       <table className="min-w-full divide-y divide-gray-200">
//         <thead className="bg-gray-50">
//           <tr>
//             <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
//             <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
//             <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Department</th>
//             <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Designation</th>
//             <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Courses</th>
//             <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
//           </tr>
//         </thead>
//         <tbody className="bg-white divide-y divide-gray-200">
//           {faculty.map((member) => (
//             <tr key={member.id} className="hover:bg-gray-50">
//               <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{member.name}</td>
//               <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{member.email}</td>
//               <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{member.departmentName}</td>
//               <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{member.designation}</td>
//               <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
//                 {member.courses?.length || 0} courses
//                 {member.courses?.length > 0 && (
//                   <button
//                     onClick={() => onAssignCourses(member)}
//                     className="ml-2 text-blue-600 hover:text-blue-800 text-xs"
//                   >
//                     (View)
//                   </button>
//                 )}
//               </td>
//               <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
//                 <button
//                   onClick={() => onView(member)}
//                   className="text-blue-600 hover:text-blue-900 mr-3"
//                 >
//                   View
//                 </button>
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

// export default FacultyList;

import React from 'react';
import {
  UserCircleIcon,
  EyeIcon,
  PencilIcon,
  TrashIcon,
  BookOpenIcon,
  EnvelopeIcon,
  BuildingOfficeIcon,
  BriefcaseIcon
} from '@heroicons/react/24/outline';

const FacultyList = ({ faculty, onEdit, onView, onDelete, onAssignCourses }) => {
  const getStatusBadge = (status) => {
    return status === 'active' 
      ? 'bg-green-500/20 text-green-400 border-green-500/30' 
      : 'bg-red-500/20 text-red-400 border-red-500/30';
  };

  return (
    <>
      <style>{`
        .faculty-table-container {
          background: rgba(255,255,255,0.02);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 20px;
          overflow: hidden;
        }
        
        .faculty-table {
          width: 100%;
          border-collapse: collapse;
        }
        
        .faculty-table th {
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
        
        .faculty-table td {
          padding: 16px 20px;
          font-size: 14px;
          color: rgba(255,255,255,0.8);
          border-bottom: 1px solid rgba(255,255,255,0.05);
        }
        
        .faculty-table tr {
          transition: background 0.2s ease;
        }
        
        .faculty-table tr:hover {
          background: rgba(255,255,255,0.03);
        }
        
        .courses-badge {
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
        
        .view-courses-btn {
          margin-left: 8px;
          padding: 2px 8px;
          background: rgba(59, 130, 246, 0.1);
          border: 1px solid rgba(59, 130, 246, 0.3);
          border-radius: 6px;
          font-size: 10px;
          color: #60a5fa;
          cursor: pointer;
          transition: all 0.2s ease;
        }
        
        .view-courses-btn:hover {
          background: rgba(59, 130, 246, 0.2);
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
      `}</style>

      <div className="faculty-table-container">
        <table className="faculty-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Department</th>
              <th>Designation</th>
              <th>Courses</th>
              <th>Status</th>
              <th className="text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {faculty.length === 0 ? (
              <tr>
                <td colSpan="7" className="empty-state">
                  <UserCircleIcon className="w-12 h-12 mx-auto mb-3 opacity-50" />
                  <p>No faculty members found</p>
                </td>
              </tr>
            ) : (
              faculty.map((member) => (
                <tr key={member.id}>
                  <td className="font-medium text-white">{member.name}</td>
                  <td className="text-gray-300">{member.email}</td>
                  <td className="text-gray-300">{member.departmentName}</td>
                  <td className="text-gray-300">{member.designation}</td>
                  <td>
                    <span className="courses-badge">
                      <BookOpenIcon className="w-3 h-3" />
                      {member.courses?.length || 0} courses
                    </span>
                    {member.courses?.length > 0 && (
                      <button
                        onClick={() => onAssignCourses(member)}
                        className="view-courses-btn"
                      >
                        Manage
                      </button>
                    )}
                  </td>
                  <td>
                    <span className={`status-badge ${getStatusBadge(member.status)}`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${member.status === 'active' ? 'bg-green-400' : 'bg-red-400'}`}></span>
                      {member.status}
                    </span>
                  </td>
                  <td className="text-right">
                    <button
                      onClick={() => onView(member)}
                      className="action-btn text-blue-400 hover:text-blue-300"
                      title="View"
                    >
                      <EyeIcon className="w-4 h-4" />
                    </button>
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

export default FacultyList;