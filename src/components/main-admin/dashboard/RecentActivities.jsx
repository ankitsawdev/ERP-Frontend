// import React from 'react';

// const RecentActivities = ({ activities }) => {
//   const getActivityIcon = (action) => {
//     if (action.includes('Created')) return '✅';
//     if (action.includes('Updated')) return '✏️';
//     if (action.includes('Deleted')) return '🗑️';
//     return '📋';
//   };

//   const getActivityColor = (action) => {
//     if (action.includes('Created')) return 'border-green-500 bg-green-50';
//     if (action.includes('Updated')) return 'border-blue-500 bg-blue-50';
//     if (action.includes('Deleted')) return 'border-red-500 bg-red-50';
//     return 'border-gray-500 bg-gray-50';
//   };

//   // Calculate statistics for activities
//   const getActivityStats = () => {
//     const created = activities.filter(a => a.action.includes('Created')).length;
//     const updated = activities.filter(a => a.action.includes('Updated')).length;
//     const deleted = activities.filter(a => a.action.includes('Deleted')).length;
//     return { created, updated, deleted };
//   };

//   const stats = getActivityStats();

//   return (
//     <div className="bg-white rounded-lg shadow-md overflow-hidden">
//       <div className="bg-gradient-to-r from-gray-700 to-gray-900 px-6 py-4">
//         <h2 className="text-xl font-bold text-white">Recent Activities</h2>
//         <p className="text-sm text-gray-300">Latest system activities and changes</p>
//       </div>
      
//       <div className="p-6">
//         {/* Activity Summary Stats */}
//         <div className="grid grid-cols-3 gap-4 mb-6">
//           <div className="bg-green-50 p-3 rounded-lg text-center">
//             <p className="text-xs text-gray-600">Created</p>
//             <p className="text-xl font-bold text-green-600">{stats.created}</p>
//           </div>
//           <div className="bg-blue-50 p-3 rounded-lg text-center">
//             <p className="text-xs text-gray-600">Updated</p>
//             <p className="text-xl font-bold text-blue-600">{stats.updated}</p>
//           </div>
//           <div className="bg-red-50 p-3 rounded-lg text-center">
//             <p className="text-xs text-gray-600">Deleted</p>
//             <p className="text-xl font-bold text-red-600">{stats.deleted}</p>
//           </div>
//         </div>

//         {/* Activities List */}
//         {activities.length === 0 ? (
//           <div className="text-center py-8 text-gray-500">
//             <div className="text-4xl mb-2">📭</div>
//             <p>No recent activities to display.</p>
//           </div>
//         ) : (
//           <div className="space-y-4 max-h-[600px] overflow-y-auto">
//             {activities.map((activity) => (
//               <div
//                 key={activity.id}
//                 className={`flex items-start space-x-3 p-3 rounded-lg border-l-4 ${getActivityColor(activity.action)} transition-all hover:shadow-md`}
//               >
//                 <div className="flex-shrink-0 text-2xl">
//                   {getActivityIcon(activity.action)}
//                 </div>
//                 <div className="flex-1">
//                   <div className="flex justify-between items-start flex-wrap gap-2">
//                     <div className="flex-1">
//                       <p className="font-medium text-gray-900">{activity.action}</p>
//                       <p className="text-sm text-gray-600 mt-1">{activity.details}</p>
//                     </div>
//                     <span className="text-xs text-gray-500 whitespace-nowrap">
//                       {new Date(activity.timestamp).toLocaleString()}
//                     </span>
//                   </div>
//                   <div className="flex items-center mt-2">
//                     <div className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
//                       By: {activity.user}
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default RecentActivities;




import React from 'react';
import { 
  CheckCircleIcon, 
  PencilIcon, 
  TrashIcon, 
  ClockIcon,
  UserCircleIcon,
  DocumentTextIcon 
} from '@heroicons/react/24/outline';

