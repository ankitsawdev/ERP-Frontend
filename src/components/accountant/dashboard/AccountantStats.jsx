// import React from 'react';

// const AccountantStats = ({ stats }) => {
//   const statCards = [
//     { title: 'Total Collected', value: `₹${stats.totalCollected.toLocaleString()}`, icon: '💰', color: 'bg-green-500' },
//     { title: 'Pending Dues', value: `₹${stats.totalDue.toLocaleString()}`, icon: '📊', color: 'bg-yellow-500' },
//     { title: 'Students with Pending', value: stats.pendingCount, icon: '👨‍🎓', color: 'bg-red-500' }
//   ];

//   return (
//     <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//       {statCards.map((card, idx) => (
//         <div key={idx} className="bg-white rounded-lg shadow-md overflow-hidden">
//           <div className={`${card.color} px-4 py-3`}>
//             <div className="text-white text-2xl">{card.icon}</div>
//           </div>
//           <div className="p-4">
//             <h3 className="text-sm font-medium text-gray-500 uppercase">{card.title}</h3>
//             <p className="text-2xl font-bold text-gray-800 mt-2">{card.value}</p>
//           </div>
//         </div>
//       ))}
//     </div>
//   );
// };

// export default AccountantStats;


import React from 'react';
import { 
  CurrencyRupeeIcon, 
  ChartBarIcon, 
  UserGroupIcon,
  ArrowTrendingUpIcon,
  ClockIcon
} from '@heroicons/react/24/outline';

const AccountantStats = ({ stats }) => {
  const statCards = [
    { 
      title: 'Total Collected', 
      value: `₹${stats.totalCollected?.toLocaleString() || 0}`, 
      icon: CurrencyRupeeIcon, 
      color: '#10B981',
      change: '+15% this month',
      gradient: 'from-green-500 to-emerald-600'
    },
    { 
      title: 'Pending Dues', 
      value: `₹${stats.totalDue?.toLocaleString() || 0}`, 
      icon: ChartBarIcon, 
      color: '#F59E0B',
      change: 'Awaiting payment',
      gradient: 'from-yellow-500 to-orange-600'
    },
    { 
      title: 'Students with Pending', 
      value: stats.pendingCount || 0, 
      icon: UserGroupIcon, 
      color: '#EF4444',
      change: 'Need follow-up',
      gradient: 'from-red-500 to-rose-600'
    },
    { 
      title: 'This Month Collection', 
      value: `₹${stats.monthlyCollection?.toLocaleString() || 0}`, 
      icon: ArrowTrendingUpIcon, 
      color: '#7C3AED',
      change: '+22% vs last month',
      gradient: 'from-purple-500 to-blue-600'
    }
  ];

  return (
    <>
      <style>{`
        .stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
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
          font-size: 28px;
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
              '--change-color': card.title.includes('Pending') ? '#EF4444' : '#10B981'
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

export default AccountantStats;