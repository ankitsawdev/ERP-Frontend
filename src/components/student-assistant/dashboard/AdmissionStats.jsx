// import React from "react";
// import {
//   Users,
//   TrendingUp,
//   Award,
//   BarChart3,
//   ArrowUpRight,
//   ArrowDownRight,
// } from "lucide-react";

// const AdmissionStats = ({ stats }) => {
//   const statCards = [
//     {
//       title: "Total Admissions",
//       value: stats.total,
//       icon: Users,
//       color: "from-blue-500 to-cyan-500",
//       bgGradient: "from-blue-50 to-cyan-50",
//       trend: "+12%",
//       trendUp: true,
//     },
//     {
//       title: "Current Session",
//       value: stats.currentSession,
//       icon: TrendingUp,
//       color: "from-green-500 to-emerald-500",
//       bgGradient: "from-green-50 to-emerald-50",
//       isSession: true,
//     },
//     {
//       title: "Admitted",
//       value: stats.admitted,
//       icon: Award,
//       color: "from-purple-500 to-pink-500",
//       bgGradient: "from-purple-50 to-pink-50",
//       trend: "+8%",
//       trendUp: true,
//     },
//     {
//       title: "Pending",
//       value: stats.pending,
//       icon: BarChart3,
//       color: "from-orange-500 to-red-500",
//       bgGradient: "from-orange-50 to-red-50",
//       trend: "-3%",
//       trendUp: false,
//     },
//   ];

//   return (
//     <>
//       <style>{`
//         @keyframes slideIn {
//           from {
//             opacity: 0;
//             transform: translateY(20px);
//           }
//           to {
//             opacity: 1;
//             transform: translateY(0);
//           }
//         }
        
//         .stat-card {
//           animation: slideIn 0.5s ease-out forwards;
//           opacity: 0;
//         }
        
//         .stat-card:nth-child(1) { animation-delay: 0.1s; }
//         .stat-card:nth-child(2) { animation-delay: 0.2s; }
//         .stat-card:nth-child(3) { animation-delay: 0.3s; }
//         .stat-card:nth-child(4) { animation-delay: 0.4s; }
//       `}</style>

//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
//         {statCards.map((card, idx) => (
//           <div key={idx} className="stat-card group">
//             <div className="relative overflow-hidden rounded-2xl bg-white shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
//               {/* Gradient Background */}
//               <div
//                 className={`absolute inset-0 bg-gradient-to-br ${card.bgGradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
//               ></div>

//               <div className="relative p-6">
//                 <div className="flex items-center justify-between mb-4">
//                   <div
//                     className={`p-3 rounded-xl bg-gradient-to-br ${card.color} shadow-lg`}
//                   >
//                     <card.icon className="w-6 h-6 text-white" />
//                   </div>
//                   {card.trend && (
//                     <div
//                       className={`flex items-center gap-1 text-sm font-medium ${card.trendUp ? "text-green-600" : "text-red-600"}`}
//                     >
//                       {card.trendUp ? (
//                         <ArrowUpRight className="w-4 h-4" />
//                       ) : (
//                         <ArrowDownRight className="w-4 h-4" />
//                       )}
//                       {card.trend}
//                     </div>
//                   )}
//                 </div>

//                 <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wider mb-2">
//                   {card.title}
//                 </h3>

//                 {card.isSession ? (
//                   <p className="text-2xl font-bold text-gray-800">
//                     {card.value}
//                   </p>
//                 ) : (
//                   <div>
//                     <p className="text-3xl font-bold text-gray-800 mb-1">
//                       {card.value}
//                     </p>
//                     <p className="text-xs text-gray-400">
//                       {card.title === "Admitted"
//                         ? "successfully enrolled"
//                         : "awaiting review"}
//                     </p>
//                   </div>
//                 )}

//                 {/* Decorative Element */}
//                 <div className="absolute bottom-0 right-0 opacity-10 group-hover:opacity-20 transition-opacity">
//                   <card.icon className="w-24 h-24" />
//                 </div>
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>
//     </>
//   );
// };

