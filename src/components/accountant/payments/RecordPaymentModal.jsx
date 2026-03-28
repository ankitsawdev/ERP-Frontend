// import React, { useState } from 'react';
// import Modal from '../../it-admin/common/Modal';

// const RecordPaymentModal = ({ isOpen, onClose, student, onSuccess,onRecord  }) => {
//   const [amount, setAmount] = useState('');
//   const [remark, setRemark] = useState('');
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState('');

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     const paymentAmount = parseFloat(amount);
//     if (isNaN(paymentAmount) || paymentAmount <= 0) {
//       setError('Please enter a valid amount');
//       return;
//     }
//     if (paymentAmount > student.dueAmount) {
//       setError(`Amount cannot exceed due amount (₹${student.dueAmount})`);
//       return;
//     }
//     setLoading(true);
//     setError('');
//     try {
//       // We need to call a function to record payment, passed as prop
//       // But the service call is in parent; we'll receive a function prop.
//       // Let's assume we get a recordPayment prop.
//       // We'll pass a callback from parent.
//       // For now, we'll simulate calling the parent's recordPayment function.
//       // To keep consistent, we'll assume the parent passes a recordPayment function.
//       // We'll call it here.
//       // In actual implementation, we'll have onSuccess after parent updates.
//       // We'll just call onSuccess after parent handles.
//       // We'll need to get recordPayment from props.
//     } finally {
//       setLoading(false);
//     }
//   };

//   // We'll actually use a prop called onRecord


//   const handleSubmitFinal = async (e) => {
//     e.preventDefault();
//     const paymentAmount = parseFloat(amount);
//     if (isNaN(paymentAmount) || paymentAmount <= 0) {
//       setError('Please enter a valid amount');
//       return;
//     }
//     if (paymentAmount > student.dueAmount) {
//       setError(`Amount cannot exceed due amount (₹${student.dueAmount})`);
//       return;
//     }
//     setLoading(true);
//     setError('');
//     try {
//       await onRecord(student.id, paymentAmount, remark);
//       onSuccess();
//       onClose();
//     } catch (err) {
//       setError(err.message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <Modal isOpen={isOpen} onClose={onClose} title={`Record Payment for ${student?.studentName}`} size="md">
//       <form onSubmit={handleSubmitFinal} className="space-y-4">
//         <div><label className="block text-sm font-medium text-gray-700 mb-2">Amount (₹) *</label><input type="number" step="0.01" value={amount} onChange={(e) => setAmount(e.target.value)} required className="w-full px-3 py-2 border border-gray-300 rounded-md" /></div>
//         <div><label className="block text-sm font-medium text-gray-700 mb-2">Remark</label><textarea rows={2} value={remark} onChange={(e) => setRemark(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-md" /></div>
//         {error && <p className="text-red-600 text-sm">{error}</p>}
//         <div className="flex justify-end space-x-3"><button type="button" onClick={onClose} className="px-4 py-2 border border-gray-300 rounded-md">Cancel</button><button type="submit" disabled={loading} className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 disabled:opacity-50">{loading ? 'Recording...' : 'Record Payment'}</button></div>
//       </form>
//     </Modal>
//   );
// };

// export default RecordPaymentModal;


import React, { useState } from 'react';
import Modal from '../../it-admin/common/Modal';
import { CurrencyRupeeIcon, DocumentTextIcon, CheckIcon } from '@heroicons/react/24/outline';

const RecordPaymentModal = ({ isOpen, onClose, student, onRecord, onSuccess }) => {
  const [amount, setAmount] = useState('');
  const [remark, setRemark] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    const paymentAmount = parseFloat(amount);
    
    if (isNaN(paymentAmount) || paymentAmount <= 0) {
      setError('Please enter a valid amount');
      return;
    }
    
    if (paymentAmount > student.dueAmount) {
      setError(`Amount cannot exceed due amount (₹${student.dueAmount.toLocaleString()})`);
      return;
    }
    
    setLoading(true);
    setError('');
    
    try {
      await onRecord(student.id, paymentAmount, remark);
      onSuccess();
      onClose();
      setAmount('');
      setRemark('');
    } catch (err) {
      setError(err.message || 'Failed to record payment. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={`Record Payment`} size="md">
      <>
        <style>{`
          .payment-form {
            font-family: 'DM Sans', sans-serif;
          }
          
          .student-info {
            background: rgba(124, 58, 237, 0.1);
            border: 1px solid rgba(124, 58, 237, 0.2);
            border-radius: 12px;
            padding: 16px;
            margin-bottom: 20px;
          }
          
          .due-amount {
            font-size: 24px;
            font-weight: 700;
            color: #F59E0B;
          }
          
          .input-field {
            width: 100%;
            padding: 10px 12px;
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
          
          .textarea-field {
            width: 100%;
            padding: 10px 12px;
            background: rgba(255,255,255,0.05);
            border: 1px solid rgba(255,255,255,0.1);
            border-radius: 10px;
            color: white;
            font-size: 14px;
            resize: vertical;
            transition: all 0.2s ease;
          }
          
          .textarea-field:focus {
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

        <form onSubmit={handleSubmit} className="payment-form space-y-4">
          <div className="student-info">
            <div className="flex items-center gap-2 mb-2">
              <CurrencyRupeeIcon className="w-5 h-5 text-purple-400" />
              <span className="text-sm font-medium text-gray-300">Student Information</span>
            </div>
            <p className="text-white font-medium">{student?.studentName}</p>
            <p className="text-sm text-gray-400 mt-1">{student?.studentId} • {student?.program}</p>
            <div className="mt-3 pt-3 border-t border-purple-500/20">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-400">Due Amount:</span>
                <span className="due-amount">₹{student?.dueAmount?.toLocaleString()}</span>
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">
              Amount (₹) *
            </label>
            <div className="relative">
              <CurrencyRupeeIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-500" />
              <input
                type="number"
                step="0.01"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                required
                className="input-field pl-10"
                placeholder="Enter payment amount"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">
              Remark
            </label>
            <div className="relative">
              <DocumentTextIcon className="absolute left-3 top-3 w-4 h-4 text-gray-500" />
              <textarea
                rows={3}
                value={remark}
                onChange={(e) => setRemark(e.target.value)}
                className="textarea-field pl-10"
                placeholder="Payment remarks (optional)"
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
              className="px-4 py-2 rounded-lg bg-gradient-to-r from-green-500 to-emerald-600 text-white hover:from-green-600 hover:to-emerald-700 transition-all flex items-center gap-2 disabled:opacity-50"
            >
              <CheckIcon className="w-4 h-4" />
              {loading ? 'Recording...' : 'Record Payment'}
            </button>
          </div>
        </form>
      </>
    </Modal>
  );
};

export default RecordPaymentModal;