// import React from 'react';

// const StudentFeeDetails = ({ student, onClose, onRecordPayment }) => {
//   if (!student) return null;
//   return (
//     <div className="space-y-4">
//       <div className="grid grid-cols-2 gap-4">
//         <div><label className="text-sm font-medium text-gray-500">Student ID</label><p className="text-gray-900">{student.studentId}</p></div>
//         <div><label className="text-sm font-medium text-gray-500">Name</label><p className="text-gray-900">{student.studentName}</p></div>
//         <div><label className="text-sm font-medium text-gray-500">Department</label><p className="text-gray-900">{student.department}</p></div>
//         <div><label className="text-sm font-medium text-gray-500">Program</label><p className="text-gray-900">{student.program}</p></div>
//         <div><label className="text-sm font-medium text-gray-500">Session</label><p className="text-gray-900">{student.session}</p></div>
//         <div><label className="text-sm font-medium text-gray-500">Total Fee</label><p className="text-gray-900">₹{student.totalFee.toLocaleString()}</p></div>
//         <div><label className="text-sm font-medium text-gray-500">Paid Amount</label><p className="text-gray-900">₹{student.paidAmount.toLocaleString()}</p></div>
//         <div><label className="text-sm font-medium text-gray-500">Due Amount</label><p className="text-gray-900">₹{student.dueAmount.toLocaleString()}</p></div>
//         <div><label className="text-sm font-medium text-gray-500">Status</label><p className="text-gray-900">{student.status}</p></div>
//       </div>
//       <div><h4 className="text-md font-medium text-gray-800">Payment History</h4>
//         {student.payments.length === 0 ? <p className="text-gray-500 text-sm">No payments recorded.</p> : (
//           <table className="min-w-full mt-2"><thead><tr><th className="text-left text-xs font-medium text-gray-500">Date</th><th className="text-left text-xs font-medium text-gray-500">Receipt No</th><th className="text-left text-xs font-medium text-gray-500">Amount</th><th className="text-left text-xs font-medium text-gray-500">Remark</th></tr></thead><tbody>
//             {student.payments.map(p => <tr key={p.id}><td className="text-sm">{p.date}</td><td className="text-sm">{p.receiptNo}</td><td className="text-sm">₹{p.amount.toLocaleString()}</td><td className="text-sm">{p.remark}</td></tr>)}
//           </tbody></table>
//         )}
//       </div>
//       <div className="flex justify-end space-x-3 pt-4">
//         <button onClick={onClose} className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50">Close</button>
//         <button onClick={() => onRecordPayment(student)} className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700">Record Payment</button>
//       </div>
//     </div>
//   );
// };

// export default StudentFeeDetails;


import React from 'react';
import {
  XMarkIcon,
  UserCircleIcon,
  IdentificationIcon,
  BuildingOfficeIcon,
  AcademicCapIcon,
  CalendarIcon,
  CurrencyRupeeIcon,
  ReceiptPercentIcon,
  DocumentTextIcon,
  BanknotesIcon
} from '@heroicons/react/24/outline';

