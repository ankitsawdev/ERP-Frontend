// import React from 'react';

// const MainAdminStats = ({ stats }) => {
//   const statCards = [
//     { 
//       title: 'Total IT Admins', 
//       value: stats.total, 
//       icon: '👥', 
//       color: 'bg-blue-500',
//       subtitle: 'Total registered'
//     },
//     { 
//       title: 'Active Admins', 
//       value: stats.active, 
//       icon: '✅', 
//       color: 'bg-green-500',
//       subtitle: 'Currently active'
//     },
//     { 
//       title: 'Inactive Admins', 
//       value: stats.inactive, 
//       icon: '⏸️', 
//       color: 'bg-yellow-500',
//       subtitle: 'Inactive accounts'
//     }
//   ];

//   return (
//     <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//       {statCards.map((card, idx) => (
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

// export default MainAdminStats;



import React from 'react';
import { ShieldCheckIcon, UserGroupIcon, UserMinusIcon } from '@heroicons/react/24/outline';

const MainAdminStats = ({ stats }) => {
  const statCards = [
    { 
      title: 'Total IT Admins', 
      value: stats.total, 
      icon: ShieldCheckIcon,
      color: '#7C3AED',
      gradient: 'from-purple-500 to-purple-600',
      subtitle: 'Total registered',
      change: '+12% this month'
    },
    { 
      title: 'Active Admins', 
      value: stats.active, 
      icon: UserGroupIcon,
      color: '#10B981',
      gradient: 'from-green-500 to-emerald-600',
      subtitle: 'Currently active',
      change: '+8% this week'
    },
    { 
      title: 'Inactive Admins', 
      value: stats.inactive, 
      icon: UserMinusIcon,
      color: '#F59E0B',
      gradient: 'from-yellow-500 to-orange-600',
      subtitle: 'Inactive accounts',
      change: '-3% this month'
    }
  ];

  return (
    <>
      <style>{`
        .stats-card-modern {
          background: linear-gradient(135deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.02) 100%);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 20px;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          overflow: hidden;
          position: relative;
        }
        .stats-card-modern::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 3px;
          background: linear-gradient(90deg, var(--accent-color), var(--accent-color-light));
          opacity: 0;
          transition: opacity 0.3s ease;
        }
        .stats-card-modern:hover {
          transform: translateY(-4px);
          border-color: rgba(255,255,255,0.15);
          background: linear-gradient(135deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.03) 100%);
        }
        .stats-card-modern:hover::before {
          opacity: 1;
        }
        .stats-icon-wrapper {
          width: 48px;
          height: 48px;
          border-radius: 16px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.05) 100%);
          margin-bottom: 20px;
        }
        .stats-icon {
          width: 28px;
          height: 28px;
        }
        .stats-value {
          font-family: 'Syne', sans-serif;
          font-size: 36px;
          font-weight: 800;
          background: linear-gradient(135deg, #fff 0%, rgba(255,255,255,0.8) 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          margin-bottom: 8px;
          line-height: 1.2;
        }
        .stats-title {
          font-size: 13px;
          font-weight: 600;
          letter-spacing: 0.05em;
          text-transform: uppercase;
          color: rgba(255,255,255,0.4);
          margin-bottom: 4px;
        }
        .stats-subtitle {
          font-size: 12px;
          color: rgba(255,255,255,0.3);
          margin-bottom: 12px;
        }
        .stats-change {
          font-size: 11px;
          color: var(--change-color);
          display: flex;
          align-items: center;
          gap: 4px;
          padding-top: 12px;
          border-top: 1px solid rgba(255,255,255,0.05);
        }
      `}</style>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {statCards.map((card, idx) => (
          <div 
            key={idx} 
            className="stats-card-modern"
            style={{ 
              '--accent-color': card.color,
              '--accent-color-light': card.color + '80',
              '--change-color': card.title.includes('Inactive') ? '#EF4444' : '#10B981'
            }}
          >
            <div className="p-6">
              <div className="stats-icon-wrapper">
                <card.icon 
                  className="stats-icon" 
                  style={{ color: card.color }}
                />
              </div>
              <div className="stats-title">{card.title}</div>
              <div className="stats-value">{card.value}</div>
              <div className="stats-subtitle">{card.subtitle}</div>
              <div className="stats-change">
                <span>{card.change}</span>
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default MainAdminStats;