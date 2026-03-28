// import React, { useState, useEffect } from 'react';
// import { getAdmissionsBySession, getAvailableSessions } from '../../../services/programAssistantService';

// const AdmissionSelector = ({ onSelect, selectedIds, onBulkCreate }) => {
//   const [sessions, setSessions] = useState([]);
//   const [selectedSession, setSelectedSession] = useState('');
//   const [admissions, setAdmissions] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [selectAll, setSelectAll] = useState(false);

//   useEffect(() => {
//     fetchSessions();
//   }, []);

//   useEffect(() => {
//     if (selectedSession) {
//       fetchAdmissions(selectedSession);
//     } else {
//       setAdmissions([]);
//     }
//   }, [selectedSession]);

//   const fetchSessions = async () => {
//     const sess = await getAvailableSessions();
//     setSessions(sess);
//   };

//   const fetchAdmissions = async (session) => {
//     setLoading(true);
//     const data = await getAdmissionsBySession(session);
//     setAdmissions(data);
//     setLoading(false);
//   };

//   const handleSelectAll = () => {
//     if (selectAll) {
//       onSelect([]);
//     } else {
//       onSelect(admissions.map(a => a.id));
//     }
//     setSelectAll(!selectAll);
//   };

//   const handleSelectAdmission = (id) => {
//     const newSelected = selectedIds.includes(id)
//       ? selectedIds.filter(i => i !== id)
//       : [...selectedIds, id];
//     onSelect(newSelected);
//     setSelectAll(newSelected.length === admissions.length);
//   };

//   const selectedAdmissions = admissions.filter(a => selectedIds.includes(a.id));

//   return (
//     <div className="space-y-4">
//       <div>
//         <label className="block text-sm font-medium text-gray-700 mb-2">Select Session</label>
//         <select
//           value={selectedSession}
//           onChange={(e) => setSelectedSession(e.target.value)}
//           className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//         >
//           <option value="">Choose a session</option>
//           {sessions.map(s => (
//             <option key={s} value={s}>{s}</option>
//           ))}
//         </select>
//       </div>

//       {selectedSession && (
//         <div>
//           <div className="flex justify-between items-center mb-2">
//             <h4 className="text-md font-medium">Admissions for {selectedSession}</h4>
//             <button
//               onClick={handleSelectAll}
//               className="text-sm text-blue-600 hover:text-blue-800"
//             >
//               {selectAll ? 'Deselect All' : 'Select All'}
//             </button>
//           </div>
//           {loading ? (
//             <div className="text-center py-4">Loading...</div>
//           ) : admissions.length === 0 ? (
//             <div className="text-center py-4 text-gray-500">No admissions found for this session.</div>
//           ) : (
//             <div className="border rounded-md overflow-auto max-h-80">
//               <table className="min-w-full divide-y divide-gray-200">
//                 <thead className="bg-gray-50">
//                   <tr>
//                     <th className="w-10 px-3 py-2"></th>
//                     <th className="px-3 py-2 text-left text-xs font-medium text-gray-500">Student</th>
//                     <th className="px-3 py-2 text-left text-xs font-medium text-gray-500">Program</th>
//                     <th className="px-3 py-2 text-left text-xs font-medium text-gray-500">Status</th>
//                   </tr>
//                 </thead>
//                 <tbody className="divide-y divide-gray-200">
//                   {admissions.map(adm => (
//                     <tr key={adm.id} className="hover:bg-gray-50">
//                       <td className="px-3 py-2">
//                         <input
//                           type="checkbox"
//                           checked={selectedIds.includes(adm.id)}
//                           onChange={() => handleSelectAdmission(adm.id)}
//                           className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
//                         />
//                       </td>
//                       <td className="px-3 py-2 text-sm">
//                         <div className="font-medium">{adm.studentName}</div>
//                         <div className="text-gray-500 text-xs">{adm.studentEmail}</div>
//                       </td>
//                       <td className="px-3 py-2 text-sm">{adm.program}</td>
//                       <td className="px-3 py-2 text-sm">
//                         <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
//                           adm.status === 'Admitted' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
//                         }`}>
//                           {adm.status}
//                         </span>
//                       </td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             </div>
//           )}
//         </div>
//       )}

