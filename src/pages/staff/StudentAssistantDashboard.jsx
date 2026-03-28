// import React, { useState, useEffect } from "react";
// import Layout from "../../components/common/Layout";
// import AdmissionStats from "../../components/student-assistant/dashboard/AdmissionStats";
// import AdmissionManagement from "../../components/student-assistant/admissions/AdmissionManagement";
// import { admissionService } from "../../services/studentAssistantService";
// import LoadingSpinner from "../../components/it-admin/common/LoadingSpinner";
// import {
//   Home,
//   Bell,
//   Settings,
//   HelpCircle,
//   Sparkles,
//   Users,
//   Calendar,
//   TrendingUp,
// } from "lucide-react";

// const StudentAssistantDashboard = () => {
//   const [stats, setStats] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [greeting, setGreeting] = useState("");

//   useEffect(() => {
//     fetchStats();
//     setGreeting(getGreeting());
//   }, []);

//   const getGreeting = () => {
//     const hour = new Date().getHours();
//     if (hour < 12) return "Good Morning";
//     if (hour < 17) return "Good Afternoon";
//     return "Good Evening";
//   };

//   const fetchStats = async () => {
//     setLoading(true);
//     try {
//       const statsData = await admissionService.getStats();
//       setStats(statsData);
//     } catch (error) {
//       console.error("Error fetching stats:", error);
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
//     <>
//       <style>{`
//         @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap');
        
//         .dashboard-gradient {
//           background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
//           background-size: 200% 200%;
//           animation: gradientShift 10s ease infinite;
//         }
        
//         @keyframes gradientShift {
//           0% { background-position: 0% 50%; }
//           50% { background-position: 100% 50%; }
//           100% { background-position: 0% 50%; }
//         }
        
//         @keyframes float {
//           0%, 100% { transform: translateY(0px); }
//           50% { transform: translateY(-10px); }
//         }
        
//         .float-animation {
//           animation: float 6s ease-in-out infinite;
//         }
//       `}</style>

//       <Layout>
//         <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-purple-50">
//           {/* Hero Section */}
//           <div className="relative overflow-hidden bg-gradient-to-r from-purple-600 via-pink-600 to-purple-600 text-white">
//             <div className="absolute inset-0 bg-black opacity-10"></div>
//             <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-10 rounded-full filter blur-3xl"></div>
//             <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-400 opacity-10 rounded-full filter blur-3xl"></div>

//             <div className="relative px-6 py-12 md:py-16">
//               <div className="max-w-7xl mx-auto">
//                 <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
//                   <div className="space-y-3">
//                     <div className="flex items-center gap-2">
//                       <Sparkles className="w-8 h-8 text-yellow-300 float-animation" />
//                       <span className="text-sm font-semibold bg-white/20 px-3 py-1 rounded-full backdrop-blur-sm">
//                         {greeting}!
//                       </span>
//                     </div>
//                     <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
//                       Student Assistant Dashboard
//                     </h1>
//                     <p className="text-lg text-purple-100 max-w-2xl">
//                       Manage student admissions and enrollment with our
//                       intelligent assistant
//                     </p>
//                   </div>

//                   <div className="flex gap-3">
//                     <div className="bg-white/20 backdrop-blur-sm rounded-xl p-3">
//                       <Calendar className="w-6 h-6" />
//                     </div>
//                     <div className="bg-white/20 backdrop-blur-sm rounded-xl p-3">
//                       <Users className="w-6 h-6" />
//                     </div>
//                     <div className="bg-white/20 backdrop-blur-sm rounded-xl p-3">
//                       <TrendingUp className="w-6 h-6" />
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* Main Content */}
//           <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
//             {/* Quick Stats */}
//             <AdmissionStats stats={stats} />

//             {/* Admission Management */}
//             <AdmissionManagement />
//           </div>
//         </div>
//       </Layout>
//     </>
//   );
// };

// export default StudentAssistantDashboard;




