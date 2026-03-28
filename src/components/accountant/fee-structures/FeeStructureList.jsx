// import React, { useState } from 'react';

// const FeeStructureList = ({ feeStructures, onView, onEdit, onDelete, filters, onFilterChange, onClearFilters }) => {
//   const [localFilters, setLocalFilters] = useState(filters);

//   const handleFilterChange = (e) => {
//     const { name, value } = e.target;
//     setLocalFilters({ ...localFilters, [name]: value });
//   };

//   const applyFilters = () => {
//     onFilterChange(localFilters);
//   };

//   const resetFilters = () => {
//     const emptyFilters = { department: '', program: '', session: '' };
//     setLocalFilters(emptyFilters);
//     onClearFilters();
//   };

//   const departments = [...new Set(feeStructures.map(f => f.department))];
//   const programs = [...new Set(feeStructures.map(f => f.program))];
//   const sessions = [...new Set(feeStructures.map(f => f.session))];

//   return (
//     <div className="bg-white rounded-lg shadow-md overflow-hidden">
//       <div className="p-4 border-b border-gray-200 bg-gray-50">
//         <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-1">Department</label>
//             <select
//               name="department"
//               value={localFilters.department}
//               onChange={handleFilterChange}
//               className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//             >
//               <option value="">All</option>
//               {departments.map(d => <option key={d} value={d}>{d}</option>)}
//             </select>
//           </div>
//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-1">Program</label>
//             <select
//               name="program"
//               value={localFilters.program}
//               onChange={handleFilterChange}
//               className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//             >
//               <option value="">All</option>
//               {programs.map(p => <option key={p} value={p}>{p}</option>)}
//             </select>
//           </div>
//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-1">Session</label>
//             <select
//               name="session"
//               value={localFilters.session}
//               onChange={handleFilterChange}
//               className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//             >
//               <option value="">All</option>
//               {sessions.map(s => <option key={s} value={s}>{s}</option>)}
//             </select>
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
//               <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Department</th>
//               <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Program</th>
//               <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Session</th>
//               <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Total Fee</th>
//               <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Semester Fee</th>
//               <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">Actions</th>
//             </tr>
//           </thead>
//           <tbody>
//             {feeStructures.map((fs) => (
//               <tr key={fs.id} className="hover:bg-gray-50">
//                 <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{fs.department}</td>
//                 <td className="px-6 py-4 text-sm text-gray-900">{fs.program}</td>
//                 <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{fs.session}</td>
//                 <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">₹{fs.totalFee.toLocaleString()}</td>
//                 <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">₹{fs.semesterFee.toLocaleString()}</td>
//                 <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
//                   <button onClick={() => onView(fs)} className="text-blue-600 hover:text-blue-900 mr-3">View</button>
//                   <button onClick={() => onEdit(fs)} className="text-green-600 hover:text-green-900 mr-3">Edit</button>
//                   <button onClick={() => onDelete(fs)} className="text-red-600 hover:text-red-900">Delete</button>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

// export default FeeStructureList;


import React, { useState } from 'react';
import {
  EyeIcon,
  PencilIcon,
  TrashIcon,
  BuildingOfficeIcon,
  AcademicCapIcon,
  CalendarIcon,
  CurrencyRupeeIcon,
  FunnelIcon,
  XMarkIcon
} from '@heroicons/react/24/outline';

const FeeStructureList = ({ feeStructures, onView, onEdit, onDelete, filters, onFilterChange, onClearFilters }) => {
  const [localFilters, setLocalFilters] = useState(filters);
  const [showFilters, setShowFilters] = useState(false);

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setLocalFilters({ ...localFilters, [name]: value });
  };

  const applyFilters = () => {
    onFilterChange(localFilters);
  };

  const resetFilters = () => {
    const emptyFilters = { department: '', program: '', session: '' };
    setLocalFilters(emptyFilters);
    onClearFilters();
  };

  const departments = [...new Set(feeStructures.map(f => f.department))];
  const programs = [...new Set(feeStructures.map(f => f.program))];
  const sessions = [...new Set(feeStructures.map(f => f.session))];

  return (
    <>
      <style>{`
        .fee-structures-container {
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
        
        .filter-select option {
          background: #1a1a1f;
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
        
        .fee-table {
          width: 100%;
          border-collapse: collapse;
        }
        
        .fee-table th {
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
        
        .fee-table td {
          padding: 16px 20px;
          font-size: 14px;
          color: rgba(255,255,255,0.8);
          border-bottom: 1px solid rgba(255,255,255,0.05);
        }
        
        .fee-table tr {
          transition: background 0.2s ease;
        }
        
        .fee-table tr:hover {
          background: rgba(255,255,255,0.03);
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
        
        .fee-amount {
          font-family: monospace;
          font-weight: 600;
          color: #a78bfa;
        }
      `}</style>

      <div className="fee-structures-container">
        <div className="filter-bar">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <select
                name="department"
                value={localFilters.department}
                onChange={handleFilterChange}
                className="filter-select"
              >
                <option value="">All Departments</option>
                {departments.map(d => <option key={d} value={d}>{d}</option>)}
              </select>
            </div>
            <div>
              <select
                name="program"
                value={localFilters.program}
                onChange={handleFilterChange}
                className="filter-select"
              >
                <option value="">All Programs</option>
                {programs.map(p => <option key={p} value={p}>{p}</option>)}
              </select>
            </div>
            <div>
              <select
                name="session"
                value={localFilters.session}
                onChange={handleFilterChange}
                className="filter-select"
              >
                <option value="">All Sessions</option>
                {sessions.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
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

        <div className="overflow-x-auto">
          <table className="fee-table">
            <thead>
              <tr>
                <th>Department</th>
                <th>Program</th>
                <th>Session</th>
                <th>Total Fee</th>
                <th>Semester Fee</th>
                <th className="text-right">Actions</th>
               </tr>
            </thead>
            <tbody>
              {feeStructures.length === 0 ? (
                 <tr>
                  <td colSpan="6" className="empty-state">
                    <CurrencyRupeeIcon className="w-12 h-12 mx-auto mb-3 opacity-50" />
                    <p>No fee structures found</p>
                   </td>
                 </tr>
              ) : (
                feeStructures.map((fs) => (
                  <tr key={fs.id}>
                    <td className="font-medium text-white">{fs.department}</td>
                    <td className="text-gray-300">{fs.program}</td>
                    <td className="text-gray-300">{fs.session}</td>
                    <td className="fee-amount">₹{fs.totalFee?.toLocaleString()}</td>
                    <td className="fee-amount">₹{fs.semesterFee?.toLocaleString()}</td>
                    <td className="text-right">
                      <button
                        onClick={() => onView(fs)}
                        className="action-btn text-blue-400 hover:text-blue-300"
                        title="View"
                      >
                        <EyeIcon className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => onEdit(fs)}
                        className="action-btn text-green-400 hover:text-green-300"
                        title="Edit"
                      >
                        <PencilIcon className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => onDelete(fs)}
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

export default FeeStructureList;