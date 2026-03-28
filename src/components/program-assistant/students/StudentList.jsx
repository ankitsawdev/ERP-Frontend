// import React, { useState } from 'react';

// const StudentList = ({ students, onView, onEdit, onDelete, filters, onFilterChange, onClearFilters }) => {
//   const [localFilters, setLocalFilters] = useState(filters);

//   const handleFilterChange = (e) => {
//     const { name, value } = e.target;
//     setLocalFilters({ ...localFilters, [name]: value });
//   };

//   const applyFilters = () => {
//     onFilterChange(localFilters);
//   };

//   const resetFilters = () => {
//     const emptyFilters = { department: '', search: '' };
//     setLocalFilters(emptyFilters);
//     onClearFilters();
//   };

//   return (
//     <div className="bg-white rounded-lg shadow-md overflow-hidden">
//       <div className="p-4 border-b border-gray-200 bg-gray-50">
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-1">Department</label>
//             <select
//               name="department"
//               value={localFilters.department}
//               onChange={handleFilterChange}
//               className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//             >
//               <option value="">All Departments</option>
//               <option value="Computer Science">Computer Science</option>
//               <option value="Business Administration">Business Administration</option>
//             </select>
//           </div>
//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-1">Search</label>
//             <input
//               type="text"
//               name="search"
//               value={localFilters.search}
//               onChange={handleFilterChange}
//               placeholder="Name, Email, Student ID"
//               className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//             />
//           </div>
//           <div className="flex items-end space-x-2">
//             <button
//               onClick={applyFilters}
//               className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
//             >
//               Apply
//             </button>
//             <button
//               onClick={resetFilters}
//               className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
//             >
//               Reset
//             </button>
//           </div>
//         </div>
//       </div>

//       <div className="overflow-x-auto">
//         <table className="min-w-full divide-y divide-gray-200">
//           <thead className="bg-gray-50">
//             <tr>
//               <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Student ID</th>
//               <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
//               <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Email</th>
//               <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Department</th>
//               <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Program</th>
//               <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">Actions</th>
//             </tr>
//           </thead>
//           <tbody className="bg-white divide-y divide-gray-200">
//             {students.length === 0 ? (
//               <tr>
//                 <td colSpan="6" className="px-6 py-4 text-center text-gray-500">No students found.</td>
//               </tr>
//             ) : (
//               students.map((student) => (
//                 <tr key={student.id} className="hover:bg-gray-50">
//                   <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{student.studentId}</td>
//                   <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{student.name}</td>
//                   <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{student.email}</td>
//                   <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{student.department}</td>
//                   <td className="px-6 py-4 text-sm text-gray-600">{student.program}</td>
//                   <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
//                     <button
//                       onClick={() => onView(student)}
//                       className="text-blue-600 hover:text-blue-900 mr-3"
//                     >
//                       View
//                     </button>
//                     <button
//                       onClick={() => onEdit(student)}
//                       className="text-green-600 hover:text-green-900 mr-3"
//                     >
//                       Edit
//                     </button>
//                     <button
//                       onClick={() => onDelete(student)}
//                       className="text-red-600 hover:text-red-900"
//                     >
//                       Delete
//                     </button>
//                   </td>
//                 </tr>
//               ))
//             )}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

// export default StudentList;


import React, { useState } from 'react';
import {
  EyeIcon,
  PencilIcon,
  TrashIcon,
  MagnifyingGlassIcon,
  XMarkIcon,
  UserCircleIcon,
  EnvelopeIcon,
  PhoneIcon,
  AcademicCapIcon,
  CalendarIcon,
  BuildingOfficeIcon   
} from '@heroicons/react/24/outline';