// export default AdmissionStats;



import React from 'react';
import {
  UserPlusIcon,
  CheckCircleIcon,
  ClockIcon,
  XCircleIcon,
  AcademicCapIcon,
  ChartBarIcon
} from '@heroicons/react/24/outline';

const AdmissionStats = ({ stats }) => {
  const statCards = [
    {
      title: 'Total Applications',
      value: stats?.totalApplications || 0,
      icon: UserPlusIcon,
      color: '#7C3AED',
      change: '+15% this month',
      gradient: 'from-purple-500 to-purple-600'
    },
    {
      title: 'Approved Applications',
      value: stats?.approved || 0,
      icon: CheckCircleIcon,
      color: '#10B981',
      change: '+8% this week',
      gradient: 'from-green-500 to-emerald-600'
    },
    {
      title: 'Pending Review',
      value: stats?.pending || 0,
      icon: ClockIcon,
      color: '#F59E0B',
      change: 'Awaiting action',
      gradient: 'from-yellow-500 to-orange-600'
    },
    {
      title: 'Rejected Applications',
      value: stats?.rejected || 0,
      icon: XCircleIcon,
      color: '#EF4444',
      change: '-3% this month',
      gradient: 'from-red-500 to-rose-600'
    },
    {
      title: 'Enrolled Students',
      value: stats?.enrolled || 0,
      icon: AcademicCapIcon,
      color: '#0891B2',
      change: '+25 new this semester',
      gradient: 'from-cyan-500 to-teal-600'
    },
    {
      title: 'Admission Rate',
      value: `${stats?.admissionRate || 0}%`,
      icon: ChartBarIcon,
      color: '#4F46E5',
      change: 'Above target',
      gradient: 'from-indigo-500 to-blue-600'
    }
  ];

  return (
    <>
      <style>{`
        .stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 20px;
          margin-bottom: 32px;
        }
        
        .stat-card {
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 20px;
          padding: 20px;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          position: relative;
          overflow: hidden;
        }
        
        .stat-card:hover {
          transform: translateY(-4px);
          border-color: var(--card-color);
          background: rgba(255, 255, 255, 0.05);
        }
        
        .stat-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 3px;
          background: var(--card-color);
          opacity: 0;
          transition: opacity 0.3s ease;
        }
        
        .stat-card:hover::before {
          opacity: 1;
        }
        
        .stat-icon-wrapper {
          width: 48px;
          height: 48px;
          border-radius: 16px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, var(--card-color) 0%, var(--card-color-light) 100%);
          margin-bottom: 16px;
        }
        
        .stat-icon {
          width: 24px;
          height: 24px;
          color: white;
        }
        
        .stat-value {
          font-family: 'Syne', sans-serif;
          font-size: 32px;
          font-weight: 800;
          background: linear-gradient(135deg, #fff 0%, rgba(255,255,255,0.8) 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          margin-bottom: 8px;
        }
        
        .stat-title {
          font-size: 13px;
          font-weight: 600;
          letter-spacing: 0.05em;
          text-transform: uppercase;
          color: rgba(255, 255, 255, 0.5);
          margin-bottom: 4px;
        }
        
        .stat-change {
          font-size: 11px;
          color: var(--change-color);
          display: flex;
          align-items: center;
          gap: 4px;
          margin-top: 12px;
          padding-top: 12px;
          border-top: 1px solid rgba(255, 255, 255, 0.05);
        }
      `}</style>

      <div className="stats-grid">
        {statCards.map((card, index) => (
          <div 
            key={index} 
            className="stat-card"
            style={{ 
              '--card-color': card.color,
              '--card-color-light': card.color + '80',
              '--change-color': card.title.includes('Rejected') ? '#EF4444' : '#10B981'
            }}
          >
            <div className="stat-icon-wrapper">
              <card.icon className="stat-icon" />
            </div>
            <div className="stat-title">{card.title}</div>
            <div className="stat-value">{card.value}</div>
            <div className="stat-change">
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
              {card.change}
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default AdmissionStats;