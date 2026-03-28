// import React, { useState } from 'react';
// import Modal from '../../it-admin/common/Modal';
// import { librarianService } from '../../../services/librarianService';

// const ReturnBookModal = ({ isOpen, onClose, transaction, onSuccess }) => {
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState('');

//   const handleReturn = async () => {
//     setLoading(true);
//     setError('');
//     try {
//       await librarianService.returnBook(transaction.id);
//       onSuccess();
//       onClose();
//     } catch (err) {
//       setError(err.message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <Modal isOpen={isOpen} onClose={onClose} title="Return Book" size="md">
//       <div className="space-y-4">
//         <p>Are you sure you want to return <strong>{transaction?.bookTitle}</strong> issued to <strong>{transaction?.studentName}</strong>?</p>
//         {error && <p className="text-red-600 text-sm">{error}</p>}
//         <div className="flex justify-end space-x-3 pt-4">
//           <button
//             onClick={onClose}
//             className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
//           >
//             Cancel
//           </button>
//           <button
//             onClick={handleReturn}
//             disabled={loading}
//             className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 disabled:opacity-50"
//           >
//             {loading ? 'Returning...' : 'Confirm Return'}
//           </button>
//         </div>
//       </div>
//     </Modal>
//   );
// };

// export default ReturnBookModal;


import React, { useState } from 'react';
import Modal from '../../it-admin/common/Modal';
import { librarianService } from '../../../services/librarianService';
import { BookOpenIcon, UserIcon, CalendarIcon, CheckIcon } from '@heroicons/react/24/outline';

const ReturnBookModal = ({ isOpen, onClose, transaction, onSuccess }) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleReturn = async () => {
    setLoading(true);
    setError('');
    try {
      await librarianService.returnBook(transaction.id);
      onSuccess();
      onClose();
    } catch (err) {
      setError(err.message || 'Failed to return book. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Return Book" size="md">
      <>
        <style>{`
          .return-form {
            font-family: 'DM Sans', sans-serif;
          }
          
          .transaction-info {
            background: rgba(16, 185, 129, 0.1);
            border: 1px solid rgba(16, 185, 129, 0.2);
            border-radius: 12px;
            padding: 16px;
            margin-bottom: 20px;
          }
          
          .error-text {
            color: #FCA5A5;
            font-size: 12px;
            margin-top: 8px;
          }
        `}</style>

        <div className="return-form space-y-4">
          <div className="transaction-info">
            <div className="flex items-center gap-2 mb-3">
              <BookOpenIcon className="w-5 h-5 text-green-400" />
              <span className="text-sm font-medium text-gray-300">Return Confirmation</span>
            </div>
            <p className="text-white font-medium">{transaction?.bookTitle}</p>
            <div className="flex items-center gap-2 mt-2 text-sm text-gray-400">
              <UserIcon className="w-4 h-4" />
              <span>{transaction?.studentName} ({transaction?.studentId})</span>
            </div>
            <div className="flex items-center gap-2 mt-1 text-sm text-gray-500">
              <CalendarIcon className="w-4 h-4" />
              <span>Issued on: {transaction?.issueDate}</span>
            </div>
            <div className="flex items-center gap-2 mt-1 text-sm text-gray-500">
              <CalendarIcon className="w-4 h-4" />
              <span>Due date: {transaction?.dueDate}</span>
            </div>
          </div>

          <p className="text-gray-300">Are you sure you want to return this book?</p>
          
          {error && <p className="error-text">{error}</p>}

          <div className="flex justify-end gap-3 pt-4 border-t border-gray-700">
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-lg bg-gray-700 text-gray-300 hover:bg-gray-600 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleReturn}
              disabled={loading}
              className="px-4 py-2 rounded-lg bg-gradient-to-r from-green-500 to-emerald-600 text-white hover:from-green-600 hover:to-emerald-700 transition-all flex items-center gap-2 disabled:opacity-50"
            >
              <CheckIcon className="w-4 h-4" />
              {loading ? 'Returning...' : 'Confirm Return'}
            </button>
          </div>
        </div>
      </>
    </Modal>
  );
};

export default ReturnBookModal;