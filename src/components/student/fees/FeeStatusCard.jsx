// import React, { useState } from 'react';
// import PaymentHistory from './PaymentHistory';

// const FeeStatusCard = ({ fee }) => {
//   const [showHistory, setShowHistory] = useState(false);
//   const paidPercentage = (fee.paidAmount / fee.totalFee) * 100;

//   const statusColors = {
//     'Paid': 'bg-green-100 text-green-800',
//     'Partially Paid': 'bg-yellow-100 text-yellow-800',
//     'Pending': 'bg-red-100 text-red-800'
//   };

//   return (
//     <>
//       <div className="bg-white rounded-lg shadow-md overflow-hidden">
//         <div className="bg-gradient-to-r from-yellow-500 to-yellow-600 px-6 py-4">
//           <h2 className="text-xl font-bold text-white">Fee Details</h2>
//         </div>
//         <div className="p-6">
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
//             <div className="bg-blue-50 p-4 rounded-lg">
//               <p className="text-sm text-gray-600">Total Fee</p>
//               <p className="text-2xl font-bold text-blue-600">₹{fee.totalFee.toLocaleString()}</p>
//             </div>
//             <div className="bg-green-50 p-4 rounded-lg">
//               <p className="text-sm text-gray-600">Paid Amount</p>
//               <p className="text-2xl font-bold text-green-600">₹{fee.paidAmount.toLocaleString()}</p>
//             </div>
//             <div className="bg-red-50 p-4 rounded-lg">
//               <p className="text-sm text-gray-600">Pending Dues</p>
//               <p className="text-2xl font-bold text-red-600">₹{fee.dueAmount.toLocaleString()}</p>
//             </div>
//           </div>

//           <div className="mb-4">
//             <div className="flex justify-between mb-2">
//               <span className="text-sm text-gray-600">Payment Progress</span>
//               <span className="text-sm font-medium text-gray-900">{paidPercentage.toFixed(1)}%</span>
//             </div>
//             <div className="w-full bg-gray-200 rounded-full h-3">
//               <div
//                 className="bg-green-500 h-3 rounded-full transition-all duration-300"
//                 style={{ width: `${paidPercentage}%` }}
//               />
//             </div>
//           </div>

//           <div className="flex justify-between items-center">
//             <div>
//               <span className={`px-3 py-1 inline-flex text-sm font-semibold rounded-full ${statusColors[fee.status]}`}>
//                 {fee.status}
//               </span>
//             </div>
//             <button
//               onClick={() => setShowHistory(true)}
//               className="text-blue-600 hover:text-blue-800 text-sm font-medium"
//             >
//               View Payment History →
//             </button>
//           </div>
//         </div>
//       </div>

//       <PaymentHistory
//         isOpen={showHistory}
//         onClose={() => setShowHistory(false)}
//         payments={fee.paymentHistory}
//       />
//     </>
//   );
// };

// export default FeeStatusCard;



import React, { useState } from 'react';
import PaymentHistory from './PaymentHistory';
import { CurrencyRupeeIcon, ClockIcon, CheckCircleIcon } from '@heroicons/react/24/outline';

const FeeStatusCard = ({ fee }) => {
  const [showHistory, setShowHistory] = useState(false);
  const paidPercentage = (fee.paidAmount / fee.totalFee) * 100;

  const statusConfig = {
    'Paid': { color: 'text-green-400', bg: 'bg-green-500/20', border: 'border-green-500/30', icon: CheckCircleIcon },
    'Partially Paid': { color: 'text-yellow-400', bg: 'bg-yellow-500/20', border: 'border-yellow-500/30', icon: ClockIcon },
    'Pending': { color: 'text-red-400', bg: 'bg-red-500/20', border: 'border-red-500/30', icon: ClockIcon }
  };

  const config = statusConfig[fee.status] || statusConfig['Pending'];
  const StatusIcon = config.icon;

  return (
    <>
      <style>{`
        .fee-card {
          background: rgba(255,255,255,0.02);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 20px;
          overflow: hidden;
        }
        
        .fee-header {
          background: linear-gradient(135deg, #F59E0B 0%, #D97706 100%);
          padding: 20px 24px;
        }
        
        .fee-body {
          padding: 24px;
        }
        
        .stat-box {
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 12px;
          padding: 16px;
          text-align: center;
        }
        
        .progress-bar {
          background: rgba(255,255,255,0.1);
          border-radius: 8px;
          overflow: hidden;
        }
        
        .status-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 6px 14px;
          border-radius: 30px;
          font-size: 13px;
          font-weight: 600;
          border: 1px solid;
        }
      `}</style>

      <div className="fee-card">
        <div className="fee-header">
          <h2 className="text-xl font-bold text-white">Fee Details</h2>
          <p className="text-sm text-yellow-100">Track your fee payments</p>
        </div>
        
        <div className="fee-body">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="stat-box">
              <CurrencyRupeeIcon className="w-6 h-6 text-blue-400 mx-auto mb-2" />
              <p className="text-sm text-gray-400">Total Fee</p>
              <p className="text-2xl font-bold text-blue-400">₹{fee.totalFee.toLocaleString()}</p>
            </div>
            <div className="stat-box">
              <CheckCircleIcon className="w-6 h-6 text-green-400 mx-auto mb-2" />
              <p className="text-sm text-gray-400">Paid Amount</p>
              <p className="text-2xl font-bold text-green-400">₹{fee.paidAmount.toLocaleString()}</p>
            </div>
            <div className="stat-box">
              <ClockIcon className="w-6 h-6 text-red-400 mx-auto mb-2" />
              <p className="text-sm text-gray-400">Pending Dues</p>
              <p className="text-2xl font-bold text-red-400">₹{fee.dueAmount.toLocaleString()}</p>
            </div>
          </div>

          <div className="mb-4">
            <div className="flex justify-between mb-2">
              <span className="text-sm text-gray-400">Payment Progress</span>
              <span className="text-sm font-medium text-white">{paidPercentage.toFixed(1)}%</span>
            </div>
            <div className="progress-bar">
              <div
                className="bg-green-500 h-2 rounded-full transition-all duration-300"
                style={{ width: `${paidPercentage}%` }}
              />
            </div>
          </div>

          <div className="flex justify-between items-center">
            <div>
              <span className={`status-badge ${config.bg} ${config.color} ${config.border}`}>
                <StatusIcon className="w-4 h-4" />
                {fee.status}
              </span>
            </div>
            <button
              onClick={() => setShowHistory(true)}
              className="text-purple-400 hover:text-purple-300 text-sm font-medium transition-colors"
            >
              View Payment History →
            </button>
          </div>
        </div>
      </div>

      <PaymentHistory
        isOpen={showHistory}
        onClose={() => setShowHistory(false)}
        payments={fee.paymentHistory}
      />
    </>
  );
};

export default FeeStatusCard;