const StudentList = ({ students, onView, onEdit, onDelete, filters, onFilterChange, onClearFilters }) => {
  const [localFilters, setLocalFilters] = useState(filters);

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setLocalFilters({ ...localFilters, [name]: value });
  };

  const applyFilters = () => {
    onFilterChange(localFilters);
  };

  const resetFilters = () => {
    const emptyFilters = { department: '', search: '' };
    setLocalFilters(emptyFilters);
    onClearFilters();
  };

  return (
    <>
      <style>{`
        .student-table-container {
          background: rgba(255,255,255,0.02);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 20px;
          overflow: hidden;
        }
        
        .filter-bar {
          padding: 20px;
          border-bottom: 1px solid rgba(255,255,255,0.08);
          background: rgba(255,255,255,0.02);
        }
        
        .filter-input {
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 12px;
          padding: 10px 12px 10px 36px;
          color: white;
          font-size: 14px;
          width: 100%;
          transition: all 0.2s ease;
        }
        
        .filter-input:focus {
          outline: none;
          border-color: #7C3AED;
          background: rgba(255,255,255,0.08);
        }
        
        .filter-select {
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 12px;
          padding: 10px 12px;
          color: white;
          font-size: 14px;
          width: 100%;
          cursor: pointer;
        }
        
        .filter-select:focus {
          outline: none;
          border-color: #7C3AED;
        }
        
        .btn-filter {
          padding: 10px 20px;
          background: linear-gradient(135deg, #7C3AED 0%, #2563EB 100%);
          border: none;
          border-radius: 12px;
          color: white;
          font-weight: 600;
          transition: all 0.2s ease;
          cursor: pointer;
        }
        
        .btn-filter:hover {
          transform: translateY(-1px);
          box-shadow: 0 4px 12px rgba(124, 58, 237, 0.3);
        }
        
        .btn-reset {
          padding: 10px 20px;
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 12px;
          color: rgba(255,255,255,0.7);
          font-weight: 500;
          transition: all 0.2s ease;
          cursor: pointer;
        }
        
        .btn-reset:hover {
          background: rgba(255,255,255,0.1);
          color: white;
        }
        
        .student-table {
          width: 100%;
          border-collapse: collapse;
        }
        
        .student-table th {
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
        
        .student-table td {
          padding: 16px 20px;
          font-size: 14px;
          color: rgba(255,255,255,0.8);
          border-bottom: 1px solid rgba(255,255,255,0.05);
        }
        
        .student-table tr {
          transition: background 0.2s ease;
        }
        
        .student-table tr:hover {
          background: rgba(255,255,255,0.03);
        }
        
        .student-badge {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 4px 10px;
          background: rgba(124, 58, 237, 0.2);
          border: 1px solid rgba(124, 58, 237, 0.3);
          border-radius: 8px;
          font-size: 11px;
          font-weight: 500;
          color: #a78bfa;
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

      <div className="student-table-container">
        {/* Filter Bar */}
        <div className="filter-bar">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="relative">
              <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-500" />
              <input
                type="text"
                name="search"
                value={localFilters.search}
                onChange={handleFilterChange}
                placeholder="Search by name, email, or program..."
                className="filter-input"
              />
            </div>
            <div>
              <input
                type="text"
                name="department"
                value={localFilters.department}
                onChange={handleFilterChange}
                placeholder="Department"
                className="filter-input"
              />
            </div>
            <div className="flex gap-2">
              <button onClick={applyFilters} className="btn-filter flex-1">
                Apply Filters
              </button>
              <button onClick={resetFilters} className="btn-reset">
                <XMarkIcon className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="student-table">
            <thead>
              <tr>
                <th>Student Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Program</th>
                <th>Department</th>
                <th>Enrollment Date</th>
                <th className="text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {students.length === 0 ? (
                <tr>
                  <td colSpan="7" className="empty-state">
                    <UserCircleIcon className="w-12 h-12 mx-auto mb-3 opacity-50" />
                    <p>No students found</p>
                  </td>
                </tr>
              ) : (
                students.map((student) => (
                  <tr key={student.id}>
                    <td className="font-medium text-white">{student.name}</td>
                    <td className="text-gray-300">{student.email}</td>
                    <td className="text-gray-300">{student.phone}</td>
                    <td className="text-gray-300">{student.program}</td>
                    <td>
                      <span className="student-badge">
                        <BuildingOfficeIcon className="w-3 h-3" />
                        {student.department}
                      </span>
                    </td>
                    <td className="text-gray-300">
                      {new Date(student.enrollmentDate).toLocaleDateString()}
                    </td>
                    <td className="text-right">
                      <button
                        onClick={() => onView(student)}
                        className="action-btn text-blue-400 hover:text-blue-300"
                        title="View"
                      >
                        <EyeIcon className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => onEdit(student)}
                        className="action-btn text-green-400 hover:text-green-300"
                        title="Edit"
                      >
                        <PencilIcon className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => onDelete(student)}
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
      </div>
    </>
  );
};

export default StudentList;