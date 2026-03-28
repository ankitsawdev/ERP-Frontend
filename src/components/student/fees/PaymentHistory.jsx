// import React from 'react';
// import Modal from '../../it-admin/common/Modal';

// const PaymentHistory = ({ isOpen, onClose, payments }) => {
//   return (
//     <Modal isOpen={isOpen} onClose={onClose} title="Payment History" size="lg">
//       <div className="overflow-x-auto">
//         <table className="min-w-full divide-y divide-gray-200">
//           <thead className="bg-gray-50">
//             <tr>
//               <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
//               <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Receipt No</th>
//               <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Amount</th>
//               <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Remark</th>
//             </tr>
//           </thead>
//           <tbody className="bg-white divide-y divide-gray-200">
//             {payments.map((payment) => (
//               <tr key={payment.id}>
//                 <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
//                   {new Date(payment.date).toLocaleDateString()}
//                 </td>
//                 <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
//                   {payment.receiptNo}
//                 </td>
//                 <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
//                   ₹{payment.amount.toLocaleString()}
//                 </td>
//                 <td className="px-6 py-4 text-sm text-gray-600">
//                   {payment.remark}
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//       <div className="mt-4 flex justify-end">
//         <button
//           onClick={onClose}
//           className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
//         >
//           Close
//         </button>
//       </div>
//     </Modal>
//   );
// };

// export default PaymentHistory;



import React from 'react';
import Modal from '../../it-admin/common/Modal';
import { CurrencyRupeeIcon, ReceiptPercentIcon } from '@heroicons/react/24/outline';

const PaymentHistory = ({ isOpen, onClose, payments }) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Payment History" size="lg">
      <>
        <style>{`
          .payment-table {
            width: 100%;
            border-collapse: collapse;
          }
          
          .payment-table th {
            text-align: left;
            padding: 12px 16px;
            font-size: 11px;
            font-weight: 600;
            text-transform: uppercase;
            letter-spacing: 0.05em;
            color: rgba(255,255,255,0.5);
            border-bottom: 1px solid rgba(255,255,255,0.08);
          }
          
          .payment-table td {
            padding: 12px 16px;
            font-size: 13px;
            color: rgba(255,255,255,0.8);
            border-bottom: 1px solid rgba(255,255,255,0.05);
          }
          
          .payment-table tr {
            transition: background 0.2s ease;
          }
          
          .payment-table tr:hover {
            background: rgba(255,255,255,0.03);
          }
          
          .receipt-badge {
            font-family: monospace;
            font-size: 12px;
            background: rgba(124, 58, 237, 0.2);
            padding: 4px 8px;
            border-radius: 6px;
            display: inline-block;
          }
          
          .amount-cell {
            font-family: monospace;
            font-weight: 600;
            color: #10B981;
          }
          
          .empty-state {
            text-align: center;
            padding: 40px;
            color: rgba(255,255,255,0.4);
          }
        `}</style>

        <div className="overflow-x-auto">
          {payments.length === 0 ? (
            <div className="empty-state">
              <ReceiptPercentIcon className="w-12 h-12 mx-auto mb-3 opacity-50" />
              <p>No payment history found</p>
            </div>
          ) : (
            <table className="payment-table">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Receipt No</th>
                  <th>Amount</th>
                  <th>Remark</th>
                </tr>
              </thead>
              <tbody>
                {payments.map((payment) => (
                  <tr key={payment.id}>
                    <td className="text-gray-300">{new Date(payment.date).toLocaleDateString()}</td>
                    <td><span className="receipt-badge">#{payment.receiptNo}</span></td>
                    <td className="amount-cell">₹{payment.amount.toLocaleString()}</td>
                    <td className="text-gray-400">{payment.remark || '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
        
        <div className="mt-4 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg bg-gradient-to-r from-purple-500 to-blue-500 text-white hover:from-purple-600 hover:to-blue-600 transition-all"
          >
            Close
          </button>
        </div>
      </>
    </Modal>
  );
};

export default PaymentHistory;