const StudentFeeDetails = ({ student, onClose, onRecordPayment }) => {
  if (!student) return null;

  const getStatusBadge = (status) => {
    const config = {
      Paid: 'bg-green-500/20 text-green-400 border-green-500/30',
      'Partially Paid': 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
      Pending: 'bg-red-500/20 text-red-400 border-red-500/30'
    };
    return config[status] || 'bg-gray-500/20 text-gray-400 border-gray-500/30';
  };

  const DetailItem = ({ icon: Icon, label, value }) => (
    <div className="bg-gray-800/30 rounded-xl p-4 border border-gray-700/50 hover:border-gray-600 transition-all">
      <div className="flex items-center gap-2 mb-2">
        <Icon className="w-4 h-4 text-purple-400" />
        <label className="text-xs font-semibold uppercase tracking-wider text-gray-400">
          {label}
        </label>
      </div>
      <p className="text-gray-200 font-medium break-all">{value || '—'}</p>
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-br from-purple-500/10 to-blue-500/10 rounded-xl p-5 border border-purple-500/20">
        <div className="flex items-start gap-4">
          <div className="flex-shrink-0">
            <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center">
              <UserCircleIcon className="w-8 h-8 text-white" />
            </div>
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-3 flex-wrap">
              <h3 className="text-xl font-bold text-white">{student.studentName}</h3>
              <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${getStatusBadge(student.status)}`}>
                {student.status}
              </span>
            </div>
            <p className="text-sm text-gray-400 mt-1">Student Fee Details</p>
          </div>
          <button
            onClick={onClose}
            className="flex-shrink-0 p-2 rounded-lg hover:bg-white/10 transition-colors"
          >
            <XMarkIcon className="w-5 h-5 text-gray-400" />
          </button>
        </div>
      </div>

      {/* Details Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <DetailItem icon={IdentificationIcon} label="Student ID" value={student.studentId} />
        <DetailItem icon={UserCircleIcon} label="Name" value={student.studentName} />
        <DetailItem icon={BuildingOfficeIcon} label="Department" value={student.department} />
        <DetailItem icon={AcademicCapIcon} label="Program" value={student.program} />
        <DetailItem icon={CalendarIcon} label="Session" value={student.session} />
        <DetailItem icon={BanknotesIcon} label="Total Fee" value={`₹${student.totalFee?.toLocaleString()}`} />
        <DetailItem icon={CurrencyRupeeIcon} label="Paid Amount" value={`₹${student.paidAmount?.toLocaleString()}`} />
        <DetailItem icon={CurrencyRupeeIcon} label="Due Amount" value={`₹${student.dueAmount?.toLocaleString()}`} />
      </div>

      {/* Payment History */}
      <div>
        <div className="flex items-center gap-2 mb-3">
          <ReceiptPercentIcon className="w-5 h-5 text-purple-400" />
          <h4 className="text-sm font-semibold uppercase tracking-wider text-gray-400">Payment History</h4>
        </div>
        
        {student.payments?.length === 0 ? (
          <div className="text-center py-8 text-gray-400 bg-gray-800/30 rounded-xl border border-gray-700">
            <DocumentTextIcon className="w-12 h-12 mx-auto mb-2 opacity-50" />
            <p className="text-sm">No payments recorded yet</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="border-b border-gray-700">
                <tr>
                  <th className="text-left py-3 text-xs font-semibold text-gray-400">Date</th>
                  <th className="text-left py-3 text-xs font-semibold text-gray-400">Receipt No</th>
                  <th className="text-left py-3 text-xs font-semibold text-gray-400">Amount</th>
                  <th className="text-left py-3 text-xs font-semibold text-gray-400">Remark</th>
                </tr>
              </thead>
              <tbody>
                {student.payments.map(p => (
                  <tr key={p.id} className="border-b border-gray-800">
                    <td className="py-3 text-sm text-gray-300">{p.date}</td>
                    <td className="py-3 text-sm font-mono text-purple-400">#{p.receiptNo}</td>
                    <td className="py-3 text-sm text-green-400">₹{p.amount?.toLocaleString()}</td>
                    <td className="py-3 text-sm text-gray-400">{p.remark || '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Action Buttons */}
      <div className="flex justify-end gap-3 pt-4 border-t border-gray-700">
        <button
          onClick={onClose}
          className="px-4 py-2 rounded-lg bg-gray-700 text-gray-300 hover:bg-gray-600 transition-colors"
        >
          Close
        </button>
        <button
          onClick={() => onRecordPayment(student)}
          className="px-4 py-2 rounded-lg bg-gradient-to-r from-green-500 to-emerald-600 text-white hover:from-green-600 hover:to-emerald-700 transition-all flex items-center gap-2"
        >
          <CurrencyRupeeIcon className="w-4 h-4" />
          Record Payment
        </button>
      </div>
    </div>
  );
};

export default StudentFeeDetails;