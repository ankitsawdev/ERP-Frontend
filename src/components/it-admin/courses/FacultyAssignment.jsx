// import React, { useState } from "react";

// const FacultyAssignment = ({ course, faculty, onAssign, onCancel }) => {
//   const [selectedFaculty, setSelectedFaculty] = useState(
//     course?.facultyId || "",
//   );

//   const handleSubmit = () => {
//     if (selectedFaculty) {
//       onAssign(course.id, selectedFaculty);
//     }
//   };

//   return (
//     <div className="space-y-4">
//       <div>
//         <label className="block text-sm font-medium text-gray-700 mb-2">
//           Select Faculty for {course?.name}
//         </label>
//         <select
//           value={selectedFaculty}
//           onChange={(e) => setSelectedFaculty(e.target.value)}
//           className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//         >
//           <option value="">Select a faculty member</option>
//           {faculty.map((f) => (
//             <option key={f.id} value={f.id}>
//               {f.name} - {f.designation} ({f.departmentName})
//             </option>
//           ))}
//         </select>
//       </div>
//       <div className="flex justify-end space-x-3">
//         <button
//           onClick={onCancel}
//           className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
//         >
//           Cancel
//         </button>
//         <button
//           onClick={handleSubmit}
//           disabled={!selectedFaculty}
//           className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
//         >
//           Assign
//         </button>
//       </div>
//     </div>
//   );
// };

// export default FacultyAssignment;



import React, { useState } from 'react';
import { UserGroupIcon, UserPlusIcon, XMarkIcon, CheckIcon } from '@heroicons/react/24/outline';

const FacultyAssignment = ({ course, faculty, onAssign, onCancel }) => {
  const [selectedFaculty, setSelectedFaculty] = useState(course?.facultyId || "");

  const handleSubmit = () => {
    if (selectedFaculty) {
      onAssign(course.id, selectedFaculty);
    }
  };

  return (
    <>
      <style>{`
        .assignment-container {
          font-family: 'DM Sans', sans-serif;
        }
        
        .course-info {
          background: rgba(124, 58, 237, 0.1);
          border: 1px solid rgba(124, 58, 237, 0.2);
          border-radius: 12px;
          padding: 16px;
          margin-bottom: 24px;
        }
        
        .select-field {
          width: 100%;
          padding: 10px 12px;
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 10px;
          color: white;
          font-size: 14px;
          cursor: pointer;
          transition: all 0.2s ease;
        }
        
        .select-field:focus {
          outline: none;
          border-color: #7C3AED;
          box-shadow: 0 0 0 2px rgba(124, 58, 237, 0.2);
        }
        
        .select-field option {
          background: #1a1a1f;
        }
        
        .btn-primary {
          padding: 10px 24px;
          background: linear-gradient(135deg, #7C3AED 0%, #2563EB 100%);
          border: none;
          border-radius: 10px;
          color: white;
          font-weight: 600;
          transition: all 0.2s ease;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 8px;
        }
        
        .btn-primary:hover:not(:disabled) {
          transform: translateY(-1px);
          box-shadow: 0 4px 12px rgba(124, 58, 237, 0.3);
        }
        
        .btn-primary:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }
        
        .btn-secondary {
          padding: 10px 20px;
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 10px;
          color: rgba(255,255,255,0.7);
          font-weight: 500;
          transition: all 0.2s ease;
          cursor: pointer;
        }
        
        .btn-secondary:hover {
          background: rgba(255,255,255,0.1);
          border-color: rgba(255,255,255,0.2);
          color: white;
        }
      `}</style>

      <div className="assignment-container">
        <div className="course-info">
          <div className="flex items-center gap-2 mb-2">
            <BookOpenIcon className="w-5 h-5 text-purple-400" />
            <span className="text-sm font-medium text-gray-300">Course:</span>
          </div>
          <p className="text-white font-medium">{course?.name}</p>
          <p className="text-sm text-gray-400 mt-1">Code: {course?.code}</p>
        </div>

        <div className="mb-6">
          <label className="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">
            Select Faculty Member *
          </label>
          <select
            value={selectedFaculty}
            onChange={(e) => setSelectedFaculty(e.target.value)}
            className="select-field"
          >
            <option value="">Select a faculty member</option>
            {faculty.map((f) => (
              <option key={f.id} value={f.id}>
                {f.name} - {f.designation} ({f.departmentName})
              </option>
            ))}
          </select>
        </div>

        <div className="flex justify-end gap-3">
          <button onClick={onCancel} className="btn-secondary">
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            disabled={!selectedFaculty}
            className="btn-primary"
          >
            <UserPlusIcon className="w-4 h-4" />
            Assign Faculty
          </button>
        </div>
      </div>
    </>
  );
};

export default FacultyAssignment;