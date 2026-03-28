// import React, { useState } from 'react';

// const MarksCard = ({ semester, marks, onSemesterChange }) => {
//   const [isExpanded, setIsExpanded] = useState(false);

//   const getGradeColor = (grade) => {
//     const colors = {
//       'A+': 'bg-green-100 text-green-800',
//       'A': 'bg-green-100 text-green-800',
//       'A-': 'bg-green-100 text-green-800',
//       'B+': 'bg-blue-100 text-blue-800',
//       'B': 'bg-blue-100 text-blue-800',
//       'B-': 'bg-blue-100 text-blue-800',
//       'C+': 'bg-yellow-100 text-yellow-800',
//       'C': 'bg-yellow-100 text-yellow-800',
//       'F': 'bg-red-100 text-red-800'
//     };
//     return colors[grade] || 'bg-gray-100 text-gray-800';
//   };

//   const getMarksColor = (marks) => {
//     if (marks >= 90) return 'text-green-600';
//     if (marks >= 75) return 'text-blue-600';
//     if (marks >= 60) return 'text-yellow-600';
//     return 'text-red-600';
//   };

//   return (
//     <div className="bg-white rounded-lg shadow-md overflow-hidden mb-4">
//       {/* Header */}
//       <div 
//         className="bg-gradient-to-r from-blue-500 to-blue-600 px-6 py-4 cursor-pointer"
//         onClick={() => setIsExpanded(!isExpanded)}
//       >
//         <div className="flex justify-between items-center">
//           <div>
//             <h3 className="text-lg font-bold text-white">Semester {semester.semester}</h3>
//             <p className="text-sm text-blue-100">CGPA: {semester.cgpa} | Credits: {semester.earnedCredits}/{semester.totalCredits}</p>
//           </div>
//           <div className="flex items-center space-x-4">
//             <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
//               semester.cgpa >= 3.5 ? 'bg-green-100 text-green-800' :
//               semester.cgpa >= 3.0 ? 'bg-blue-100 text-blue-800' :
//               'bg-yellow-100 text-yellow-800'
//             }`}>
//               {semester.cgpa >= 3.5 ? 'Excellent' : semester.cgpa >= 3.0 ? 'Good' : 'Satisfactory'}
//             </span>
//             <span className="text-white text-xl">
//               {isExpanded ? '▼' : '▶'}
//             </span>
//           </div>
//         </div>
//       </div>

//       {/* Body */}
//       {isExpanded && (
//         <div className="p-6">
//           {/* Summary Stats */}
//           <div className="grid grid-cols-1 md:grid-cols-4 gap-3 mb-6">
//             <div className="bg-blue-50 p-3 rounded-lg text-center">
//               <p className="text-xs text-gray-600">CGPA</p>
//               <p className="text-xl font-bold text-blue-600">{semester.cgpa}</p>
//             </div>
//             <div className="bg-green-50 p-3 rounded-lg text-center">
//               <p className="text-xs text-gray-600">Credits Earned</p>
//               <p className="text-xl font-bold text-green-600">{semester.earnedCredits}</p>
//             </div>
//             <div className="bg-purple-50 p-3 rounded-lg text-center">
//               <p className="text-xs text-gray-600">Total Credits</p>
//               <p className="text-xl font-bold text-purple-600">{semester.totalCredits}</p>
//             </div>
//             <div className="bg-orange-50 p-3 rounded-lg text-center">
//               <p className="text-xs text-gray-600">Success Rate</p>
//               <p className="text-xl font-bold text-orange-600">
//                 {((semester.earnedCredits / semester.totalCredits) * 100).toFixed(0)}%
//               </p>
//             </div>
//           </div>

//           {/* Subjects Table */}
//           <div className="overflow-x-auto">
//             <table className="min-w-full divide-y divide-gray-200">
//               <thead className="bg-gray-50">
//                 <tr>
//                   <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Course Code</th>
//                   <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Course Name</th>
//                   <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Credits</th>
//                   <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Marks</th>
//                   <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Grade</th>
//                   <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
//                 </tr>
//               </thead>
//               <tbody className="bg-white divide-y divide-gray-200">
//                 {semester.subjects.map((subject, idx) => (
//                   <tr key={idx} className="hover:bg-gray-50">
//                     <td className="px-4 py-3 whitespace-nowrap text-sm font-medium text-gray-900">
//                       {subject.code}
//                     </td>
//                     <td className="px-4 py-3 text-sm text-gray-600">
//                       {subject.name}
//                     </td>
//                     <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-600">
//                       {subject.credits}
//                     </td>
//                     <td className="px-4 py-3 whitespace-nowrap">
//                       <span className={`text-sm font-semibold ${getMarksColor(subject.marks)}`}>
//                         {subject.marks}
//                       </span>
//                     </td>
//                     <td className="px-4 py-3 whitespace-nowrap">
//                       <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getGradeColor(subject.grade)}`}>
//                         {subject.grade}
//                       </span>
//                     </td>
//                     <td className="px-4 py-3 whitespace-nowrap">
//                       {subject.marks >= 40 ? (
//                         <span className="text-green-600 text-sm">✓ Passed</span>
//                       ) : (
//                         <span className="text-red-600 text-sm">✗ Failed</span>
//                       )}
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>

//           {/* Performance Summary */}
//           <div className="mt-4 p-3 bg-gray-50 rounded-lg">
//             <div className="flex justify-between items-center">
//               <span className="text-sm text-gray-600">Semester Performance:</span>
//               <span className="text-sm font-semibold">
//                 {semester.cgpa >= 3.5 ? '🎉 Outstanding!' :
//                  semester.cgpa >= 3.0 ? '👍 Good Job!' :
//                  semester.cgpa >= 2.5 ? '📚 Keep Improving!' :
//                  '💪 Need More Effort!'}
//               </span>
//             </div>
//             {semester.cgpa < 3.0 && (
//               <div className="mt-2 text-xs text-gray-500">
//                 Tip: Focus on subjects with lower grades to improve your overall CGPA.
//               </div>
//             )}
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default MarksCard;


import React, { useState } from 'react';
import { ChevronDownIcon, ChevronUpIcon, AcademicCapIcon, StarIcon } from '@heroicons/react/24/outline';

