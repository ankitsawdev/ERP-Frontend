// import React, { useState, useEffect } from "react";
// import Layout from "../../components/common/Layout";
// import AccountantStats from "../../components/accountant/dashboard/AccountantStats";
// import FeeStructureManagement from "../../components/accountant/fee-structures/FeeStructureManagement";
// import PaymentManagement from "../../components/accountant/payments/PaymentManagement";
// import PaymentHistory from "../../components/accountant/payments/PaymentHistory";
// import { accountantService } from "../../services/accountantService";
// import LoadingSpinner from "../../components/it-admin/common/LoadingSpinner";

// const AccountantDashboard = () => {
//   const [stats, setStats] = useState(null);
//   const [recentPayments, setRecentPayments] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [activeTab, setActiveTab] = useState("feeStructures"); // 'feeStructures' or 'studentFees'

//   useEffect(() => {
//     fetchStats();
//   }, []);

//   const fetchStats = async () => {
//     setLoading(true);
//     try {
//       const statsData = await accountantService.getStats();
//       setStats(statsData);
//       setRecentPayments(statsData.recentPayments);
//     } finally {
//       setLoading(false);
//     }
//   };

//   if (loading) {
//     return (
//       <Layout>
//         <div className="flex justify-center items-center h-96">
//           <LoadingSpinner />
//         </div>
//       </Layout>
//     );
//   }

//   return (
//     <Layout>
//       <div className="p-6 space-y-8">
//         <div>
//           <h1 className="text-3xl font-bold text-gray-800">
//             Accountant Dashboard
//           </h1>
//           <p className="text-gray-600">
//             Manage fee structures and track payments
//           </p>
//         </div>

//         <AccountantStats stats={stats} />

//         {/* Tab Navigation */}
//         <div className="border-b border-gray-200">
//           <nav className="-mb-px flex space-x-8">
//             <button
//               onClick={() => setActiveTab("feeStructures")}
//               className={`py-4 px-1 border-b-2 font-medium text-sm ${
//                 activeTab === "feeStructures"
//                   ? "border-blue-500 text-blue-600"
//                   : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
//               }`}
//             >
//               Fee Structures
//             </button>
//             <button
//               onClick={() => setActiveTab("studentFees")}
//               className={`py-4 px-1 border-b-2 font-medium text-sm ${
//                 activeTab === "studentFees"
//                   ? "border-blue-500 text-blue-600"
//                   : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
//               }`}
//             >
//               Student Fee Records
//             </button>
//           </nav>
//         </div>

//         {/* Tab Content */}
//         <div className="mt-4">
//           {activeTab === "feeStructures" ? (
//             <FeeStructureManagement />
//           ) : (
//             <PaymentManagement />
//           )}
//         </div>

//         {/* Recent Payments Section */}
//         <PaymentHistory payments={recentPayments} />
//       </div>
//     </Layout>
//   );
// };

// export default AccountantDashboard;



import React, { useState, useEffect } from "react";
import Layout from "../../components/common/Layout";
import AccountantStats from "../../components/accountant/dashboard/AccountantStats";
import FeeStructureManagement from "../../components/accountant/fee-structures/FeeStructureManagement";
import PaymentManagement from "../../components/accountant/payments/PaymentManagement";
import PaymentHistory from "../../components/accountant/payments/PaymentHistory";
import { accountantService } from "../../services/accountantService";
import LoadingSpinner from "../../components/it-admin/common/LoadingSpinner";
import { CurrencyRupeeIcon, SparklesIcon } from "@heroicons/react/24/outline";

const AccountantDashboard = () => {
  const [stats, setStats] = useState(null);
  const [recentPayments, setRecentPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("feeStructures");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    fetchStats();
  }, []);

  const fetchStats = async () => {
    setLoading(true);
    try {
      const statsData = await accountantService.getStats();
      setStats(statsData);
      setRecentPayments(statsData.recentPayments);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <Layout>
        <div className="flex justify-center items-center min-h-[60vh]">
          <LoadingSpinner />
        </div>
      </Layout>
    );
  }

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500;600&display=swap');
        
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fadeInUp {
          animation: fadeInUp 0.6s ease-out;
        }
        
        .dashboard-header {
          margin-bottom: 32px;
        }
        
        .dashboard-title {
          font-family: 'Syne', sans-serif;
          font-size: 32px;
          font-weight: 800;
          background: linear-gradient(135deg, #fff 0%, rgba(255,255,255,0.7) 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          margin-bottom: 8px;
          display: flex;
          align-items: center;
          gap: 12px;
        }
        
        .dashboard-subtitle {
          font-size: 14px;
          color: rgba(255,255,255,0.4);
        }
        
        .tab-navigation {
          border-bottom: 1px solid rgba(255,255,255,0.08);
          margin-bottom: 24px;
        }
        
        .tab-list {
          display: flex;
          gap: 32px;
        }
        
        .tab-button {
          padding: 12px 0;
          font-size: 14px;
          font-weight: 600;
          background: none;
          border: none;
          cursor: pointer;
          transition: all 0.2s ease;
          position: relative;
          color: rgba(255,255,255,0.5);
          letter-spacing: 0.02em;
        }
        
        .tab-button.active {
          color: #7C3AED;
        }
        
        .tab-button.active::after {
          content: '';
          position: absolute;
          bottom: -1px;
          left: 0;
          right: 0;
          height: 2px;
          background: #7C3AED;
          border-radius: 2px;
        }
        
        .tab-button:hover:not(.active) {
          color: rgba(255,255,255,0.8);
        }
        
        .tab-content {
          animation: fadeInUp 0.3s ease;
        }
      `}</style>

      <Layout>
        <div className={`${mounted ? 'animate-fadeInUp' : ''}`}>
          <div className="dashboard-header">
            <h1 className="dashboard-title">
              <CurrencyRupeeIcon className="w-8 h-8 text-purple-400" />
              Accountant Dashboard
            </h1>
            <p className="dashboard-subtitle">Manage fee structures and track payments</p>
          </div>

          <AccountantStats stats={stats} />

          {/* Tab Navigation */}
          <div className="tab-navigation">
            <div className="tab-list">
              <button
                onClick={() => setActiveTab("feeStructures")}
                className={`tab-button ${activeTab === "feeStructures" ? "active" : ""}`}
              >
                Fee Structures
              </button>
              <button
                onClick={() => setActiveTab("studentFees")}
                className={`tab-button ${activeTab === "studentFees" ? "active" : ""}`}
              >
                Student Fee Records
              </button>
            </div>
          </div>

          {/* Tab Content */}
          <div className="tab-content">
            {activeTab === "feeStructures" ? (
              <FeeStructureManagement />
            ) : (
              <PaymentManagement />
            )}
          </div>

          {/* Recent Payments Section */}
          <PaymentHistory payments={recentPayments} />
        </div>
      </Layout>
    </>
  );
};

export default AccountantDashboard;