//       {selectedIds.length > 0 && (
//         <div className="flex justify-end pt-4">
//           <button
//             onClick={() => onBulkCreate(selectedAdmissions)}
//             className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
//           >
//             Create {selectedIds.length} Student{selectedIds.length !== 1 ? 's' : ''}
//           </button>
//         </div>
//       )}
//     </div>
//   );
// };

// export default AdmissionSelector;



import React, { useState, useEffect } from 'react';
import { getAdmissionsBySession, getAvailableSessions } from '../../../services/programAssistantService';
import { 
  AcademicCapIcon, 
  UserCircleIcon, 
  CheckCircleIcon,
  ClockIcon,
  BuildingOfficeIcon
} from '@heroicons/react/24/outline';

const AdmissionSelector = ({ onSelect, selectedIds, onBulkCreate }) => {
  const [sessions, setSessions] = useState([]);
  const [selectedSession, setSelectedSession] = useState('');
  const [admissions, setAdmissions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectAll, setSelectAll] = useState(false);

  useEffect(() => {
    fetchSessions();
  }, []);

  useEffect(() => {
    if (selectedSession) {
      fetchAdmissions(selectedSession);
    } else {
      setAdmissions([]);
    }
  }, [selectedSession]);

  const fetchSessions = async () => {
    const sess = await getAvailableSessions();
    setSessions(sess);
  };

  const fetchAdmissions = async (session) => {
    setLoading(true);
    const data = await getAdmissionsBySession(session);
    setAdmissions(data);
    setLoading(false);
  };

  const handleSelectAll = () => {
    if (selectAll) {
      onSelect([]);
    } else {
      onSelect(admissions.map(a => a.id));
    }
    setSelectAll(!selectAll);
  };

  const handleSelectAdmission = (id) => {
    const newSelected = selectedIds.includes(id)
      ? selectedIds.filter(i => i !== id)
      : [...selectedIds, id];
    onSelect(newSelected);
    setSelectAll(newSelected.length === admissions.length);
  };

  const selectedAdmissions = admissions.filter(a => selectedIds.includes(a.id));

  const getStatusBadge = (status) => {
    if (status === 'Admitted') {
      return { icon: CheckCircleIcon, color: 'text-green-400', bg: 'bg-green-500/20', border: 'border-green-500/30' };
    }
    return { icon: ClockIcon, color: 'text-yellow-400', bg: 'bg-yellow-500/20', border: 'border-yellow-500/30' };
  };

  return (
    <>
      <style>{`
        .selector-container {
          font-family: 'DM Sans', sans-serif;
        }
        
        .session-select {
          width: 100%;
          padding: 10px 12px;
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 12px;
          color: white;
          font-size: 14px;
          cursor: pointer;
          transition: all 0.2s ease;
        }
        
        .session-select:focus {
          outline: none;
          border-color: #7C3AED;
          box-shadow: 0 0 0 2px rgba(124, 58, 237, 0.2);
        }
        
        .session-select option {
          background: #1a1a1f;
        }
        
        .admission-table {
          width: 100%;
          border-collapse: collapse;
        }
        
        .admission-table th {
          text-align: left;
          padding: 12px 16px;
          font-size: 11px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: rgba(255,255,255,0.5);
          border-bottom: 1px solid rgba(255,255,255,0.08);
        }
        
        .admission-table td {
          padding: 12px 16px;
          font-size: 13px;
          color: rgba(255,255,255,0.8);
          border-bottom: 1px solid rgba(255,255,255,0.05);
        }
        
        .admission-table tr {
          transition: background 0.2s ease;
        }
        
        .admission-table tr:hover {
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
        
        .checkbox-custom {
          width: 16px;
          height: 16px;
          border-radius: 4px;
          border: 1px solid rgba(255,255,255,0.3);
          background: rgba(255,255,255,0.05);
          cursor: pointer;
          transition: all 0.2s ease;
        }
        
        .checkbox-custom:checked {
          background: #7C3AED;
          border-color: #7C3AED;
        }
        
        .btn-bulk-create {
          padding: 10px 20px;
          background: linear-gradient(135deg, #7C3AED 0%, #2563EB 100%);
          border: none;
          border-radius: 12px;
          color: white;
          font-weight: 600;
          display: flex;
          align-items: center;
          gap: 8px;
          transition: all 0.2s ease;
          cursor: pointer;
        }
        
        .btn-bulk-create:hover {
          transform: translateY(-1px);
          box-shadow: 0 4px 12px rgba(124, 58, 237, 0.3);
        }
        
        .loading-spinner {
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 40px;
        }
        
        .empty-state {
          text-align: center;
          padding: 40px;
          color: rgba(255,255,255,0.4);
        }
      `}</style>

      <div className="selector-container space-y-6">
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">
            Select Session
          </label>
          <select
            value={selectedSession}
            onChange={(e) => setSelectedSession(e.target.value)}
            className="session-select"
          >
            <option value="">Choose a session</option>
            {sessions.map(s => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>

        {selectedSession && (
          <div>
            <div className="flex justify-between items-center mb-3">
              <h4 className="text-sm font-semibold text-white">Admissions for {selectedSession}</h4>
              {admissions.length > 0 && (
                <button
                  onClick={handleSelectAll}
                  className="text-xs text-purple-400 hover:text-purple-300 transition-colors"
                >
                  {selectAll ? 'Deselect All' : 'Select All'}
                </button>
              )}
            </div>
            
            {loading ? (
              <div className="loading-spinner">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-500"></div>
              </div>
            ) : admissions.length === 0 ? (
              <div className="empty-state">
                <AcademicCapIcon className="w-12 h-12 mx-auto mb-3 opacity-50" />
                <p>No admissions found for this session</p>
              </div>
            ) : (
              <div className="border border-gray-700 rounded-xl overflow-hidden">
                <table className="admission-table">
                  <thead>
                    <tr>
                      <th className="w-10"></th>
                      <th>Student</th>
                      <th>Program</th>
                      <th>Department</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {admissions.map(adm => {
                      const statusConfig = getStatusBadge(adm.status);
                      const StatusIcon = statusConfig.icon;
                      return (
                        <tr key={adm.id}>
                          <td className="text-center">
                            <input
                              type="checkbox"
                              checked={selectedIds.includes(adm.id)}
                              onChange={() => handleSelectAdmission(adm.id)}
                              className="checkbox-custom"
                            />
                          </td>
                          <td>
                            <div className="flex items-center gap-2">
                              <UserCircleIcon className="w-8 h-8 text-purple-400" />
                              <div>
                                <div className="font-medium text-white">{adm.studentName}</div>
                                <div className="text-xs text-gray-500">{adm.studentEmail}</div>
                              </div>
                            </div>
                          </td>
                          <td className="text-gray-300">{adm.program}</td>
                          <td>
                            <span className="inline-flex items-center gap-1 text-sm text-gray-300">
                              <BuildingOfficeIcon className="w-3 h-3" />
                              {adm.department}
                            </span>
                          </td>
                          <td>
                            <span className={`status-badge ${statusConfig.bg} ${statusConfig.color} ${statusConfig.border}`}>
                              <StatusIcon className="w-3 h-3" />
                              {adm.status}
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {selectedIds.length > 0 && (
          <div className="flex justify-end pt-4 border-t border-gray-700">
            <button
              onClick={() => onBulkCreate(selectedAdmissions)}
              className="btn-bulk-create"
            >
              <AcademicCapIcon className="w-4 h-4" />
              Create {selectedIds.length} Student{selectedIds.length !== 1 ? 's' : ''}
            </button>
          </div>
        )}
      </div>
    </>
  );
};

export default AdmissionSelector;