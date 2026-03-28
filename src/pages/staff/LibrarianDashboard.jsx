// import React, { useState, useEffect } from 'react';
// import Layout from '../../components/common/Layout';
// import LibrarianStats from '../../components/librarian/dashboard/LibrarianStats';
// import BookManagement from '../../components/librarian/books/BookManagement';
// import { librarianService } from '../../services/librarianService';
// import LoadingSpinner from '../../components/it-admin/common/LoadingSpinner';

// const LibrarianDashboard = () => {
//   const [stats, setStats] = useState(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     fetchStats();
//   }, []);

//   const fetchStats = async () => {
//     setLoading(true);
//     try {
//       const statsData = await librarianService.getStats();
//       setStats(statsData);
//     } catch (error) {
//       console.error('Error fetching stats:', error);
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
//           <h1 className="text-3xl font-bold text-gray-800 mb-2">Librarian Dashboard</h1>
//           <p className="text-gray-600">Manage books and track issues/returns</p>
//         </div>

//         <LibrarianStats stats={stats} />

//         <BookManagement />
//       </div>
//     </Layout>
//   );
// };

// export default LibrarianDashboard;



import React, { useState, useEffect } from 'react';
import Layout from '../../components/common/Layout';
import LibrarianStats from '../../components/librarian/dashboard/LibrarianStats';
import BookManagement from '../../components/librarian/books/BookManagement';
import { librarianService } from '../../services/librarianService';
import LoadingSpinner from '../../components/it-admin/common/LoadingSpinner';
import { BookOpenIcon, SparklesIcon } from '@heroicons/react/24/outline';

const LibrarianDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    fetchStats();
  }, []);

  const fetchStats = async () => {
    setLoading(true);
    try {
      const statsData = await librarianService.getStats();
      setStats(statsData);
    } catch (error) {
      console.error('Error fetching stats:', error);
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
      `}</style>

      <Layout>
        <div className={`${mounted ? 'animate-fadeInUp' : ''}`}>
          <div className="dashboard-header">
            <h1 className="dashboard-title">
              <BookOpenIcon className="w-8 h-8 text-purple-400" />
              Librarian Dashboard
            </h1>
            <p className="dashboard-subtitle">Manage books and track issues/returns</p>
          </div>

          <LibrarianStats stats={stats} />

          <BookManagement />
        </div>
      </Layout>
    </>
  );
};

export default LibrarianDashboard;