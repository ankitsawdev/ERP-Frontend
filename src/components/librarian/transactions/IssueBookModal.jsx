// import React, { useState } from 'react';
// import Modal from '../../it-admin/common/Modal';
// import { librarianService } from '../../../services/librarianService';

// const IssueBookModal = ({ isOpen, onClose, book, onSuccess }) => {
//   const [studentId, setStudentId] = useState('');
//   const [studentName, setStudentName] = useState('');
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState('');

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (!studentId || !studentName) {
//       setError('Please fill in student details');
//       return;
//     }
//     setLoading(true);
//     setError('');
//     try {
//       await librarianService.issueBook(book.id, studentId, studentName);
//       onSuccess();
//       onClose();
//     } catch (err) {
//       setError(err.message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <Modal isOpen={isOpen} onClose={onClose} title={`Issue Book: ${book?.title}`} size="md">
//       <form onSubmit={handleSubmit} className="space-y-4">
//         <div>
//           <label className="block text-sm font-medium text-gray-700 mb-2">Student ID *</label>
//           <input
//             type="text"
//             value={studentId}
//             onChange={(e) => setStudentId(e.target.value)}
//             required
//             className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//           />
//         </div>
//         <div>
//           <label className="block text-sm font-medium text-gray-700 mb-2">Student Name *</label>
//           <input
//             type="text"
//             value={studentName}
//             onChange={(e) => setStudentName(e.target.value)}
//             required
//             className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//           />
//         </div>
//         {error && <p className="text-red-600 text-sm">{error}</p>}
//         <div className="flex justify-end space-x-3 pt-4">
//           <button
//             type="button"
//             onClick={onClose}
//             className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
//           >
//             Cancel
//           </button>
//           <button
//             type="submit"
//             disabled={loading}
//             className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50"
//           >
//             {loading ? 'Issuing...' : 'Issue Book'}
//           </button>
//         </div>
//       </form>
//     </Modal>
//   );
// };

// export default IssueBookModal;



import React, { useState } from 'react';
import Modal from '../../it-admin/common/Modal';
import { librarianService } from '../../../services/librarianService';
import { BookOpenIcon, UserIcon, IdentificationIcon, CheckIcon } from '@heroicons/react/24/outline';

const IssueBookModal = ({ isOpen, onClose, book, onSuccess }) => {
  const [studentId, setStudentId] = useState('');
  const [studentName, setStudentName] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!studentId || !studentName) {
      setError('Please fill in student details');
      return;
    }
    setLoading(true);
    setError('');
    try {
      await librarianService.issueBook(book.id, studentId, studentName);
      onSuccess();
      onClose();
      setStudentId('');
      setStudentName('');
    } catch (err) {
      setError(err.message || 'Failed to issue book. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={`Issue Book: ${book?.title}`} size="md">
      <>
        <style>{`
          .issue-form {
            font-family: 'DM Sans', sans-serif;
          }
          
          .book-info {
            background: rgba(124, 58, 237, 0.1);
            border: 1px solid rgba(124, 58, 237, 0.2);
            border-radius: 12px;
            padding: 16px;
            margin-bottom: 20px;
          }
          
          .input-field {
            width: 100%;
            padding: 10px 12px 10px 36px;
            background: rgba(255,255,255,0.05);
            border: 1px solid rgba(255,255,255,0.1);
            border-radius: 10px;
            color: white;
            font-size: 14px;
            transition: all 0.2s ease;
          }
          
          .input-field:focus {
            outline: none;
            border-color: #7C3AED;
            background: rgba(255,255,255,0.08);
          }
          
          .error-text {
            color: #FCA5A5;
            font-size: 12px;
            margin-top: 4px;
          }
        `}</style>

        <form onSubmit={handleSubmit} className="issue-form space-y-4">
          <div className="book-info">
            <div className="flex items-center gap-2 mb-2">
              <BookOpenIcon className="w-5 h-5 text-purple-400" />
              <span className="text-sm font-medium text-gray-300">Book Information</span>
            </div>
            <p className="text-white font-medium">{book?.title}</p>
            <p className="text-sm text-gray-400 mt-1">by {book?.author}</p>
            <p className="text-xs text-gray-500 mt-2">Available copies: {book?.available}</p>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">
              Student ID *
            </label>
            <div className="relative">
              <IdentificationIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-500" />
              <input
                type="text"
                value={studentId}
                onChange={(e) => setStudentId(e.target.value)}
                required
                className="input-field pl-10"
                placeholder="Enter student ID"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">
              Student Name *
            </label>
            <div className="relative">
              <UserIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-500" />
              <input
                type="text"
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
                required
                className="input-field pl-10"
                placeholder="Enter student name"
              />
            </div>
          </div>

          {error && <p className="error-text">{error}</p>}

          <div className="flex justify-end gap-3 pt-4 border-t border-gray-700">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg bg-gray-700 text-gray-300 hover:bg-gray-600 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-4 py-2 rounded-lg bg-gradient-to-r from-purple-500 to-blue-500 text-white hover:from-purple-600 hover:to-blue-600 transition-all flex items-center gap-2 disabled:opacity-50"
            >
              <CheckIcon className="w-4 h-4" />
              {loading ? 'Issuing...' : 'Issue Book'}
            </button>
          </div>
        </form>
      </>
    </Modal>
  );
};

export default IssueBookModal;