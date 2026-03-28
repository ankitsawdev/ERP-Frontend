// import React, { useState ,useEffect} from "react";
// import Modal from "../common/Modal";

// const DepartmentList = ({
//   departments,
//   onEdit,
//   onView,
//   onDelete,
//   onAssignHOD,
//   onRemoveHOD,
//   faculty,
// }) => {
//   const [showHODModal, setShowHODModal] = useState(false);
//   const [selectedDept, setSelectedDept] = useState(null);
//   const [selectedHOD, setSelectedHOD] = useState("");

//   const handleAssignClick = (department) => {
//     setSelectedDept(department);
//     setSelectedHOD(department.hodId || "");
//     setShowHODModal(true);
//   };

//   const handleAssignSubmit = () => {
//     if (selectedHOD) {
//       onAssignHOD(selectedDept.id, selectedHOD);
//     } else {
//       onRemoveHOD(selectedDept.id);
//     }
//     setShowHODModal(false);
//   };

//   return (
//     <>
//       <div className="bg-white rounded-lg shadow-md overflow-hidden">
//         <table className="min-w-full divide-y divide-gray-200">
//           <thead className="bg-gray-50">
//             <tr>
//               <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                 Code
//               </th>
//               <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                 Name
//               </th>
//               <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                 HOD
//               </th>
//               <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                 Created
//               </th>
//               <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
//                 Actions
//               </th>
//             </tr>
//           </thead>
//           <tbody className="bg-white divide-y divide-gray-200">
//             {departments.map((dept) => (
//               <tr key={dept.id} className="hover:bg-gray-50">
//                 <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
//                   {dept.code}
//                 </td>
//                 <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
//                   {dept.name}
//                 </td>
//                 <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
//                   {dept.hodName || (
//                     <button
//                       onClick={() => handleAssignClick(dept)}
//                       className="text-blue-600 hover:text-blue-800"
//                     >
//                       Assign HOD
//                     </button>
//                   )}
//                 </td>
//                 <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
//                   {new Date(dept.createdAt).toLocaleDateString()}
//                 </td>
//                 <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
//                   <button
//                     onClick={(e) => {
//                       e.preventDefault();
//                       e.stopPropagation();
//                        console.log('View button clicked for department:', dept); // Debug log
//                       onView(dept);
//                     }}
//                     className="text-blue-600 hover:text-blue-900 mr-3"
//                   >
//                     View
//                   </button>
//                   <button
//                     onClick={() => onEdit(dept)}
//                     className="text-green-600 hover:text-green-900 mr-3"
//                   >
//                     Edit
//                   </button>
//                   <button
//                     onClick={() => onDelete(dept)}
//                     className="text-red-600 hover:text-red-900"
//                   >
//                     Delete
//                   </button>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>

//       <Modal
//         isOpen={showHODModal}
//         onClose={() => setShowHODModal(false)}
//         title={`Assign HOD for ${selectedDept?.name}`}
//         size="md"
//       >
//         <div className="space-y-4">
//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-2">
//               Select Head of Department
//             </label>
//             <select
//               value={selectedHOD}
//               onChange={(e) => setSelectedHOD(e.target.value)}
//               className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//             >
//               <option value="">None</option>
//               {faculty.map((f) => (
//                 <option key={f.id} value={f.id}>
//                   {f.name} - {f.designation}
//                 </option>
//               ))}
//             </select>
//           </div>
//           <div className="flex justify-end space-x-3">
//             <button
//               onClick={() => setShowHODModal(false)}
//               className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
//             >
//               Cancel
//             </button>
//             <button
//               onClick={handleAssignSubmit}
//               className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
//             >
//               Save
//             </button>
//           </div>
//         </div>
//       </Modal>
//     </>
//   );
// };

// export default DepartmentList;



import React, { useState } from "react";
import Modal from "../common/Modal";
import {
  BuildingOfficeIcon,
  EyeIcon,
  PencilIcon,
  TrashIcon,
  UserPlusIcon,
  XMarkIcon,
  CheckIcon
} from "@heroicons/react/24/outline";

