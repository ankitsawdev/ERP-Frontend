// import React from 'react';

// const QuickSummary = ({ summary }) => {
//   const summaryCards = [
//     { 
//       title: 'Current Semester', 
//       value: summary.currentSemester, 
//       icon: '📚', 
//       color: 'bg-blue-500',
//       subtitle: `Semester ${summary.currentSemester}`
//     },
//     { 
//       title: 'Overall Attendance', 
//       value: `${summary.overallAttendance}%`, 
//       icon: '📊', 
//       color: 'bg-green-500',
//       subtitle: summary.overallAttendance >= 75 ? 'Good Standing' : 'Needs Improvement'
//     },
//     { 
//       title: 'Latest CGPA', 
//       value: summary.latestCGPA.toFixed(2), 
//       icon: '🎓', 
//       color: 'bg-purple-500',
//       subtitle: 'Out of 4.0'
//     },
//     { 
//       title: 'Fee Status', 
//       value: summary.feeStatus, 
//       icon: '💰', 
//       color: summary.feeStatus === 'Paid' ? 'bg-green-500' : 'bg-yellow-500',
//       subtitle: summary.feeStatus === 'Paid' ? 'All dues cleared' : 'Pending payment'
//     }
//   ];

//   return (
//     <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
//       {summaryCards.map((card, idx) => (
//         <div key={idx} className="bg-white rounded-lg shadow-md overflow-hidden transition-transform hover:scale-105">
//           <div className={`${card.color} px-4 py-3`}>
//             <div className="text-white text-2xl">{card.icon}</div>
//           </div>
//           <div className="p-4">
//             <h3 className="text-sm font-medium text-gray-500 uppercase">{card.title}</h3>
//             <p className="text-2xl font-bold text-gray-800 mt-2">{card.value}</p>
//             <p className="text-xs text-gray-500 mt-1">{card.subtitle}</p>
//           </div>
//         </div>
//       ))}
//     </div>
//   );
// };

// export default QuickSummary;



import React from 'react';
import { BookOpenIcon, ChartBarIcon, AcademicCapIcon, CurrencyRupeeIcon } from '@heroicons/react/24/outline';

const QuickSummary = ({ summary }) => {
  const summaryCards = [
    { 
      title: 'Current Semester', 
      value: summary.currentSemester, 
      icon: BookOpenIcon, 
      color: '#7C3AED',
      subtitle: `Semester ${summary.currentSemester}`,
      change: 'Ongoing'
    },
    { 
      title: 'Overall Attendance', 
      value: `${summary.overallAttendance}%`, 
      icon: ChartBarIcon, 
      color: '#10B981',
      subtitle: summary.overallAttendance >= 75 ? 'Good Standing' : 'Needs Improvement',
      change: summary.overallAttendance >= 75 ? '✅ Good' : '⚠️ Needs Attention'
    },
    { 
      title: 'Latest CGPA', 
      value: summary.latestCGPA.toFixed(2), 
      icon: AcademicCapIcon, 
      color: '#F59E0B',
      subtitle: 'Out of 4.0',
      change: 'Overall Performance'
    },
    { 
      title: 'Fee Status', 
      value: summary.feeStatus, 
      icon: CurrencyRupeeIcon, 
      color: summary.feeStatus === 'Paid' ? '#10B981' : '#F59E0B',
      subtitle: summary.feeStatus === 'Paid' ? 'All dues cleared' : 'Pending payment',
      change: summary.feeStatus === 'Paid' ? '✅ Paid' : '⚠️ Pending'
    }
  ];

  return (
    <>
      <style>{`
        .summary-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 20px;
          margin-bottom: 32px;
        }
        
        .summary-card {
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 20px;
          padding: 20px;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          position: relative;
          overflow: hidden;
        }
        
        .summary-card:hover {
          transform: translateY(-4px);
          border-color: var(--card-color);
          background: rgba(255, 255, 255, 0.05);
        }
        
        .summary-card::before {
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
        
        .summary-card:hover::before {
          opacity: 1;
        }
        
        .summary-icon-wrapper {
          width: 48px;
          height: 48px;
          border-radius: 16px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, var(--card-color) 0%, var(--card-color-light) 100%);
          margin-bottom: 16px;
        }
        
        .summary-icon {
          width: 24px;
          height: 24px;
          color: white;
        }
        
        .summary-value {
          font-family: 'Syne', sans-serif;
          font-size: 28px;
          font-weight: 800;
          background: linear-gradient(135deg, #fff 0%, rgba(255,255,255,0.8) 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          margin-bottom: 4px;
        }
        
        .summary-title {
          font-size: 13px;
          font-weight: 600;
          letter-spacing: 0.05em;
          text-transform: uppercase;
          color: rgba(255, 255, 255, 0.5);
          margin-bottom: 4px;
        }
        
        .summary-subtitle {
          font-size: 11px;
          color: rgba(255, 255, 255, 0.4);
          margin-top: 4px;
        }
        
        .summary-change {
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

      <div className="summary-grid">
        {summaryCards.map((card, index) => (
          <div 
            key={index} 
            className="summary-card"
            style={{ 
              '--card-color': card.color,
              '--card-color-light': card.color + '80',
              '--change-color': card.color
            }}
          >
            <div className="summary-icon-wrapper">
              <card.icon className="summary-icon" />
            </div>
            <div className="summary-title">{card.title}</div>
            <div className="summary-value">{card.value}</div>
            <div className="summary-subtitle">{card.subtitle}</div>
            <div className="summary-change">
              {card.change}
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default QuickSummary;