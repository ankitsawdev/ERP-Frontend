// import React from "react";

// const CourseList = ({ courses, onEdit, onView, onDelete, onAssign }) => {
//   return (
//     <div className="bg-white rounded-lg shadow-md overflow-hidden">
//       <table className="min-w-full divide-y divide-gray-200">
//         <thead className="bg-gray-50">
//           <tr>
//             <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//               Code
//             </th>
//             <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//               Name
//             </th>
//             <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//               Department
//             </th>
//             <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//               Program
//             </th>
//             <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//               Credits
//             </th>
//             <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//               Faculty
//             </th>
//             <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
//               Actions
//             </th>
//           </tr>
//         </thead>
//         <tbody className="bg-white divide-y divide-gray-200">
//           {courses.map((course) => (
//             <tr key={course.id} className="hover:bg-gray-50">
//               <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
//                 {course.code}
//               </td>
//               <td className="px-6 py-4 text-sm text-gray-600">{course.name}</td>
//               <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
//                 {course.departmentName}
//               </td>
//               <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
//                 {course.programName}
//               </td>
//               <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
//                 {course.credits}
//               </td>
//               <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
//                 {course.facultyName || (
//                   <button
//                     onClick={() => onAssign(course)}
//                     className="text-blue-600 hover:text-blue-800"
//                   >
//                     Assign Faculty
//                   </button>
//                 )}
//               </td>
//               <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
//                 <button
//                   onClick={() => onView(course)}
//                   className="text-blue-600 hover:text-blue-900 mr-3"
//                 >
//                   View
//                 </button>
//                 <button
//                   onClick={() => onEdit(course)}
//                   className="text-green-600 hover:text-green-900 mr-3"
//                 >
//                   Edit
//                 </button>
//                 <button
//                   onClick={() => onDelete(course)}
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

// export default CourseList;



import React from 'react';
import {
  BookOpenIcon,
  EyeIcon,
  PencilIcon,
  TrashIcon,
  UserPlusIcon,
  StarIcon,
  CalendarIcon
} from '@heroicons/react/24/outline';

const CourseList = ({ courses, onEdit, onView, onDelete, onAssign }) => {
  return (
    <>
      <style>{`
        .courses-table-container {
          background: rgba(255,255,255,0.02);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 20px;
          overflow: hidden;
        }
        
        .courses-table {
          width: 100%;
          border-collapse: collapse;
        }
        
        .courses-table th {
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
        
        .courses-table td {
          padding: 16px 20px;
          font-size: 14px;
          color: rgba(255,255,255,0.8);
          border-bottom: 1px solid rgba(255,255,255,0.05);
        }
        
        .courses-table tr {
          transition: background 0.2s ease;
        }
        
        .courses-table tr:hover {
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
        
        .credits-badge {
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
        
        .semester-badge {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          padding: 4px 10px;
          background: rgba(245, 158, 11, 0.1);
          border: 1px solid rgba(245, 158, 11, 0.3);
          border-radius: 8px;
          font-size: 12px;
          font-weight: 500;
          color: #fcd34d;
        }
        
        .faculty-button {
          background: rgba(59, 130, 246, 0.1);
          border: 1px solid rgba(59, 130, 246, 0.3);
          border-radius: 8px;
          padding: 4px 12px;
          font-size: 12px;
          font-weight: 500;
          color: #60a5fa;
          cursor: pointer;
          transition: all 0.2s ease;
          display: inline-flex;
          align-items: center;
          gap: 4px;
        }
        
        .faculty-button:hover {
          background: rgba(59, 130, 246, 0.2);
          transform: translateY(-1px);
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

      <div className="courses-table-container">
        <table className="courses-table">
          <thead>
            <tr>
              <th>Code</th>
              <th>Name</th>
              <th>Department</th>
              <th>Program</th>
              <th>Credits</th>
              <th>Semester</th>
              <th>Faculty</th>
              <th className="text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {courses.length === 0 ? (
              <tr>
                <td colSpan="8" className="empty-state">
                  <BookOpenIcon className="w-12 h-12 mx-auto mb-3 opacity-50" />
                  <p>No courses found</p>
                </td>
              </tr>
            ) : (
              courses.map((course) => (
                <tr key={course.id}>
                  <td>
                    <span className="code-badge">{course.code}</span>
                  </td>
                  <td className="font-medium text-white">{course.name}</td>
                  <td className="text-gray-300">{course.departmentName}</td>
                  <td className="text-gray-300">{course.programName}</td>
                  <td>
                    <span className="credits-badge">
                      <StarIcon className="w-3 h-3" />
                      {course.credits}
                    </span>
                  </td>
                  <td>
                    <span className="semester-badge">
                      <CalendarIcon className="w-3 h-3" />
                      Sem {course.semester}
                    </span>
                  </td>
                  <td>
                    {course.facultyName ? (
                      <span className="text-green-400">{course.facultyName}</span>
                    ) : (
                      <button
                        onClick={() => onAssign(course)}
                        className="faculty-button"
                      >
                        <UserPlusIcon className="w-3 h-3" />
                        Assign
                      </button>
                    )}
                  </td>
                  <td className="text-right">
                    <button
                      onClick={() => onView(course)}
                      className="action-btn text-blue-400 hover:text-blue-300"
                      title="View"
                    >
                      <EyeIcon className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => onEdit(course)}
                      className="action-btn text-green-400 hover:text-green-300"
                      title="Edit"
                    >
                      <PencilIcon className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => onDelete(course)}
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

export default CourseList;