const DepartmentList = ({
  departments,
  onEdit,
  onView,
  onDelete,
  onAssignHOD,
  onRemoveHOD,
  faculty,
}) => {
  const [showHODModal, setShowHODModal] = useState(false);
  const [selectedDept, setSelectedDept] = useState(null);
  const [selectedHOD, setSelectedHOD] = useState("");

  const handleAssignClick = (department) => {
    setSelectedDept(department);
    setSelectedHOD(department.hodId || "");
    setShowHODModal(true);
  };

  const handleAssignSubmit = () => {
    if (selectedHOD) {
      onAssignHOD(selectedDept.id, selectedHOD);
    } else {
      onRemoveHOD(selectedDept.id);
    }
    setShowHODModal(false);
  };

  return (
    <>
      <style>{`
        .departments-table-container {
          background: rgba(255,255,255,0.02);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 20px;
          overflow: hidden;
        }
        
        .departments-table {
          width: 100%;
          border-collapse: collapse;
        }
        
        .departments-table th {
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
        
        .departments-table td {
          padding: 16px 20px;
          font-size: 14px;
          color: rgba(255,255,255,0.8);
          border-bottom: 1px solid rgba(255,255,255,0.05);
        }
        
        .departments-table tr {
          transition: background 0.2s ease;
        }
        
        .departments-table tr:hover {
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
        
        .hod-button {
          background: rgba(59, 130, 246, 0.1);
          border: 1px solid rgba(59, 130, 246, 0.3);
          border-radius: 8px;
          padding: 4px 12px;
          font-size: 12px;
          font-weight: 500;
          color: #60a5fa;
          cursor: pointer;
          transition: all 0.2s ease;
        }
        
        .hod-button:hover {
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
        
        .modal-select {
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
        
        .modal-select:focus {
          outline: none;
          border-color: #7C3AED;
          box-shadow: 0 0 0 2px rgba(124, 58, 237, 0.2);
        }
        
        .modal-select option {
          background: #1a1a1f;
        }
      `}</style>

      <div className="departments-table-container">
        <table className="departments-table">
          <thead>
            <tr>
              <th>Code</th>
              <th>Name</th>
              <th>Head of Department</th>
              <th>Created</th>
              <th className="text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {departments.length === 0 ? (
              <tr>
                <td colSpan="5" className="empty-state">
                  <BuildingOfficeIcon className="w-12 h-12 mx-auto mb-3 opacity-50" />
                  <p>No departments found</p>
                </td>
              </tr>
            ) : (
              departments.map((dept) => (
                <tr key={dept.id}>
                  <td>
                    <span className="code-badge">{dept.code}</span>
                  </td>
                  <td className="font-medium text-white">{dept.name}</td>
                  <td>
                    {dept.hodName ? (
                      <span className="text-green-400">{dept.hodName}</span>
                    ) : (
                      <button
                        onClick={() => handleAssignClick(dept)}
                        className="hod-button flex items-center gap-1"
                      >
                        <UserPlusIcon className="w-3 h-3" />
                        Assign HOD
                      </button>
                    )}
                  </td>
                  <td className="text-sm text-gray-400">
                    {new Date(dept.createdAt).toLocaleDateString()}
                  </td>
                  <td className="text-right">
                    <button
                      onClick={() => onView(dept)}
                      className="action-btn text-blue-400 hover:text-blue-300"
                      title="View"
                    >
                      <EyeIcon className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => onEdit(dept)}
                      className="action-btn text-green-400 hover:text-green-300"
                      title="Edit"
                    >
                      <PencilIcon className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => onDelete(dept)}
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

      {/* HOD Assignment Modal */}
      <Modal
        isOpen={showHODModal}
        onClose={() => setShowHODModal(false)}
        title={`Assign Head of Department`}
        size="md"
      >
        <div className="space-y-6">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">
              Department
            </label>
            <div className="bg-gray-800/30 rounded-lg p-3 border border-gray-700">
              <p className="text-white font-medium">{selectedDept?.name}</p>
              <p className="text-sm text-gray-400">{selectedDept?.code}</p>
            </div>
          </div>
          
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">
              Select Head of Department
            </label>
            <select
              value={selectedHOD}
              onChange={(e) => setSelectedHOD(e.target.value)}
              className="modal-select"
            >
              <option value="">None (Remove HOD)</option>
              {faculty.map((f) => (
                <option key={f.id} value={f.id}>
                  {f.name} - {f.designation}
                </option>
              ))}
            </select>
          </div>
          
          <div className="flex justify-end gap-3 pt-4 border-t border-gray-700">
            <button
              onClick={() => setShowHODModal(false)}
              className="px-4 py-2 rounded-lg bg-gray-700 text-gray-300 hover:bg-gray-600 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleAssignSubmit}
              className="px-4 py-2 rounded-lg bg-gradient-to-r from-purple-500 to-blue-500 text-white hover:from-purple-600 hover:to-blue-600 transition-all flex items-center gap-2"
            >
              <CheckIcon className="w-4 h-4" />
              Save Assignment
            </button>
          </div>
        </div>
      </Modal>
    </>
  );
};

export default DepartmentList;