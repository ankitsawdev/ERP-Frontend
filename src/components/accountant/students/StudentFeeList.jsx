// import React, { useState } from 'react';

// const StudentFeeList = ({ students, onView, onRecordPayment, filters, onFilterChange, onClearFilters }) => {
//   const [localFilters, setLocalFilters] = useState(filters);

//   const handleFilterChange = (e) => {
//     const { name, value } = e.target;
//     setLocalFilters({ ...localFilters, [name]: value });
//   };

//   const applyFilters = () => {
//     onFilterChange(localFilters);
//   };

//   const resetFilters = () => {
//     const emptyFilters = { department: '', program: '', status: '', search: '' };
//     setLocalFilters(emptyFilters);
//     onClearFilters();
//   };

//   const statusColors = {
//     Paid: 'bg-green-100 text-green-800',
//     'Partially Paid': 'bg-yellow-100 text-yellow-800',
//     Pending: 'bg-red-100 text-red-800'
//   };

//   return (
//     <div className="bg-white rounded-lg shadow-md overflow-hidden">
//       <div className="p-4 border-b border-gray-200 bg-gray-50">
//         <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
//           <div><label className="block text-sm font-medium text-gray-700 mb-1">Department</label><input type="text" name="department" value={localFilters.department} onChange={handleFilterChange} className="w-full px-3 py-2 border border-gray-300 rounded-md" placeholder="Department" /></div>
//           <div><label className="block text-sm font-medium text-gray-700 mb-1">Program</label><input type="text" name="program" value={localFilters.program} onChange={handleFilterChange} className="w-full px-3 py-2 border border-gray-300 rounded-md" placeholder="Program" /></div>
//           <div><label className="block text-sm font-medium text-gray-700 mb-1">Status</label><select name="status" value={localFilters.status} onChange={handleFilterChange} className="w-full px-3 py-2 border border-gray-300 rounded-md"><option value="">All</option><option value="Paid">Paid</option><option value="Partially Paid">Partially Paid</option><option value="Pending">Pending</option></select></div>
//           <div><label className="block text-sm font-medium text-gray-700 mb-1">Search</label><input type="text" name="search" value={localFilters.search} onChange={handleFilterChange} placeholder="Name/ID" className="w-full px-3 py-2 border border-gray-300 rounded-md" /></div>
//           <div className="flex items-end space-x-2"><button onClick={applyFilters} className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">Apply</button><button onClick={resetFilters} className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50">Reset</button></div>
//         </div>
//       </div>
//       <div className="overflow-x-auto">
//         <table className="min-w-full divide-y divide-gray-200">
//           <thead className="bg-gray-50">
//             <tr><th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Student ID</th><th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th><th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Program</th><th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Total Fee</th><th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Paid</th><th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Due</th><th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th><th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">Actions</th></tr>
//           </thead>
//           <tbody>
//             {students.map(s => (
//               <tr key={s.id} className="hover:bg-gray-50">
//                 <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{s.studentId}</td>
//                 <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{s.studentName}</td>
//                 <td className="px-6 py-4 text-sm text-gray-600">{s.program}</td>
//                 <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">₹{s.totalFee.toLocaleString()}</td>
//                 <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">₹{s.paidAmount.toLocaleString()}</td>
//                 <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">₹{s.dueAmount.toLocaleString()}</td>
//                 <td className="px-6 py-4 whitespace-nowrap"><span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${statusColors[s.status]}`}>{s.status}</span></td>
//                 <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
//                   <button onClick={() => onView(s)} className="text-blue-600 hover:text-blue-900 mr-3">View</button>
//                   <button onClick={() => onRecordPayment(s)} className="text-green-600 hover:text-green-900">Record Payment</button>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

// export default StudentFeeList;


import React, { useState } from 'react';
import {
  MagnifyingGlassIcon,
  XMarkIcon,
  EyeIcon,
  CurrencyRupeeIcon,
  BuildingOfficeIcon,
  AcademicCapIcon,
  UserIcon
} from '@heroicons/react/24/outline';

