// import React, { useState, useEffect } from 'react';
// import { accountantService } from '../../../services/accountantService';
// import StudentFeeList from '../students/StudentFeeList';
// import StudentFeeDetails from '../students/StudentFeeDetails';
// import RecordPaymentModal from './RecordPaymentModal';
// import Modal from '../../it-admin/common/Modal';
// import LoadingSpinner from '../../it-admin/common/LoadingSpinner';

// const PaymentManagement = () => {
//   const [students, setStudents] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [selectedStudent, setSelectedStudent] = useState(null);
//   const [showDetails, setShowDetails] = useState(false);
//   const [showPaymentModal, setShowPaymentModal] = useState(false);
//   const [filters, setFilters] = useState({ department: '', program: '', status: '', search: '' });

//   useEffect(() => {
//     fetchData();
//   }, [filters]);

//   const fetchData = async () => {
//     setLoading(true);
//     try {
//       const data = await accountantService.getAllStudentFees(filters);
//       setStudents(data);
//     } finally { setLoading(false); }
//   };

//   const handleView = (student) => { setSelectedStudent(student); setShowDetails(true); };
//   const handleRecordPayment = (student) => { setSelectedStudent(student); setShowPaymentModal(true); };
//   const handlePaymentRecorded = () => { fetchData(); };
//   const handleFilterChange = (newFilters) => setFilters(newFilters);
//   const handleClearFilters = () => setFilters({ department: '', program: '', status: '', search: '' });

//   if (loading) return <LoadingSpinner />;

//   return (
//     <div className="space-y-6">
//       <h2 className="text-2xl font-bold">Student Fee Records</h2>
//       <StudentFeeList students={students} onView={handleView} onRecordPayment={handleRecordPayment} filters={filters} onFilterChange={handleFilterChange} onClearFilters={handleClearFilters} />
//       <Modal isOpen={showDetails} onClose={() => setShowDetails(false)} title="Student Fee Details" size="lg"><StudentFeeDetails student={selectedStudent} onClose={() => setShowDetails(false)} onRecordPayment={() => { setShowDetails(false); handleRecordPayment(selectedStudent); }} /></Modal>
//       <RecordPaymentModal isOpen={showPaymentModal} onClose={() => setShowPaymentModal(false)} student={selectedStudent} onRecord={async (studentFeeId, amount, remark) => { await accountantService.recordPayment(studentFeeId, amount, remark); }} onSuccess={handlePaymentRecorded} />
//     </div>
//   );
// };

// export default PaymentManagement;

import React, { useState, useEffect } from 'react';
import { accountantService } from '../../../services/accountantService';
import StudentFeeList from '../students/StudentFeeList';
import StudentFeeDetails from '../students/StudentFeeDetails';
import RecordPaymentModal from './RecordPaymentModal';
import Modal from '../../it-admin/common/Modal';
import LoadingSpinner from '../../it-admin/common/LoadingSpinner';
import { CurrencyRupeeIcon } from '@heroicons/react/24/outline';

const PaymentManagement = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [showDetails, setShowDetails] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [filters, setFilters] = useState({ department: '', program: '', status: '', search: '' });
  const [error, setError] = useState('');

  useEffect(() => {
    fetchData();
  }, [filters]);

  const fetchData = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await accountantService.getAllStudentFees(filters);
      setStudents(data);
    } catch (error) {
      console.error('Error fetching student fees:', error);
      setError('Failed to load student fee records. Please try again.');
    } finally { 
      setLoading(false); 
    }
  };

  const handleView = (student) => { 
    setSelectedStudent(student); 
    setShowDetails(true); 
  };
  
  const handleRecordPayment = (student) => { 
    setSelectedStudent(student); 
    setShowPaymentModal(true); 
  };
  
  const handlePaymentRecorded = () => { 
    fetchData(); 
  };
  
  const handleFilterChange = (newFilters) => setFilters(newFilters);
  const handleClearFilters = () => setFilters({ department: '', program: '', status: '', search: '' });

  if (loading) return <LoadingSpinner />;

  return (
    <>
      <style>{`
        .payment-management {
          font-family: 'DM Sans', sans-serif;
        }
        
        .management-header {
          margin-bottom: 24px;
        }
        
        .management-title {
          font-family: 'Syne', sans-serif;
          font-size: 24px;
          font-weight: 700;
          background: linear-gradient(135deg, #fff 0%, rgba(255,255,255,0.7) 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          margin-bottom: 8px;
          display: flex;
          align-items: center;
          gap: 8px;
        }
        
        .management-subtitle {
          font-size: 13px;
          color: rgba(255,255,255,0.4);
        }
        
        .error-message {
          background: rgba(239, 68, 68, 0.1);
          border: 1px solid rgba(239, 68, 68, 0.3);
          border-radius: 12px;
          padding: 12px 16px;
          margin-bottom: 24px;
          color: #FCA5A5;
          font-size: 13px;
        }
      `}</style>

      <div className="payment-management">
        {error && (
          <div className="error-message">
            {error}
          </div>
        )}

        <div className="management-header">
          <h2 className="management-title">
            <CurrencyRupeeIcon className="w-6 h-6 text-purple-400" />
            Student Fee Records
          </h2>
          <p className="management-subtitle">Track and manage student fee payments</p>
        </div>

        <StudentFeeList 
          students={students} 
          onView={handleView} 
          onRecordPayment={handleRecordPayment} 
          filters={filters} 
          onFilterChange={handleFilterChange} 
          onClearFilters={handleClearFilters} 
        />

        <Modal 
          isOpen={showDetails} 
          onClose={() => setShowDetails(false)} 
          title="Student Fee Details" 
          size="lg"
        >
          <StudentFeeDetails 
            student={selectedStudent} 
            onClose={() => setShowDetails(false)} 
            onRecordPayment={() => { 
              setShowDetails(false); 
              handleRecordPayment(selectedStudent); 
            }} 
          />
        </Modal>

        <RecordPaymentModal 
          isOpen={showPaymentModal} 
          onClose={() => setShowPaymentModal(false)} 
          student={selectedStudent} 
          onRecord={async (studentFeeId, amount, remark) => { 
            await accountantService.recordPayment(studentFeeId, amount, remark); 
          }} 
          onSuccess={handlePaymentRecorded} 
        />
      </div>
    </>
  );
};

export default PaymentManagement;