const RecentActivities = ({ activities }) => {
  const getActivityIcon = (action) => {
    if (action.includes('Created')) return CheckCircleIcon;
    if (action.includes('Updated')) return PencilIcon;
    if (action.includes('Deleted')) return TrashIcon;
    return DocumentTextIcon;
  };

  const getActivityColor = (action) => {
    if (action.includes('Created')) return '#10B981';
    if (action.includes('Updated')) return '#3B82F6';
    if (action.includes('Deleted')) return '#EF4444';
    return '#6B7280';
  };

  const getActivityGradient = (action) => {
    if (action.includes('Created')) return 'from-green-500/20 to-emerald-500/10';
    if (action.includes('Updated')) return 'from-blue-500/20 to-indigo-500/10';
    if (action.includes('Deleted')) return 'from-red-500/20 to-rose-500/10';
    return 'from-gray-500/20 to-gray-600/10';
  };

  // Calculate statistics for activities
  const getActivityStats = () => {
    const created = activities.filter(a => a.action.includes('Created')).length;
    const updated = activities.filter(a => a.action.includes('Updated')).length;
    const deleted = activities.filter(a => a.action.includes('Deleted')).length;
    return { created, updated, deleted };
  };

  const stats = getActivityStats();

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500;600&display=swap');

        .activities-container {
          font-family: 'DM Sans', sans-serif;
        }
        .activities-header {
          background: linear-gradient(135deg, rgba(124, 58, 237, 0.1) 0%, rgba(37, 99, 235, 0.1) 100%);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 20px;
          padding: 24px;
          margin-bottom: 24px;
        }
        .activities-title {
          font-family: 'Syne', sans-serif;
          font-size: 20px;
          font-weight: 700;
          background: linear-gradient(135deg, #fff 0%, rgba(255,255,255,0.8) 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          margin-bottom: 4px;
        }
        .activities-subtitle {
          font-size: 13px;
          color: rgba(255,255,255,0.4);
        }
        .stat-card-mini {
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 16px;
          padding: 16px;
          text-align: center;
          transition: all 0.2s ease;
        }
        .stat-card-mini:hover {
          background: rgba(255,255,255,0.05);
          transform: translateY(-2px);
        }
        .stat-value-mini {
          font-family: 'Syne', sans-serif;
          font-size: 28px;
          font-weight: 700;
          margin-bottom: 4px;
        }
        .stat-label-mini {
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.05em;
          text-transform: uppercase;
          color: rgba(255,255,255,0.5);
        }
        .activity-item {
          background: rgba(255,255,255,0.02);
          border: 1px solid rgba(255,255,255,0.05);
          border-radius: 16px;
          padding: 16px;
          transition: all 0.2s ease;
          position: relative;
          overflow: hidden;
        }
        .activity-item:hover {
          background: rgba(255,255,255,0.04);
          border-color: rgba(255,255,255,0.1);
          transform: translateX(4px);
        }
        .activity-item::before {
          content: '';
          position: absolute;
          left: 0;
          top: 0;
          bottom: 0;
          width: 3px;
          background: var(--activity-color);
          opacity: 0;
          transition: opacity 0.2s ease;
        }
        .activity-item:hover::before {
          opacity: 1;
        }
        .activity-icon {
          width: 40px;
          height: 40px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.03) 100%);
        }
        .activity-icon svg {
          width: 20px;
          height: 20px;
        }
        .activity-action {
          font-weight: 600;
          color: #fff;
          margin-bottom: 4px;
        }
        .activity-details {
          font-size: 13px;
          color: rgba(255,255,255,0.5);
          line-height: 1.4;
        }
        .activity-user {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 4px 10px;
          background: rgba(255,255,255,0.05);
          border-radius: 8px;
          font-size: 11px;
          color: rgba(255,255,255,0.6);
        }
        .activity-time {
          font-size: 11px;
          color: rgba(255,255,255,0.3);
          display: flex;
          align-items: center;
          gap: 4px;
        }
        .empty-state {
          text-align: center;
          padding: 48px 24px;
          background: rgba(255,255,255,0.02);
          border: 1px solid rgba(255,255,255,0.05);
          border-radius: 20px;
        }
        .empty-state-icon {
          font-size: 48px;
          margin-bottom: 16px;
          opacity: 0.5;
        }
        .empty-state-text {
          color: rgba(255,255,255,0.4);
          font-size: 14px;
        }
        .scrollable-activities {
          max-height: 600px;
          overflow-y: auto;
          scrollbar-width: thin;
          scrollbar-color: rgba(255,255,255,0.2) rgba(255,255,255,0.05);
        }
        .scrollable-activities::-webkit-scrollbar {
          width: 6px;
        }
        .scrollable-activities::-webkit-scrollbar-track {
          background: rgba(255,255,255,0.05);
          border-radius: 10px;
        }
        .scrollable-activities::-webkit-scrollbar-thumb {
          background: rgba(255,255,255,0.2);
          border-radius: 10px;
        }
        .scrollable-activities::-webkit-scrollbar-thumb:hover {
          background: rgba(255,255,255,0.3);
        }
      `}</style>

      <div className="activities-container">
        <div className="activities-header">
          <div className="activities-title">Recent Activities</div>
          <div className="activities-subtitle">Latest system activities and changes</div>
        </div>

        {/* Activity Summary Stats */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="stat-card-mini">
            <div className="stat-value-mini" style={{ color: '#10B981' }}>{stats.created}</div>
            <div className="stat-label-mini">Created</div>
          </div>
          <div className="stat-card-mini">
            <div className="stat-value-mini" style={{ color: '#3B82F6' }}>{stats.updated}</div>
            <div className="stat-label-mini">Updated</div>
          </div>
          <div className="stat-card-mini">
            <div className="stat-value-mini" style={{ color: '#EF4444' }}>{stats.deleted}</div>
            <div className="stat-label-mini">Deleted</div>
          </div>
        </div>

        {/* Activities List */}
        {activities.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">📭</div>
            <p className="empty-state-text">No recent activities to display.</p>
          </div>
        ) : (
          <div className="scrollable-activities space-y-3">
            {activities.map((activity) => {
              const IconComponent = getActivityIcon(activity.action);
              const activityColor = getActivityColor(activity.action);
              
              return (
                <div 
                  key={activity.id} 
                  className="activity-item"
                  style={{ '--activity-color': activityColor }}
                >
                  <div className="flex items-start gap-4">
                    <div className="activity-icon">
                      <IconComponent style={{ color: activityColor }} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="activity-action">{activity.action}</div>
                      <div className="activity-details">{activity.details}</div>
                      <div className="flex items-center justify-between mt-3 flex-wrap gap-2">
                        <div className="activity-user">
                          <UserCircleIcon className="w-3 h-3" />
                          <span>{activity.user}</span>
                        </div>
                        <div className="activity-time">
                          <ClockIcon className="w-3 h-3" />
                          <span>{new Date(activity.timestamp).toLocaleString()}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </>
  );
};

export default RecentActivities;