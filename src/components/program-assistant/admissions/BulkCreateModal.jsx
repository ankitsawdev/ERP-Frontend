// import React, { useState } from 'react';
// import Modal from '../../it-admin/common/Modal';
// import LoadingSpinner from '../../it-admin/common/LoadingSpinner';
// import { programAssistantService } from '../../../services/programAssistantService';
// import AdmissionSelector from './AdmissionSelector';

// const BulkCreateModal = ({ isOpen, onClose, onSuccess }) => {
//   const [selectedSession, setSelectedSession] = useState('');
//   const [selectedIds, setSelectedIds] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [result, setResult] = useState(null);

//   const handleBulkCreate = async (admissions) => {
//     setLoading(true);
//     try {
//       const response = await programAssistantService.bulkCreateStudents(admissions);
//       setResult(response);
//       if (response.created.length > 0) {
//         onSuccess();
//       }
//     } catch (error) {
//       console.error(error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <Modal isOpen={isOpen} onClose={onClose} title="Bulk Create Students" size="xl">
//       {loading && <LoadingSpinner />}
//       {!loading && !result && (
//         <AdmissionSelector
//           selectedIds={selectedIds}
//           onSelect={setSelectedIds}
//           onBulkCreate={handleBulkCreate}
//         />
//       )}
//       {result && (
//         <div className="space-y-4">
//           <div className="bg-green-50 border border-green-200 rounded-md p-4">
//             <h4 className="font-medium text-green-800">Created: {result.created.length} students</h4>
//             <ul className="mt-2 text-sm text-green-700">
//               {result.created.map(s => (
//                 <li key={s.id}>{s.name} ({s.studentId})</li>
//               ))}
//             </ul>
//           </div>
//           {result.errors.length > 0 && (
//             <div className="bg-red-50 border border-red-200 rounded-md p-4">
//               <h4 className="font-medium text-red-800">Errors: {result.errors.length}</h4>
//               <ul className="mt-2 text-sm text-red-700">
//                 {result.errors.map(e => (
//                   <li key={e.admissionId}>Admission #{e.admissionId}: {e.error}</li>
//                 ))}
//               </ul>
//             </div>
//           )}
//           <div className="flex justify-end">
//             <button
//               onClick={() => {
//                 setResult(null);
//                 setSelectedIds([]);
//                 setSelectedSession('');
//                 onClose();
//               }}
//               className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
//             >
//               Close
//             </button>
//           </div>
//         </div>
//       )}
//     </Modal>
//   );
// };

// export default BulkCreateModal;


import React, { useState } from 'react';
import Modal from '../../it-admin/common/Modal';
import LoadingSpinner from '../../it-admin/common/LoadingSpinner';
import { programAssistantService } from '../../../services/programAssistantService';
import AdmissionSelector from './AdmissionSelector';
import { CheckCircleIcon, XCircleIcon, XMarkIcon } from '@heroicons/react/24/outline';

const BulkCreateModal = ({ isOpen, onClose, onSuccess }) => {
  const [selectedIds, setSelectedIds] = useState([]);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const handleBulkCreate = async (admissions) => {
    setLoading(true);
    try {
      const response = await programAssistantService.bulkCreateStudents(admissions);
      setResult(response);
      if (response.created.length > 0) {
        onSuccess();
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setResult(null);
    setSelectedIds([]);
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title="Bulk Create Students" size="xl">
      <>
        <style>{`
          .result-section {
            animation: fadeIn 0.3s ease-out;
          }
          
          @keyframes fadeIn {
            from {
              opacity: 0;
              transform: translateY(10px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
          
          .success-card {
            background: linear-gradient(135deg, rgba(16, 185, 129, 0.1) 0%, rgba(5, 150, 105, 0.05) 100%);
            border: 1px solid rgba(16, 185, 129, 0.3);
            border-radius: 16px;
            padding: 20px;
          }
          
          .error-card {
            background: linear-gradient(135deg, rgba(239, 68, 68, 0.1) 0%, rgba(220, 38, 38, 0.05) 100%);
            border: 1px solid rgba(239, 68, 68, 0.3);
            border-radius: 16px;
            padding: 20px;
          }
          
          .student-list {
            max-height: 300px;
            overflow-y: auto;
            margin-top: 12px;
          }
          
          .student-list::-webkit-scrollbar {
            width: 6px;
          }
          
          .student-list::-webkit-scrollbar-track {
            background: rgba(255,255,255,0.05);
            border-radius: 10px;
          }
          
          .student-list::-webkit-scrollbar-thumb {
            background: rgba(255,255,255,0.2);
            border-radius: 10px;
          }
        `}</style>

        {loading && <LoadingSpinner />}
        
        {!loading && !result && (
          <AdmissionSelector
            selectedIds={selectedIds}
            onSelect={setSelectedIds}
            onBulkCreate={handleBulkCreate}
          />
        )}
        
        {result && (
          <div className="result-section space-y-4">
            {result.created.length > 0 && (
              <div className="success-card">
                <div className="flex items-center gap-2 mb-3">
                  <CheckCircleIcon className="w-5 h-5 text-green-400" />
                  <h4 className="font-semibold text-green-400">Successfully Created ({result.created.length} students)</h4>
                </div>
                <div className="student-list">
                  {result.created.map(s => (
                    <div key={s.id} className="flex items-center justify-between py-2 border-b border-green-500/20 last:border-0">
                      <div>
                        <p className="text-white font-medium">{s.name}</p>
                        <p className="text-xs text-gray-400">ID: {s.studentId}</p>
                      </div>
                      <CheckCircleIcon className="w-4 h-4 text-green-400" />
                    </div>
                  ))}
                </div>
              </div>
            )}
            
            {result.errors.length > 0 && (
              <div className="error-card">
                <div className="flex items-center gap-2 mb-3">
                  <XCircleIcon className="w-5 h-5 text-red-400" />
                  <h4 className="font-semibold text-red-400">Errors ({result.errors.length})</h4>
                </div>
                <div className="student-list">
                  {result.errors.map(e => (
                    <div key={e.admissionId} className="py-2 border-b border-red-500/20 last:border-0">
                      <p className="text-red-300 text-sm">Admission #{e.admissionId}: {e.error}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
            
            <div className="flex justify-end pt-4">
              <button
                onClick={handleClose}
                className="px-4 py-2 rounded-lg bg-gradient-to-r from-purple-500 to-blue-500 text-white hover:from-purple-600 hover:to-blue-600 transition-all"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </>
    </Modal>
  );
};

export default BulkCreateModal;