const StudentFeeList = ({ students, onView, onRecordPayment, filters, onFilterChange, onClearFilters }) => {
  const [localFilters, setLocalFilters] = useState(filters);

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setLocalFilters({ ...localFilters, [name]: value });
  };

  const applyFilters = () => {
    onFilterChange(localFilters);
  };

  const resetFilters = () => {
    const emptyFilters = { department: '', program: '', status: '', search: '' };
    setLocalFilters(emptyFilters);
    onClearFilters();
  };

  const statusConfig = {
    Paid: { color: 'text-green-400', bg: 'bg-green-500/20', border: 'border-green-500/30' },
    'Partially Paid': { color: 'text-yellow-400', bg: 'bg-yellow-500/20', border: 'border-yellow-500/30' },
    Pending: { color: 'text-red-400', bg: 'bg-red-500/20', border: 'border-red-500/30' }
  };

  return (
    <>
      <style>{`
        .student-fees-container {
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
        
        .payment-btn {
          padding: 6px 12px;
          background: linear-gradient(135deg, #10B981 0%, #059669 100%);
          border: none;
          border-radius: 8px;
          color: white;
          font-size: 12px;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.2s ease;
        }
        
        .payment-btn:hover {
          transform: translateY(-1px);
          box-shadow: 0 2px 8px rgba(16, 185, 129, 0.3);
        }
        
        .empty-state {
          text-align: center;
          padding: 60px 20px;
          color: rgba(255,255,255,0.4);
        }
        
        .amount-cell {
          font-family: monospace;
          font-weight: 600;
          color: #a78bfa;
        }
      `}</style>

      <div className="student-fees-container">
        <div className="filter-bar">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            <div className="relative">
              <BuildingOfficeIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-500" />
              <input
                type="text"
                name="department"
                value={localFilters.department}
                onChange={handleFilterChange}
                placeholder="Department"
                className="filter-input pl-10"
              />
            </div>
            <div className="relative">
              <AcademicCapIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-500" />
              <input
                type="text"
                name="program"
                value={localFilters.program}
                onChange={handleFilterChange}
                placeholder="Program"
                className="filter-input pl-10"
              />
            </div>
            <div>
              <select
                name="status"
                value={localFilters.status}
                onChange={handleFilterChange}
                className="filter-select"
              >
                <option value="">All Status</option>
                <option value="Paid">Paid</option>
                <option value="Partially Paid">Partially Paid</option>
                <option value="Pending">Pending</option>
              </select>
            </div>
            <div className="relative">
              <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-500" />
              <input
                type="text"
                name="search"
                value={localFilters.search}
                onChange={handleFilterChange}
                placeholder="Search by name or ID..."
                className="filter-input pl-10"
              />
            </div>
            <div className="flex gap-2">
              <button onClick={applyFilters} className="btn-filter flex-1">
                Apply
              </button>
              <button onClick={resetFilters} className="btn-reset">
                <XMarkIcon className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="student-table">
            <thead>
              <tr>
                <th>Student ID</th>
                <th>Name</th>
                <th>Program</th>
                <th>Total Fee</th>
                <th>Paid</th>
                <th>Due</th>
                <th>Status</th>
                <th className="text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {students.length === 0 ? (
                <tr>
                  <td colSpan="8" className="empty-state">
                    <UserIcon className="w-12 h-12 mx-auto mb-3 opacity-50" />
                    <p>No student fee records found</p>
                  </td>
                </tr>
              ) : (
                students.map(s => {
                  const status = statusConfig[s.status] || statusConfig.Pending;
                  return (
                    <tr key={s.id}>
                      <td className="font-mono text-purple-400">{s.studentId}</td>
                      <td className="font-medium text-white">{s.studentName}</td>
                      <td className="text-gray-300">{s.program}</td>
                      <td className="amount-cell">₹{s.totalFee?.toLocaleString()}</td>
                      <td className="text-green-400">₹{s.paidAmount?.toLocaleString()}</td>
                      <td className="text-yellow-400">₹{s.dueAmount?.toLocaleString()}</td>
                      <td>
                        <span className={`status-badge ${status.bg} ${status.color} ${status.border}`}>
                          {s.status}
                        </span>
                      </td>
                      <td className="text-right">
                        <button
                          onClick={() => onView(s)}
                          className="action-btn text-blue-400 hover:text-blue-300"
                          title="View Details"
                        >
                          <EyeIcon className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => onRecordPayment(s)}
                          className="payment-btn ml-2"
                        >
                          Record Payment
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
};

export default StudentFeeList;