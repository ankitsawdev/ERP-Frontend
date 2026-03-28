// import React, { useEffect } from 'react';

// const ConfirmDialog = ({
//   isOpen,
//   onClose,
//   onConfirm,
//   title = "Confirm Action",
//   message = "Are you sure?"
// }) => {

//   // Handle ESC key
//   useEffect(() => {
//     if (!isOpen) return;

//     const handleEsc = (e) => {
//       if (e.key === 'Escape') onClose();
//     };

//     document.addEventListener('keydown', handleEsc);
//     return () => document.removeEventListener('keydown', handleEsc);
//   }, [isOpen, onClose]);

//   if (!isOpen) return null;

//   return (
//     <div className="fixed inset-0 z-50 flex items-center justify-center px-4">

//       {/* Overlay */}
//       <div
//         className="absolute inset-0 bg-gray-500 bg-opacity-75"
//         onClick={onClose}
//       ></div>

//       {/* Modal */}
//       <div
//         className="relative bg-white rounded-lg shadow-xl max-w-lg w-full transform transition-all"
//         onClick={(e) => e.stopPropagation()} // 🔥 prevents accidental close
//       >

//         {/* Content */}
//         <div className="px-6 pt-6 pb-4">
//           <div className="flex items-start">

//             {/* Icon */}
//             <div className="flex items-center justify-center h-12 w-12 rounded-full bg-red-100 mr-4">
//               <svg
//                 className="h-6 w-6 text-red-600"
//                 fill="none"
//                 viewBox="0 0 24 24"
//                 stroke="currentColor"
//               >
//                 <path
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                   strokeWidth={2}
//                   d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
//                 />
//               </svg>
//             </div>

//             {/* Text */}
//             <div>
//               <h3 className="text-lg font-medium text-gray-900">
//                 {title}
//               </h3>
//               <p className="mt-2 text-sm text-gray-500">
//                 {message}
//               </p>
//             </div>
//           </div>
//         </div>

//         {/* Actions */}
//         <div className="bg-gray-50 px-6 py-3 flex flex-col-reverse sm:flex-row sm:justify-end">

//           {/* Cancel */}
//           <button
//             type="button"
//             onClick={onClose}
//             className="mt-3 sm:mt-0 sm:mr-3 inline-flex justify-center rounded-md border border-gray-300 px-4 py-2 bg-white text-sm font-medium text-gray-700 hover:bg-gray-50"
//           >
//             Cancel
//           </button>

//           {/* Confirm */}
//           <button
//             type="button"
//             onClick={async () => {
//               await onConfirm(); // ✅ safe for async
//               onClose();
//             }}
//             className="inline-flex justify-center rounded-md border border-transparent px-4 py-2 bg-red-600 text-sm font-medium text-white hover:bg-red-700"
//           >
//             Delete
//           </button>

//         </div>
//       </div>
//     </div>
//   );
// };

// export default ConfirmDialog;


import React from 'react';
import { ExclamationTriangleIcon, XMarkIcon } from '@heroicons/react/24/outline';

const ConfirmDialog = ({ isOpen, onClose, onConfirm, title, message }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex min-h-screen items-center justify-center p-4">
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />
        
        <div className="relative w-full max-w-md transform rounded-2xl bg-gradient-to-br from-gray-900 to-gray-800 shadow-2xl transition-all">
          <div className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-red-500/20">
                  <ExclamationTriangleIcon className="h-5 w-5 text-red-500" />
                </div>
                <h3 className="text-lg font-bold text-white">{title}</h3>
              </div>
              <button
                onClick={onClose}
                className="rounded-lg p-1 text-gray-400 hover:bg-gray-700 hover:text-white transition-colors"
              >
                <XMarkIcon className="h-5 w-5" />
              </button>
            </div>
            
            <p className="text-gray-300 mt-2">{message}</p>
            
            <div className="mt-6 flex justify-end gap-3">
              <button
                onClick={onClose}
                className="px-4 py-2 rounded-lg bg-gray-700 text-gray-300 hover:bg-gray-600 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={onConfirm}
                className="px-4 py-2 rounded-lg bg-gradient-to-r from-red-500 to-red-600 text-white hover:from-red-600 hover:to-red-700 transition-all"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConfirmDialog;