// import React, { useState } from 'react';

// const AttendanceCard = ({ attendance }) => {
//   const [showDetails, setShowDetails] = useState(false);
  
//   const getAttendanceColor = (percentage) => {
//     if (percentage >= 85) return 'text-green-600';
//     if (percentage >= 75) return 'text-yellow-600';
//     return 'text-red-600';
//   };

//   const getProgressBarColor = (percentage) => {
//     if (percentage >= 85) return 'bg-green-500';
//     if (percentage >= 75) return 'bg-yellow-500';
//     return 'bg-red-500';
//   };

//   const getStatusIcon = (percentage) => {
//     if (percentage >= 85) return '✅';
//     if (percentage >= 75) return '⚠️';
//     return '❌';
//   };

//   return (
//     <div className="bg-white rounded-lg shadow-md overflow-hidden">
//       <div className="bg-gradient-to-r from-green-500 to-green-600 px-6 py-4 flex justify-between items-center">
//         <div>
//           <h2 className="text-xl font-bold text-white">Attendance Overview</h2>
//           <p className="text-sm text-green-100">Current Semester - Semester {attendance.currentSemester}</p>
//         </div>
//         <button
//           onClick={() => setShowDetails(!showDetails)}
//           className="text-white hover:text-green-200 transition-colors"
//         >
//           {showDetails ? 'Hide Details ↑' : 'View Details ↓'}
//         </button>
//       </div>
      
//       <div className="p-6">
//         {/* Overall Attendance Circle */}
//         <div className="flex justify-center mb-8">
//           <div className="relative w-40 h-40">
//             <svg className="w-full h-full" viewBox="0 0 100 100">
//               <circle
//                 cx="50"
//                 cy="50"
//                 r="45"
//                 fill="none"
//                 stroke="#e5e7eb"
//                 strokeWidth="8"
//               />
//               <circle
//                 cx="50"
//                 cy="50"
//                 r="45"
//                 fill="none"
//                 stroke={attendance.overall >= 75 ? '#10b981' : attendance.overall >= 50 ? '#f59e0b' : '#ef4444'}
//                 strokeWidth="8"
//                 strokeDasharray={`${(attendance.overall / 100) * 283} 283`}
//                 strokeLinecap="round"
//                 transform="rotate(-90 50 50)"
//               />
//             </svg>
//             <div className="absolute inset-0 flex flex-col items-center justify-center">
//               <span className="text-3xl font-bold text-gray-800">{attendance.overall}%</span>
//               <span className="text-xs text-gray-500">Overall</span>
//             </div>
//           </div>
//         </div>

//         {/* Summary Stats */}
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
//           <div className="bg-blue-50 p-3 rounded-lg text-center">
//             <p className="text-xs text-gray-600">Subjects</p>
//             <p className="text-xl font-bold text-blue-600">{attendance.subjects.length}</p>
//           </div>
//           <div className="bg-green-50 p-3 rounded-lg text-center">
//             <p className="text-xs text-gray-600">Above 85%</p>
//             <p className="text-xl font-bold text-green-600">
//               {attendance.subjects.filter(s => s.percentage >= 85).length}
//             </p>
//           </div>
//           <div className="bg-red-50 p-3 rounded-lg text-center">
//             <p className="text-xs text-gray-600">Below 75%</p>
//             <p className="text-xl font-bold text-red-600">
//               {attendance.subjects.filter(s => s.percentage < 75).length}
//             </p>
//           </div>
//         </div>

//         {/* Detailed Attendance */}
//         {showDetails && (
//           <div className="space-y-4 mt-6">
//             <h3 className="font-semibold text-gray-800 mb-3">Subject-wise Attendance</h3>
//             {attendance.subjects.map((subject, idx) => (
//               <div key={idx} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
//                 <div className="flex justify-between items-center mb-2">
//                   <div className="flex-1">
//                     <div className="flex items-center space-x-2">
//                       <span className="text-lg">{getStatusIcon(subject.percentage)}</span>
//                       <div>
//                         <p className="font-medium text-gray-900">{subject.code}</p>
//                         <p className="text-xs text-gray-500">{subject.name}</p>
//                       </div>
//                     </div>
//                   </div>
//                   <div className="text-right">
//                     <p className={`font-bold ${getAttendanceColor(subject.percentage)}`}>
//                       {subject.percentage}%
//                     </p>
//                     <p className="text-xs text-gray-500">{subject.attended}/{subject.totalClasses}</p>
//                   </div>
//                 </div>
//                 <div className="w-full bg-gray-200 rounded-full h-2">
//                   <div
//                     className={`${getProgressBarColor(subject.percentage)} h-2 rounded-full transition-all duration-300`}
//                     style={{ width: `${subject.percentage}%` }}
//                   />
//                 </div>
//               </div>
//             ))}
//           </div>
//         )}

//         {/* Warning Message */}
//         {attendance.overall < 75 && (
//           <div className="mt-6 p-4 bg-red-50 border border-red-200 rounded-lg">
//             <div className="flex items-start space-x-3">
//               <span className="text-red-600 text-xl">⚠️</span>
//               <div>
//                 <p className="font-semibold text-red-800">Low Attendance Warning</p>
//                 <p className="text-sm text-red-700 mt-1">
//                   Your overall attendance is {attendance.overall}% which is below the required 75%. 
//                   Please ensure regular attendance to maintain eligibility for examinations.
//                 </p>
//               </div>
//             </div>
//           </div>
//         )}

//         {/* Success Message */}
//         {attendance.overall >= 85 && (
//           <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-lg">
//             <div className="flex items-start space-x-3">
//               <span className="text-green-600 text-xl">🎉</span>
//               <div>
//                 <p className="font-semibold text-green-800">Excellent Attendance!</p>
//                 <p className="text-sm text-green-700 mt-1">
//                   Great job! You have {attendance.overall}% attendance. Keep up the good work!
//                 </p>
//               </div>
//             </div>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default AttendanceCard;



import React, { useState } from 'react';
import { 
  CalendarIcon, 
  ChartBarIcon, 
  ChevronDownIcon, 
  ChevronUpIcon,
  CheckCircleIcon,
  ExclamationTriangleIcon,
  XCircleIcon
} from '@heroicons/react/24/outline';

const AttendanceCard = ({ attendance }) => {
  const [showDetails, setShowDetails] = useState(false);
  
  const getAttendanceColor = (percentage) => {
    if (percentage >= 85) return 'text-green-400';
    if (percentage >= 75) return 'text-yellow-400';
    return 'text-red-400';
  };

  const getProgressBarColor = (percentage) => {
    if (percentage >= 85) return 'bg-green-500';
    if (percentage >= 75) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  const getStatusIcon = (percentage) => {
    if (percentage >= 85) return <CheckCircleIcon className="w-5 h-5 text-green-400" />;
    if (percentage >= 75) return <ExclamationTriangleIcon className="w-5 h-5 text-yellow-400" />;
    return <XCircleIcon className="w-5 h-5 text-red-400" />;
  };

  return (
    <>
      <style>{`
        .attendance-card {
          background: rgba(255,255,255,0.02);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 20px;
          overflow: hidden;
        }
        
        .attendance-header {
          background: linear-gradient(135deg, #10B981 0%, #059669 100%);
          padding: 20px 24px;
        }
        
        .attendance-body {
          padding: 24px;
        }
        
        .attendance-circle {
          width: 140px;
          height: 140px;
          margin: 0 auto;
        }
        
        .stat-box {
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 12px;
          padding: 12px;
          text-align: center;
        }
        
        .subject-item {
          background: rgba(255,255,255,0.02);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 12px;
          padding: 16px;
          transition: all 0.2s ease;
        }
        
        .subject-item:hover {
          background: rgba(255,255,255,0.05);
          border-color: rgba(255,255,255,0.15);
        }
        
        .warning-message {
          background: rgba(239, 68, 68, 0.1);
          border: 1px solid rgba(239, 68, 68, 0.3);
          border-radius: 12px;
          padding: 16px;
        }
        
        .success-message {
          background: rgba(16, 185, 129, 0.1);
          border: 1px solid rgba(16, 185, 129, 0.3);
          border-radius: 12px;
          padding: 16px;
        }
      `}</style>

      <div className="attendance-card">
        <div className="attendance-header">
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-xl font-bold text-white">Attendance Overview</h2>
              <p className="text-sm text-green-100">Current Semester - Semester {attendance.currentSemester}</p>
            </div>
            <button
              onClick={() => setShowDetails(!showDetails)}
              className="text-white hover:text-green-200 transition-colors flex items-center gap-2"
            >
              {showDetails ? 'Hide Details' : 'View Details'}
              {showDetails ? <ChevronUpIcon className="w-5 h-5" /> : <ChevronDownIcon className="w-5 h-5" />}
            </button>
          </div>
        </div>
        
        <div className="attendance-body">
          {/* Overall Attendance Circle */}
          <div className="flex justify-center mb-8">
            <div className="attendance-circle relative">
              <svg className="w-full h-full" viewBox="0 0 100 100">
                <circle
                  cx="50"
                  cy="50"
                  r="45"
                  fill="none"
                  stroke="rgba(255,255,255,0.1)"
                  strokeWidth="8"
                />
                <circle
                  cx="50"
                  cy="50"
                  r="45"
                  fill="none"
                  stroke={attendance.overall >= 75 ? '#10B981' : attendance.overall >= 50 ? '#F59E0B' : '#EF4444'}
                  strokeWidth="8"
                  strokeDasharray={`${(attendance.overall / 100) * 283} 283`}
                  strokeLinecap="round"
                  transform="rotate(-90 50 50)"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-3xl font-bold text-white">{attendance.overall}%</span>
                <span className="text-xs text-gray-400">Overall</span>
              </div>
            </div>
          </div>

          {/* Summary Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="stat-box">
              <p className="text-xs text-gray-400">Subjects</p>
              <p className="text-xl font-bold text-purple-400">{attendance.subjects.length}</p>
            </div>
            <div className="stat-box">
              <p className="text-xs text-gray-400">Above 85%</p>
              <p className="text-xl font-bold text-green-400">
                {attendance.subjects.filter(s => s.percentage >= 85).length}
              </p>
            </div>
            <div className="stat-box">
              <p className="text-xs text-gray-400">Below 75%</p>
              <p className="text-xl font-bold text-red-400">
                {attendance.subjects.filter(s => s.percentage < 75).length}
              </p>
            </div>
          </div>

          {/* Detailed Attendance */}
          {showDetails && (
            <div className="space-y-4 mt-6">
              <h3 className="font-semibold text-white mb-3">Subject-wise Attendance</h3>
              {attendance.subjects.map((subject, idx) => (
                <div key={idx} className="subject-item">
                  <div className="flex justify-between items-center mb-2">
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        {getStatusIcon(subject.percentage)}
                        <div>
                          <p className="font-medium text-white">{subject.code}</p>
                          <p className="text-xs text-gray-400">{subject.name}</p>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className={`font-bold ${getAttendanceColor(subject.percentage)}`}>
                        {subject.percentage}%
                      </p>
                      <p className="text-xs text-gray-500">{subject.attended}/{subject.totalClasses}</p>
                    </div>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-2">
                    <div
                      className={`${getProgressBarColor(subject.percentage)} h-2 rounded-full transition-all duration-300`}
                      style={{ width: `${subject.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Warning Message */}
          {/* {attendance.overall < 75 && (
            <div className="warning-message mt-6">
              <div className="flex items-start gap-3">
                <ExclamationTriangleIcon className="w-6 h-6 text-red-400 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-red-400">Low Attendance Warning</p>
                  <p className="text-sm text-gray-400 mt-1">
                    Your overall attendance is {attendance.overall}% which is below the required 75%. 
                    Please ensure regular attendance to maintain eligibility for examinations.
                  </p>
                </div>
              </div>
            </div>
          )} */}

          {/* Success Message */}
          {/* {attendance.overall >= 85 && (
            <div className="success-message mt-6">
              <div className="flex items-start gap-3">
                <CheckCircleIcon className="w-6 h-6 text-green-400 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-green-400">Excellent Attendance!</p>
                  <p className="text-sm text-gray-400 mt-1">
                    Great job! You have {attendance.overall}% attendance. Keep up the good work!
                  </p>
                </div>
              </div>
            </div>
          )} */}
        </div>
      </div>
    </>
  );
};

export default AttendanceCard;