import React, { useState, useEffect } from "react";
import Layout from "../../components/common/Layout";
import AdmissionStats from "../../components/student-assistant/dashboard/AdmissionStats";
import AdmissionManagement from "../../components/student-assistant/admissions/AdmissionManagement";
import { admissionService } from "../../services/studentAssistantService";
import LoadingSpinner from "../../components/it-admin/common/LoadingSpinner";
import {
  SparklesIcon,
  UsersIcon,
  CalendarIcon,
  ArrowTrendingUpIcon,
  UserPlusIcon,
  AcademicCapIcon,
  ClipboardDocumentListIcon,
  CheckCircleIcon,
} from "@heroicons/react/24/outline";

const StudentAssistantDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [greeting, setGreeting] = useState("");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    fetchStats();
    setGreeting(getGreeting());
  }, []);

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good Morning";
    if (hour < 17) return "Good Afternoon";
    return "Good Evening";
  };

  const fetchStats = async () => {
    setLoading(true);
    try {
      const statsData = await admissionService.getStats();
      setStats(statsData);
    } catch (error) {
      console.error("Error fetching stats:", error);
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
        
        @keyframes gradientShift {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        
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
        
        .hero-section {
          background: linear-gradient(135deg, #7C3AED 0%, #2563EB 50%, #7C3AED 100%);
          background-size: 200% 200%;
          animation: gradientShift 10s ease infinite;
          position: relative;
          overflow: hidden;
          border-radius: 24px;
          margin-bottom: 32px;
        }
        
        .hero-section::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: radial-gradient(circle at 20% 50%, rgba(255,255,255,0.1) 0%, transparent 50%);
        }
        
        .float-animation {
          animation: float 6s ease-in-out infinite;
        }
        
        .animate-fadeInUp {
          animation: fadeInUp 0.6s ease-out;
        }
        
        .hero-icon-wrapper {
          background: rgba(255,255,255,0.2);
          backdrop-filter: blur(10px);
          border-radius: 16px;
          padding: 12px;
          transition: all 0.3s ease;
        }
        
        .hero-icon-wrapper:hover {
          transform: translateY(-4px);
          background: rgba(255,255,255,0.3);
        }
        
        .greeting-badge {
          background: rgba(255,255,255,0.2);
          backdrop-filter: blur(10px);
          border-radius: 40px;
          padding: 6px 16px;
          font-size: 13px;
          font-weight: 500;
          display: inline-flex;
          align-items: center;
          gap: 8px;
        }
      `}</style>

      <Layout>
        <div className={`${mounted ? 'animate-fadeInUp' : ''}`}>
          {/* Hero Section */}
          <div className="hero-section">
            <div className="relative px-8 py-12 md:py-16">
              <div className="max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                  <div className="space-y-4">
                    <div className="greeting-badge">
                      <SparklesIcon className="w-4 h-4 text-yellow-300 float-animation" />
                      <span>{greeting}!</span>
                    </div>
                    <h1 className="text-4xl md:text-5xl font-bold text-white" style={{ fontFamily: "'Syne', sans-serif" }}>
                      Student Assistant Dashboard
                    </h1>
                    <p className="text-lg text-purple-100 max-w-2xl" style={{ fontFamily: "'DM Sans', sans-serif" }}>
                      Manage student admissions and enrollment with our intelligent assistant
                    </p>
                  </div>

                  <div className="flex gap-3">
                    <div className="hero-icon-wrapper">
                      <CalendarIcon className="w-6 h-6 text-white" />
                    </div>
                    <div className="hero-icon-wrapper">
                      <UsersIcon className="w-6 h-6 text-white" />
                    </div>
                    <div className="hero-icon-wrapper">
                      <ArrowTrendingUpIcon className="w-6 h-6 text-white" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="space-y-8">
            {/* Quick Stats */}
            <AdmissionStats stats={stats} />

            {/* Admission Management */}
            <AdmissionManagement />
          </div>
        </div>
      </Layout>
    </>
  );
};

export default StudentAssistantDashboard;