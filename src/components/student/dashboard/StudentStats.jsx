// import React from 'react';

// const StudentStats = ({ stats = {} }) => {
//   // 🔹 Utility functions (clean + reusable)
//   const safeNumber = (val) => {
//     const num = Number(val);
//     return isNaN(num) ? 0 : num;
//   };

//   const formatCGPA = (val) => {
//     const num = Number(val);
//     return isNaN(num) ? 'N/A' : num.toFixed(2);
//   };

//   const safePercentage = (val) => {
//     const num = Number(val);
//     return isNaN(num) ? '0%' : `${num}%`;
//   };

//   const statCards = [
//     { 
//       title: 'Current Semester', 
//       value: stats?.currentSemester || 'N/A', 
//       icon: '📚', 
//       color: 'bg-blue-500',
//       subtitle: stats?.currentSemester ? `Semester ${stats.currentSemester}` : 'No data'
//     },
//     { 
//       title: 'CGPA', 
//       value: formatCGPA(stats?.cgpa), 
//       icon: '🎓', 
//       color: 'bg-purple-500',
//       subtitle: 'Overall Performance'
//     },
//     { 
//       title: 'Attendance', 
//       value: safePercentage(stats?.attendance), 
//       icon: '📊', 
//       color: 'bg-green-500',
//       subtitle: safeNumber(stats?.attendance) >= 75 ? 'Good Standing' : 'Needs Improvement'
//     },
//     { 
//       title: 'Credits Earned', 
//       value: safeNumber(stats?.creditsEarned), 
//       icon: '⭐', 
//       color: 'bg-orange-500',
//       subtitle: 'Total Credits'
//     },
//     { 
//       title: 'Fee Status', 
//       value: stats?.feeStatus || 'Unknown', 
//       icon: '💰', 
//       color: stats?.feeStatus === 'Paid' ? 'bg-green-500' : 'bg-yellow-500',
//       subtitle: stats?.feeStatus === 'Paid' ? 'All dues cleared' : 'Pending payment'
//     }
//   ];

//   return (
//     <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
//       {statCards.map((card, idx) => (
//         <div 
//           key={idx} 
//           className="bg-white rounded-xl shadow-md overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-lg"
//         >
//           <div className={`${card.color} px-4 py-3`}>
//             <div className="text-white text-2xl">{card.icon}</div>
//           </div>
//           <div className="p-4">
//             <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wide">
//               {card.title}
//             </h3>
//             <p className="text-2xl font-bold text-gray-800 mt-2">
//               {card.value}
//             </p>
//             <p className="text-xs text-gray-500 mt-1">
//               {card.subtitle}
//             </p>
//           </div>
//         </div>
//       ))}
//     </div>
//   );
// };

// export default StudentStats;



import React from 'react';
import { 
  AcademicCapIcon, 
  ChartBarIcon, 
  StarIcon, 
  CurrencyRupeeIcon,
  CalendarIcon 
} from '@heroicons/react/24/outline';

const StudentStats = ({ stats = {} }) => {
  const safeNumber = (val) => {
    const num = Number(val);
    return isNaN(num) ? 0 : num;
  };

  const formatCGPA = (val) => {
    const num = Number(val);
    return isNaN(num) ? 'N/A' : num.toFixed(2);
  };

  const safePercentage = (val) => {
    const num = Number(val);
    return isNaN(num) ? '0%' : `${num}%`;
  };

  const statCards = [
    { 
      title: 'Current Semester', 
      value: stats?.currentSemester || 'N/A', 
      icon: CalendarIcon, 
      color: '#7C3AED',
      subtitle: stats?.currentSemester ? `Semester ${stats.currentSemester}` : 'No data'
    },
    { 
      title: 'CGPA', 
      value: formatCGPA(stats?.cgpa), 
      icon: AcademicCapIcon, 
      color: '#10B981',
      subtitle: 'Overall Performance'
    },
    { 
      title: 'Attendance', 
      value: safePercentage(stats?.attendance), 
      icon: ChartBarIcon, 
      color: '#F59E0B',
      subtitle: safeNumber(stats?.attendance) >= 75 ? 'Good Standing' : 'Needs Improvement'
    },
    { 
      title: 'Credits Earned', 
      value: safeNumber(stats?.creditsEarned), 
      icon: StarIcon, 
      color: '#EC489A',
      subtitle: 'Total Credits'
    },
    { 
      title: 'Fee Status', 
      value: stats?.feeStatus || 'Unknown', 
      icon: CurrencyRupeeIcon, 
      color: stats?.feeStatus === 'Paid' ? '#10B981' : '#F59E0B',
      subtitle: stats?.feeStatus === 'Paid' ? 'All dues cleared' : 'Pending payment'
    }
  ];

  return (
    <>
      <style>{`
        .stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 16px;
          margin-bottom: 24px;
        }
        
        .stat-card-mini {
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 16px;
          padding: 16px;
          transition: all 0.2s ease;
        }
        
        .stat-card-mini:hover {
          background: rgba(255, 255, 255, 0.05);
          transform: translateY(-2px);
        }
        
        .stat-icon-mini {
          width: 32px;
          height: 32px;
          margin-bottom: 12px;
        }
        
        .stat-value-mini {
          font-family: 'Syne', sans-serif;
          font-size: 24px;
          font-weight: 700;
          color: white;
          margin-bottom: 4px;
        }
        
        .stat-title-mini {
          font-size: 10px;
          font-weight: 600;
          letter-spacing: 0.05em;
          text-transform: uppercase;
          color: rgba(255, 255, 255, 0.5);
          margin-bottom: 2px;
        }
        
        .stat-subtitle-mini {
          font-size: 10px;
          color: rgba(255, 255, 255, 0.3);
        }
      `}</style>

      <div className="stats-grid">
        {statCards.map((card, idx) => (
          <div key={idx} className="stat-card-mini">
            <card.icon className="stat-icon-mini" style={{ color: card.color }} />
            <div className="stat-title-mini">{card.title}</div>
            <div className="stat-value-mini">{card.value}</div>
            <div className="stat-subtitle-mini">{card.subtitle}</div>
          </div>
        ))}
      </div>
    </>
  );
};

export default StudentStats;