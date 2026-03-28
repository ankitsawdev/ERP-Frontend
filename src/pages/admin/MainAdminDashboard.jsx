// import React, { useState, useEffect } from 'react';
// import Layout from '../../components/common/Layout';
// import MainAdminStats from '../../components/main-admin/dashboard/MainAdminStats';
// import ITAdminManagement from '../../components/main-admin/it-admins/ITAdminManagement';
// import RecentActivities from '../../components/main-admin/dashboard/RecentActivities';
// import { mainAdminService } from '../../services/mainAdminService';
// import LoadingSpinner from '../../components/it-admin/common/LoadingSpinner';

// const MainAdminDashboard = () => {
//   const [stats, setStats] = useState(null);
//   const [activities, setActivities] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [activeTab, setActiveTab] = useState('itAdmins'); // 'itAdmins' or 'activities'

//   useEffect(() => {
//     fetchDashboardData();
//   }, []);

//   const fetchDashboardData = async () => {
//     setLoading(true);
//     try {
//       const [statsData, activitiesData] = await Promise.all([
//         mainAdminService.getStats(),
//         mainAdminService.getRecentActivities()
//       ]);
//       setStats(statsData);
//       setActivities(activitiesData);
//     } catch (error) {
//       console.error('Error fetching dashboard data:', error);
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
//           <h1 className="text-3xl font-bold text-gray-800 mb-2">Main Admin Dashboard</h1>
//           <p className="text-gray-600">System Administration - Manage IT Admin Accounts</p>
//         </div>

//         {stats && <MainAdminStats stats={stats} />}

//         {/* Tab Navigation */}
//         <div className="border-b border-gray-200">
//           <nav className="-mb-px flex space-x-8">
//             <button
//               onClick={() => setActiveTab('itAdmins')}
//               className={`py-4 px-1 border-b-2 font-medium text-sm ${
//                 activeTab === 'itAdmins'
//                   ? 'border-blue-500 text-blue-600'
//                   : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
//               }`}
//             >
//               IT Admin Management
//             </button>
//             <button
//               onClick={() => setActiveTab('activities')}
//               className={`py-4 px-1 border-b-2 font-medium text-sm ${
//                 activeTab === 'activities'
//                   ? 'border-blue-500 text-blue-600'
//                   : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
//               }`}
//             >
//               Recent Activities
//             </button>
//           </nav>
//         </div>

//         {/* Tab Content */}
//         <div className="mt-4">
//           {activeTab === 'itAdmins' ? (
//             <ITAdminManagement />
//           ) : (
//             <RecentActivities activities={activities} />
//           )}
//         </div>
//       </div>
//     </Layout>
//   );
// };

// export default MainAdminDashboard;



import React, { useState, useEffect } from 'react';
import Layout from '../../components/common/Layout';
import MainAdminStats from '../../components/main-admin/dashboard/MainAdminStats';
import ITAdminManagement from '../../components/main-admin/it-admins/ITAdminManagement';
import RecentActivities from '../../components/main-admin/dashboard/RecentActivities';
import { mainAdminService } from '../../services/mainAdminService';
import LoadingSpinner from '../../components/it-admin/common/LoadingSpinner';
import {
  UserGroupIcon,
  ClockIcon,
  ChartBarIcon,
  AcademicCapIcon,
  ShieldCheckIcon,
  UsersIcon,
  ArrowTrendingUpIcon,
} from '@heroicons/react/24/outline';

const MainAdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('itAdmins'); // 'itAdmins' or 'activities'
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    setLoading(true);
    try {
      const [statsData, activitiesData] = await Promise.all([
        mainAdminService.getStats(),
        mainAdminService.getRecentActivities()
      ]);
      setStats(statsData);
      setActivities(activitiesData);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <Layout>
        <div className="flex justify-center items-center h-96">
          <LoadingSpinner />
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500;600&display=swap');

        .dashboard-root {
          font-family: 'DM Sans', sans-serif;
          background: #0A0A0F;
          min-height: 100vh;
        }

        /* Fade In Animation */
        .dashboard-content {
          opacity: 0;
          transform: translateY(20px);
          transition: opacity 0.5s ease, transform 0.5s ease;
        }
        .dashboard-content.visible {
          opacity: 1;
          transform: translateY(0);
        }

        /* Header Styles */
        .dashboard-header {
          margin-bottom: 32px;
        }
        .dashboard-title {
          font-family: 'Syne', sans-serif;
          font-size: clamp(1.8rem, 4vw, 2.5rem);
          font-weight: 800;
          background: linear-gradient(135deg, #fff 0%, rgba(255,255,255,0.7) 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          margin-bottom: 8px;
        }
        .dashboard-subtitle {
          font-size: 14px;
          color: rgba(255,255,255,0.4);
          letter-spacing: 0.02em;
        }

        /* Stats Grid */
        .stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
          gap: 20px;
          margin-bottom: 40px;
        }
        .stat-card {
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 20px;
          padding: 20px;
          transition: all 0.3s ease;
          position: relative;
          overflow: hidden;
        }
        .stat-card:hover {
          border-color: rgba(255,255,255,0.15);
          background: rgba(255,255,255,0.05);
          transform: translateY(-2px);
        }
        .stat-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 3px;
          background: linear-gradient(90deg, #7C3AED, #2563EB, #059669);
          opacity: 0;
          transition: opacity 0.3s ease;
        }
        .stat-card:hover::before {
          opacity: 1;
        }
        .stat-icon {
          width: 40px;
          height: 40px;
          margin-bottom: 16px;
          color: #7C3AED;
        }
        .stat-value {
          font-family: 'Syne', sans-serif;
          font-size: 32px;
          font-weight: 800;
          color: #fff;
          margin-bottom: 4px;
        }
        .stat-label {
          font-size: 13px;
          color: rgba(255,255,255,0.5);
          font-weight: 500;
          letter-spacing: 0.03em;
        }
        .stat-change {
          font-size: 12px;
          color: #10B981;
          margin-top: 12px;
          display: flex;
          align-items: center;
          gap: 4px;
        }

        /* Tab Navigation */
        .tab-navigation {
          border-bottom: 1px solid rgba(255,255,255,0.08);
          margin-bottom: 32px;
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

        /* Tab Content */
        .tab-content {
          animation: fadeIn 0.3s ease;
        }
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>

      <div className="dashboard-root">
        <div className={`dashboard-content ${mounted ? 'visible' : ''}`}>
          <div className="dashboard-header">
            <h1 className="dashboard-title">Main Admin Dashboard</h1>
            <p className="dashboard-subtitle">System Administration - Manage IT Admin Accounts</p>
          </div>

          {stats && (
            <div className="stats-grid">
              <div className="stat-card">
                <ShieldCheckIcon className="stat-icon" style={{ color: '#7C3AED' }} />
                <div className="stat-value">{stats.totalITAdmins || 0}</div>
                <div className="stat-label">Total IT Admins</div>
                <div className="stat-change">
                  <ArrowTrendingUpIcon style={{ width: 12, height: 12 }} />
                  Active Accounts
                </div>
              </div>
              <div className="stat-card">
                <UsersIcon className="stat-icon" style={{ color: '#2563EB' }} />
                <div className="stat-value">{stats.totalStudents || 0}</div>
                <div className="stat-label">Total Students</div>
                <div className="stat-change">
                  <ArrowTrendingUpIcon style={{ width: 12, height: 12 }} />
                  Enrolled
                </div>
              </div>
              <div className="stat-card">
                <AcademicCapIcon className="stat-icon" style={{ color: '#059669' }} />
                <div className="stat-value">{stats.totalFaculty || 0}</div>
                <div className="stat-label">Total Faculty</div>
                <div className="stat-change">
                  <ArrowTrendingUpIcon style={{ width: 12, height: 12 }} />
                  Teaching Staff
                </div>
              </div>
              <div className="stat-card">
                <ChartBarIcon className="stat-icon" style={{ color: '#D97706' }} />
                <div className="stat-value">{stats.systemUptime || '99.9'}%</div>
                <div className="stat-label">System Uptime</div>
                <div className="stat-change">
                  <ArrowTrendingUpIcon style={{ width: 12, height: 12 }} />
                  Last 30 Days
                </div>
              </div>
            </div>
          )}

          {/* Tab Navigation */}
          <div className="tab-navigation">
            <div className="tab-list">
              <button
                className={`tab-button ${activeTab === 'itAdmins' ? 'active' : ''}`}
                onClick={() => setActiveTab('itAdmins')}
              >
                IT Admin Management
              </button>
              <button
                className={`tab-button ${activeTab === 'activities' ? 'active' : ''}`}
                onClick={() => setActiveTab('activities')}
              >
                Recent Activities
              </button>
            </div>
          </div>

          {/* Tab Content */}
          <div className="tab-content">
            {activeTab === 'itAdmins' ? (
              <ITAdminManagement />
            ) : (
              <RecentActivities activities={activities} />
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default MainAdminDashboard;