const MarksCard = ({ semester }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const getGradeColor = (grade) => {
    const colors = {
      'A+': 'bg-green-500/20 text-green-400 border-green-500/30',
      'A': 'bg-green-500/20 text-green-400 border-green-500/30',
      'A-': 'bg-green-500/20 text-green-400 border-green-500/30',
      'B+': 'bg-blue-500/20 text-blue-400 border-blue-500/30',
      'B': 'bg-blue-500/20 text-blue-400 border-blue-500/30',
      'B-': 'bg-blue-500/20 text-blue-400 border-blue-500/30',
      'C+': 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
      'C': 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
      'F': 'bg-red-500/20 text-red-400 border-red-500/30'
    };
    return colors[grade] || 'bg-gray-500/20 text-gray-400 border-gray-500/30';
  };

  const getMarksColor = (marks) => {
    if (marks >= 90) return 'text-green-400';
    if (marks >= 75) return 'text-blue-400';
    if (marks >= 60) return 'text-yellow-400';
    return 'text-red-400';
  };

  const getPerformanceRating = (cgpa) => {
    if (cgpa >= 3.5) return { text: 'Excellent', icon: '🎉', color: 'text-green-400' };
    if (cgpa >= 3.0) return { text: 'Good', icon: '👍', color: 'text-blue-400' };
    if (cgpa >= 2.5) return { text: 'Satisfactory', icon: '📚', color: 'text-yellow-400' };
    return { text: 'Needs Improvement', icon: '💪', color: 'text-red-400' };
  };

  const rating = getPerformanceRating(semester.cgpa);

  return (
    <>
      <style>{`
        .marks-card {
          background: rgba(255,255,255,0.02);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 16px;
          overflow: hidden;
          margin-bottom: 16px;
          transition: all 0.2s ease;
        }
        
        .marks-header {
          background: linear-gradient(135deg, #3B82F6 0%, #2563EB 100%);
          padding: 16px 20px;
          cursor: pointer;
        }
        
        .marks-body {
          padding: 20px;
        }
        
        .stat-box {
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 12px;
          padding: 12px;
          text-align: center;
        }
        
        .grade-badge {
          display: inline-flex;
          padding: 4px 12px;
          border-radius: 20px;
          font-size: 12px;
          font-weight: 600;
          border: 1px solid;
        }
        
        .performance-tip {
          background: rgba(124, 58, 237, 0.1);
          border: 1px solid rgba(124, 58, 237, 0.2);
          border-radius: 12px;
          padding: 12px;
        }
      `}</style>

      <div className="marks-card">
        <div className="marks-header" onClick={() => setIsExpanded(!isExpanded)}>
          <div className="flex justify-between items-center">
            <div>
              <h3 className="text-lg font-bold text-white">Semester {semester.semester}</h3>
              <p className="text-sm text-blue-100">CGPA: {semester.cgpa} | Credits: {semester.earnedCredits}/{semester.totalCredits}</p>
            </div>
            <div className="flex items-center gap-3">
              <span className={`grade-badge ${getGradeColor(rating.text)}`}>
                {rating.icon} {rating.text}
              </span>
              {isExpanded ? <ChevronUpIcon className="w-5 h-5 text-white" /> : <ChevronDownIcon className="w-5 h-5 text-white" />}
            </div>
          </div>
        </div>

        {isExpanded && (
          <div className="marks-body">
            {/* Summary Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-3 mb-6">
              <div className="stat-box">
                <p className="text-xs text-gray-400">CGPA</p>
                <p className="text-xl font-bold text-blue-400">{semester.cgpa}</p>
              </div>
              <div className="stat-box">
                <p className="text-xs text-gray-400">Credits Earned</p>
                <p className="text-xl font-bold text-green-400">{semester.earnedCredits}</p>
              </div>
              <div className="stat-box">
                <p className="text-xs text-gray-400">Total Credits</p>
                <p className="text-xl font-bold text-purple-400">{semester.totalCredits}</p>
              </div>
              <div className="stat-box">
                <p className="text-xs text-gray-400">Success Rate</p>
                <p className="text-xl font-bold text-orange-400">
                  {((semester.earnedCredits / semester.totalCredits) * 100).toFixed(0)}%
                </p>
              </div>
            </div>

            {/* Subjects Table */}
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="border-b border-gray-700">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-400 uppercase">Course Code</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-400 uppercase">Course Name</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-400 uppercase">Credits</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-400 uppercase">Marks</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-400 uppercase">Grade</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-400 uppercase">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {semester.subjects.map((subject, idx) => (
                    <tr key={idx} className="border-b border-gray-800 hover:bg-gray-800/30">
                      <td className="px-4 py-3 text-sm font-medium text-white">{subject.code}</td>
                      <td className="px-4 py-3 text-sm text-gray-300">{subject.name}</td>
                      <td className="px-4 py-3 text-sm text-gray-300">{subject.credits}</td>
                      <td className="px-4 py-3">
                        <span className={`text-sm font-semibold ${getMarksColor(subject.marks)}`}>
                          {subject.marks}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <span className={`grade-badge ${getGradeColor(subject.grade)}`}>
                          {subject.grade}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        {subject.marks >= 40 ? (
                          <span className="text-green-400 text-sm">✓ Passed</span>
                        ) : (
                          <span className="text-red-400 text-sm">✗ Failed</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Performance Summary */}
            <div className="performance-tip mt-4">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-400">Semester Performance:</span>
                <span className={`text-sm font-semibold ${rating.color}`}>
                  {rating.icon} {rating.text}
                </span>
              </div>
              {semester.cgpa < 3.0 && (
                <div className="mt-2 text-xs text-gray-500">
                  Tip: Focus on subjects with lower grades to improve your overall CGPA.
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default MarksCard;