// import React from 'react';

// const TransactionList = ({ transactions, onReturn }) => {
//   return (
//     <div className="bg-white rounded-lg shadow-md overflow-hidden">
//       <div className="p-4 border-b border-gray-200 bg-gray-50">
//         <h3 className="text-lg font-medium text-gray-800">Currently Issued Books</h3>
//       </div>
//       <div className="overflow-x-auto">
//         <table className="min-w-full divide-y divide-gray-200">
//           <thead className="bg-gray-50">
//             <tr>
//               <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Book Title</th>
//               <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Student</th>
//               <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Issue Date</th>
//               <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Due Date</th>
//               <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
//              </tr>
//           </thead>
//           <tbody className="bg-white divide-y divide-gray-200">
//             {transactions.length === 0 ? (
//               <tr>
//                 <td colSpan="5" className="px-6 py-4 text-center text-gray-500">No books currently issued.</td>
//               </tr>
//             ) : (
//               transactions.map((t) => (
//                 <tr key={t.id} className="hover:bg-gray-50">
//                   <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{t.bookTitle}</td>
//                   <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{t.studentName} ({t.studentId})</td>
//                   <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{t.issueDate}</td>
//                   <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{t.dueDate}</td>
//                   <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
//                     <button
//                       onClick={() => onReturn(t.id)}
//                       className="text-green-600 hover:text-green-900"
//                     >
//                       Return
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

// export default TransactionList;



import React from 'react';
import { BookOpenIcon, UserIcon, CalendarIcon, ArrowPathIcon } from '@heroicons/react/24/outline';

const TransactionList = ({ transactions, onReturn }) => {
  const getStatusColor = (dueDate) => {
    const today = new Date();
    const due = new Date(dueDate);
    if (due < today) {
      return 'text-red-400';
    }
    return 'text-yellow-400';
  };

  return (
    <>
      <style>{`
        .transactions-container {
          background: rgba(255,255,255,0.02);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 20px;
          overflow: hidden;
        }
        
        .transactions-header {
          padding: 16px 20px;
          border-bottom: 1px solid rgba(255,255,255,0.08);
          background: rgba(255,255,255,0.02);
        }
        
        .transactions-table {
          width: 100%;
          border-collapse: collapse;
        }
        
        .transactions-table th {
          text-align: left;
          padding: 12px 20px;
          font-size: 11px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: rgba(255,255,255,0.5);
          border-bottom: 1px solid rgba(255,255,255,0.08);
        }
        
        .transactions-table td {
          padding: 12px 20px;
          font-size: 13px;
          color: rgba(255,255,255,0.8);
          border-bottom: 1px solid rgba(255,255,255,0.05);
        }
        
        .transactions-table tr {
          transition: background 0.2s ease;
        }
        
        .transactions-table tr:hover {
          background: rgba(255,255,255,0.03);
        }
        
        .return-btn {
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
        
        .return-btn:hover {
          transform: translateY(-1px);
          box-shadow: 0 2px 8px rgba(16, 185, 129, 0.3);
        }
        
        .empty-state {
          text-align: center;
          padding: 40px 20px;
          color: rgba(255,255,255,0.4);
        }
      `}</style>

      <div className="transactions-container">
        <div className="transactions-header">
          <h3 className="text-white font-semibold flex items-center gap-2">
            <ArrowPathIcon className="w-5 h-5 text-purple-400" />
            Currently Issued Books
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="transactions-table">
            <thead>
              <tr>
                <th>Book Title</th>
                <th>Student</th>
                <th>Issue Date</th>
                <th>Due Date</th>
                <th className="text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {transactions.length === 0 ? (
                <tr>
                  <td colSpan="5" className="empty-state">
                    <BookOpenIcon className="w-12 h-12 mx-auto mb-3 opacity-50" />
                    <p>No books currently issued</p>
                  </td>
                </tr>
              ) : (
                transactions.map((t) => (
                  <tr key={t.id}>
                    <td className="font-medium text-white">{t.bookTitle}</td>
                    <td>
                      <div className="flex items-center gap-1">
                        <UserIcon className="w-3 h-3 text-gray-500" />
                        <span>{t.studentName}</span>
                        <span className="text-xs text-gray-500 ml-1">({t.studentId})</span>
                      </div>
                    </td>
                    <td>
                      <div className="flex items-center gap-1">
                        <CalendarIcon className="w-3 h-3 text-gray-500" />
                        <span>{t.issueDate}</span>
                      </div>
                    </td>
                    <td>
                      <div className="flex items-center gap-1">
                        <CalendarIcon className="w-3 h-3 text-gray-500" />
                        <span className={getStatusColor(t.dueDate)}>{t.dueDate}</span>
                      </div>
                    </td>
                    <td className="text-right">
                      <button
                        onClick={() => onReturn(t)}
                        className="return-btn"
                      >
                        Return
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

export default TransactionList;