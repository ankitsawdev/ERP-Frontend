// import React from 'react';

// const PaymentHistory = ({ payments }) => {
//   return (
//     <div className="bg-white rounded-lg shadow-md overflow-hidden">
//       <div className="p-4 border-b border-gray-200 bg-gray-50"><h3 className="text-lg font-medium text-gray-800">Recent Transactions</h3></div>
//       <div className="overflow-x-auto">
//         <table className="min-w-full divide-y divide-gray-200">
//           <thead><tr><th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th><th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Receipt No</th><th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Student</th><th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Amount</th><th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Remark</th></tr></thead>
//           <tbody>{payments.map(p => (<tr key={p.id}><td className="px-6 py-4 whitespace-nowrap text-sm">{p.date}</td><td className="px-6 py-4 whitespace-nowrap text-sm">{p.receiptNo}</td><td className="px-6 py-4 text-sm">{p.studentName}</td><td className="px-6 py-4 whitespace-nowrap text-sm">₹{p.amount.toLocaleString()}</td><td className="px-6 py-4 text-sm">{p.remark}</td></tr>))}</tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

// export default PaymentHistory;


import React from 'react';
import { 
  ClockIcon, 
  ReceiptPercentIcon, 
  UserIcon, 
  CurrencyRupeeIcon,
  DocumentTextIcon 
} from '@heroicons/react/24/outline';

const PaymentHistory = ({ payments }) => {
  return (
    <>
      <style>{`
        .payments-container {
          background: rgba(255,255,255,0.02);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 20px;
          overflow: hidden;
          margin-top: 32px;
        }
        
        .payments-header {
          padding: 16px 20px;
          border-bottom: 1px solid rgba(255,255,255,0.08);
          background: rgba(255,255,255,0.02);
        }
        
        .payments-table {
          width: 100%;
          border-collapse: collapse;
        }
        
        .payments-table th {
          text-align: left;
          padding: 12px 20px;
          font-size: 11px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: rgba(255,255,255,0.5);
          border-bottom: 1px solid rgba(255,255,255,0.08);
        }
        
        .payments-table td {
          padding: 12px 20px;
          font-size: 13px;
          color: rgba(255,255,255,0.8);
          border-bottom: 1px solid rgba(255,255,255,0.05);
        }
        
        .payments-table tr {
          transition: background 0.2s ease;
        }
        
        .payments-table tr:hover {
          background: rgba(255,255,255,0.03);
        }
        
        .empty-state {
          text-align: center;
          padding: 40px 20px;
          color: rgba(255,255,255,0.4);
        }
        
        .amount-cell {
          font-family: monospace;
          font-weight: 600;
          color: #10B981;
        }
        
        .receipt-badge {
          font-family: monospace;
          font-size: 11px;
          background: rgba(124, 58, 237, 0.2);
          padding: 4px 8px;
          border-radius: 6px;
          display: inline-block;
        }
      `}</style>

      <div className="payments-container">
        <div className="payments-header">
          <h3 className="text-white font-semibold flex items-center gap-2">
            <ReceiptPercentIcon className="w-5 h-5 text-purple-400" />
            Recent Transactions
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="payments-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Receipt No</th>
                <th>Student</th>
                <th>Amount</th>
                <th>Remark</th>
               </tr>
            </thead>
            <tbody>
              {payments.length === 0 ? (
                <tr>
                  <td colSpan="5" className="empty-state">
                    <CurrencyRupeeIcon className="w-12 h-12 mx-auto mb-3 opacity-50" />
                    <p>No recent transactions</p>
                  </td>
                </tr>
              ) : (
                payments.map(p => (
                  <tr key={p.id}>
                    <td className="text-gray-300">{p.date}</td>
                    <td>
                      <span className="receipt-badge">#{p.receiptNo}</span>
                    </td>
                    <td className="text-gray-300">{p.studentName}</td>
                    <td className="amount-cell">₹{p.amount.toLocaleString()}</td>
                    <td className="text-gray-400">{p.remark || '—'}</td>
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

export default PaymentHistory;