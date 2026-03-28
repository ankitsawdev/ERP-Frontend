// import React from 'react';

// const ProgramList = ({ programs, onEdit, onView, onDelete }) => {
//   return (
//     <div className="bg-white rounded-lg shadow-md overflow-hidden">
//       <table className="min-w-full divide-y divide-gray-200">
//         <thead className="bg-gray-50">
//           <tr>
//             <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Code</th>
//             <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
//             <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Department</th>
//             <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Duration</th>
//             <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
//           </tr>
//         </thead>
//         <tbody className="bg-white divide-y divide-gray-200">
//           {programs.map((program) => (
//             <tr key={program.id} className="hover:bg-gray-50">
//               <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{program.code}</td>
//               <td className="px-6 py-4 text-sm text-gray-600">{program.name}</td>
//               <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{program.departmentName}</td>
//               <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{program.duration} years</td>
//               <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
//                 <button
//                   onClick={() => onView(program)}
//                   className="text-blue-600 hover:text-blue-900 mr-3"
//                 >
//                   View
//                 </button>
//                 <button
//                   onClick={() => onEdit(program)}
//                   className="text-green-600 hover:text-green-900 mr-3"
//                 >
//                   Edit
//                 </button>
//                 <button
//                   onClick={() => onDelete(program)}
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

// export default ProgramList;



import React from 'react';
import {
  AcademicCapIcon,
  EyeIcon,
  PencilIcon,
  TrashIcon,
  ClockIcon
} from '@heroicons/react/24/outline';

const ProgramList = ({ programs, onEdit, onView, onDelete }) => {
  return (
    <>
      <style>{`
        .programs-table-container {
          background: rgba(255,255,255,0.02);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 20px;
          overflow: hidden;
        }
        
        .programs-table {
          width: 100%;
          border-collapse: collapse;
        }
        
        .programs-table th {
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
        
        .programs-table td {
          padding: 16px 20px;
          font-size: 14px;
          color: rgba(255,255,255,0.8);
          border-bottom: 1px solid rgba(255,255,255,0.05);
        }
        
        .programs-table tr {
          transition: background 0.2s ease;
        }
        
        .programs-table tr:hover {
          background: rgba(255,255,255,0.03);
        }
        
        .code-badge {
          display: inline-block;
          padding: 4px 10px;
          background: rgba(124, 58, 237, 0.2);
          border: 1px solid rgba(124, 58, 237, 0.3);
          border-radius: 8px;
          font-family: monospace;
          font-size: 12px;
          font-weight: 600;
          color: #a78bfa;
        }
        
        .duration-badge {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          padding: 4px 10px;
          background: rgba(16, 185, 129, 0.1);
          border: 1px solid rgba(16, 185, 129, 0.3);
          border-radius: 8px;
          font-size: 12px;
          font-weight: 500;
          color: #6ee7b7;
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

      <div className="programs-table-container">
        <table className="programs-table">
          <thead>
            <tr>
              <th>Code</th>
              <th>Name</th>
              <th>Department</th>
              <th>Duration</th>
              <th className="text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {programs.length === 0 ? (
              <tr>
                <td colSpan="5" className="empty-state">
                  <AcademicCapIcon className="w-12 h-12 mx-auto mb-3 opacity-50" />
                  <p>No programs found</p>
                </td>
              </tr>
            ) : (
              programs.map((program) => (
                <tr key={program.id}>
                  <td>
                    <span className="code-badge">{program.code}</span>
                  </td>
                  <td className="font-medium text-white">{program.name}</td>
                  <td className="text-gray-300">{program.departmentName}</td>
                  <td>
                    <span className="duration-badge">
                      <ClockIcon className="w-3 h-3" />
                      {program.duration} years
                    </span>
                  </td>
                  <td className="text-right">
                    <button
                      onClick={() => onView(program)}
                      className="action-btn text-blue-400 hover:text-blue-300"
                      title="View"
                    >
                      <EyeIcon className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => onEdit(program)}
                      className="action-btn text-green-400 hover:text-green-300"
                      title="Edit"
                    >
                      <PencilIcon className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => onDelete(program)}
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

export default ProgramList;