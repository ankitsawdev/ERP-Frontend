// import React from 'react';

// const StudentList = ({ students }) => {
//   return (
//     <div className="bg-white rounded-lg shadow-md overflow-hidden">
//       <div className="p-4 border-b border-gray-200 bg-gray-50">
//         <h3 className="text-lg font-semibold text-gray-800">Enrolled Students</h3>
//       </div>
//       <div className="overflow-x-auto">
//         <table className="min-w-full divide-y divide-gray-200">
//           <thead className="bg-gray-50">
//             <tr>
//               <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Student ID</th>
//               <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
//               <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Email</th>
//             </tr>
//           </thead>
//           <tbody>
//             {students.map(student => (
//               <tr key={student.id}>
//                 <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{student.id}</td>
//                 <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{student.name}</td>
//                 <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{student.email}</td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

// export default StudentList;


import React from 'react';
import { UserGroupIcon, EnvelopeIcon, IdentificationIcon } from '@heroicons/react/24/outline';

const StudentList = ({ students }) => {
  return (
    <>
      <style>{`
        .students-container {
          background: rgba(255,255,255,0.02);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 20px;
          overflow: hidden;
        }
        
        .students-header {
          padding: 16px 20px;
          border-bottom: 1px solid rgba(255,255,255,0.08);
          background: rgba(255,255,255,0.02);
        }
        
        .students-table {
          width: 100%;
          border-collapse: collapse;
        }
        
        .students-table th {
          text-align: left;
          padding: 12px 20px;
          font-size: 11px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: rgba(255,255,255,0.5);
          border-bottom: 1px solid rgba(255,255,255,0.08);
        }
        
        .students-table td {
          padding: 12px 20px;
          font-size: 13px;
          color: rgba(255,255,255,0.8);
          border-bottom: 1px solid rgba(255,255,255,0.05);
        }
        
        .students-table tr {
          transition: background 0.2s ease;
        }
        
        .students-table tr:hover {
          background: rgba(255,255,255,0.03);
        }
        
        .empty-state {
          text-align: center;
          padding: 40px 20px;
          color: rgba(255,255,255,0.4);
        }
      `}</style>

      <div className="students-container">
        <div className="students-header">
          <h3 className="text-white font-semibold flex items-center gap-2">
            <UserGroupIcon className="w-5 h-5 text-purple-400" />
            Enrolled Students
          </h3>
          <p className="text-xs text-gray-400 mt-1">{students.length} students enrolled</p>
        </div>
        <div className="overflow-x-auto">
          <table className="students-table">
            <thead>
              <tr>
                <th>Student ID</th>
                <th>Name</th>
                <th>Email</th>
               </tr>
            </thead>
            <tbody>
              {students.length === 0 ? (
                <tr>
                  <td colSpan="3" className="empty-state">
                    <UserGroupIcon className="w-12 h-12 mx-auto mb-3 opacity-50" />
                    <p>No students enrolled in this course</p>
                  </td>
                </tr>
              ) : (
                students.map(student => (
                  <tr key={student.id}>
                    <td className="font-mono text-purple-400">{student.id}</td>
                    <td className="font-medium text-white">{student.name}</td>
                    <td className="text-gray-400">
                      <div className="flex items-center gap-1">
                        <EnvelopeIcon className="w-3 h-3" />
                        {student.email}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
};

export default StudentList;