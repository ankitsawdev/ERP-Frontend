// import React, { useState, useEffect } from "react";
// import Layout from "../../components/common/Layout";
// import SummaryCards from "../../components/it-admin/dashboard/SummaryCards";
// import ModuleCards from "../../components/it-admin/dashboard/ModuleCards";
// import DepartmentManagement from "../../components/it-admin/departments/DepartmentManagement";
// import ProgramManagement from "../../components/it-admin/programs/ProgramManagement";
// import CourseManagement from "../../components/it-admin/courses/CourseManagement";
// import FacultyManagement from "../../components/it-admin/faculty/FacultyManagement";
// import StaffManagement from "../../components/it-admin/staff/StaffManagement";
// import { statsService } from "../../services/itAdminService";
// import LoadingSpinner from "../../components/it-admin/common/LoadingSpinner";
// import Button from "../../components/common/Button";

// const ITAdminDashboard = () => {
//   const [activeModule, setActiveModule] = useState(null);
//   const [stats, setStats] = useState(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     fetchStats();
//   }, []);

//   const fetchStats = async () => {
//     setLoading(true);
//     try {
//       const statsData = await statsService.getStats();
//       setStats(statsData);
//     } catch (error) {
//       console.error("Error fetching stats:", error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleModuleSelect = (moduleId) => {
//     setActiveModule(moduleId);
//     window.scrollTo({ top: 0, behavior: "smooth" });
//   };

//   const renderModule = () => {
//     switch (activeModule) {
//       case "departments":
//         return <DepartmentManagement />;
//       case "programs":
//         return <ProgramManagement />;
//       case "courses":
//         return <CourseManagement />;
//       case "faculty":
//         return <FacultyManagement />;
//       case "accountants":
//         return <StaffManagement type="accountants" />;
//       case "librarians":
//         return <StaffManagement type="librarians" />;
//       case "program-assistants":
//         return <StaffManagement type="programAssistants" />;
//       case "student-assistants":
//         return <StaffManagement type="studentAssistants" />;
//       default:
//         return null;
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
//       {!activeModule ? (
//         <>
//           {/* Summary Cards */}
//           <div className="mb-12">
//             <h2 className="text-2xl font-bold text-gray-800 mb-6">
//               Key Metrics
//             </h2>
//             <SummaryCards stats={stats} />
//           </div>

//           {/* Modules Section */}
//           <div>
//             <h2 className="text-2xl font-bold text-gray-800 mb-6">
//               Management Modules
//             </h2>
//             <ModuleCards onModuleSelect={handleModuleSelect} />
//           </div>
//         </>
//       ) : (
//         <>
//           {/* Back Button with Animation */}
//           <div className="flex items-center justify-between mb-8 animate-fadeIn">
//             <Button
//               onClick={() => setActiveModule(null)}
//               variant="outline"
//               className="flex items-center space-x-2"
//             >
//               <svg
//                 className="w-5 h-5"
//                 fill="none"
//                 stroke="currentColor"
//                 viewBox="0 0 24 24"
//               >
//                 <path
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                   strokeWidth={2}
//                   d="M10 19l-7-7m0 0l7-7m-7 7h18"
//                 />
//               </svg>
//               <span>Back to Dashboard</span>
//             </Button>
//           </div>
//           <div className="animate-fadeIn">{renderModule()}</div>
//         </>
//       )}
//     </Layout>
//   );
// };

// export default ITAdminDashboard;




import React, { useState, useEffect } from "react";
import Layout from "../../components/common/Layout";
import SummaryCards from "../../components/it-admin/dashboard/SummaryCards";
import ModuleCards from "../../components/it-admin/dashboard/ModuleCards";
import DepartmentManagement from "../../components/it-admin/departments/DepartmentManagement";
import ProgramManagement from "../../components/it-admin/programs/ProgramManagement";
import CourseManagement from "../../components/it-admin/courses/CourseManagement";
import FacultyManagement from "../../components/it-admin/faculty/FacultyManagement";
import StaffManagement from "../../components/it-admin/staff/StaffManagement";
import { statsService } from "../../services/itAdminService";
import LoadingSpinner from "../../components/it-admin/common/LoadingSpinner";
import { ArrowLeftIcon, HomeIcon } from "@heroicons/react/24/outline";

const ITAdminDashboard = () => {
  const [activeModule, setActiveModule] = useState(null);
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
      const statsData = await statsService.getStats();
      setStats(statsData);
    } catch (error) {
      console.error("Error fetching stats:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleModuleSelect = (moduleId) => {
    setActiveModule(moduleId);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const renderModule = () => {
    switch (activeModule) {
      case "departments":
        return <DepartmentManagement />;
      case "programs":
        return <ProgramManagement />;
      case "courses":
        return <CourseManagement />;
      case "faculty":
        return <FacultyManagement />;
      case "accountants":
        return <StaffManagement type="accountants" />;
      case "librarians":
        return <StaffManagement type="librarians" />;
      case "program-assistants":
        return <StaffManagement type="programAssistants" />;
      case "student-assistants":
        return <StaffManagement type="studentAssistants" />;
      default:
        return null;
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
    <Layout>
      <style>{`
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
        
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        
        .animate-fadeInUp {
          animation: fadeInUp 0.5s ease-out;
        }
        
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }
        
        .dashboard-section-title {
          font-family: 'Syne', sans-serif;
          font-size: 24px;
          font-weight: 700;
          background: linear-gradient(135deg, #fff 0%, rgba(255,255,255,0.7) 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          margin-bottom: 24px;
        }
        
        .back-button {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 10px 20px;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 12px;
          color: rgba(255, 255, 255, 0.8);
          font-weight: 500;
          transition: all 0.2s ease;
          cursor: pointer;
        }
        
        .back-button:hover {
          background: rgba(255, 255, 255, 0.1);
          border-color: rgba(255, 255, 255, 0.2);
          transform: translateX(-4px);
        }
        
        .back-button svg {
          width: 18px;
          height: 18px;
          transition: transform 0.2s ease;
        }
        
        .back-button:hover svg {
          transform: translateX(-2px);
        }
      `}</style>

      {!activeModule ? (
        <div className="animate-fadeInUp">
          {/* Summary Cards */}
          <div className="mb-12">
            <h2 className="dashboard-section-title">Key Metrics</h2>
            <SummaryCards stats={stats} />
          </div>

          {/* Modules Section */}
          <div>
            <h2 className="dashboard-section-title">Management Modules</h2>
            <ModuleCards onModuleSelect={handleModuleSelect} />
          </div>
        </div>
      ) : (
        <div className="animate-fadeIn">
          {/* Back Button */}
          <div className="flex items-center justify-between mb-8">
            <button
              onClick={() => setActiveModule(null)}
              className="back-button"
            >
              <ArrowLeftIcon />
              <span>Back to Dashboard</span>
            </button>
            <button
              onClick={() => {
                setActiveModule(null);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="back-button"
              style={{ background: "rgba(124, 58, 237, 0.1)", borderColor: "rgba(124, 58, 237, 0.3)" }}
            >
              <HomeIcon />
              <span>Home</span>
            </button>
          </div>
          
          {/* Module Content */}
          <div className="animate-fadeIn">
            {renderModule()}
          </div>
        </div>
      )}
    </Layout>
  );
};

export default ITAdminDashboard;