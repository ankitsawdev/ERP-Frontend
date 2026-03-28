// import React from 'react';

// const CourseList = ({ courses, selectedCourseId, onSelectCourse }) => {
//   return (
//     <div className="bg-white rounded-lg shadow-md p-4">
//       <h3 className="text-lg font-semibold text-gray-800 mb-3">Your Courses</h3>
//       <div className="space-y-2">
//         {courses.map(course => (
//           <div
//             key={course.id}
//             onClick={() => onSelectCourse(course.id)}
//             className={`p-3 rounded-lg cursor-pointer transition-colors ${
//               selectedCourseId === course.id
//                 ? 'bg-blue-100 border-l-4 border-blue-500'
//                 : 'hover:bg-gray-50 border-l-4 border-transparent'
//             }`}
//           >
//             <div className="font-medium text-gray-900">{course.code} - {course.name}</div>
//             <div className="text-sm text-gray-500">{course.department} | {course.program} | Semester {course.semester}</div>
//             <div className="text-xs text-gray-400 mt-1">Students: {course.studentCount}</div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default CourseList;


import React from 'react';
import { BookOpenIcon, BuildingOfficeIcon, AcademicCapIcon, CalendarIcon, UsersIcon } from '@heroicons/react/24/outline';

const CourseList = ({ courses, selectedCourseId, onSelectCourse }) => {
  const getStudentCountBadge = (count) => {
    if (count <= 20) return { color: 'text-yellow-400', bg: 'bg-yellow-500/20', border: 'border-yellow-500/30' };
    if (count <= 50) return { color: 'text-green-400', bg: 'bg-green-500/20', border: 'border-green-500/30' };
    return { color: 'text-blue-400', bg: 'bg-blue-500/20', border: 'border-blue-500/30' };
  };

  return (
    <>
      <style>{`
        .courses-container {
          background: rgba(255,255,255,0.02);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 20px;
          overflow: hidden;
        }
        
        .courses-header {
          padding: 16px 20px;
          border-bottom: 1px solid rgba(255,255,255,0.08);
          background: rgba(255,255,255,0.02);
        }
        
        .course-item {
          padding: 16px 20px;
          border-bottom: 1px solid rgba(255,255,255,0.05);
          cursor: pointer;
          transition: all 0.2s ease;
          position: relative;
        }
        
        .course-item:hover {
          background: rgba(255,255,255,0.05);
        }
        
        .course-item.selected {
          background: linear-gradient(135deg, rgba(124, 58, 237, 0.1) 0%, rgba(37, 99, 235, 0.1) 100%);
          border-left: 3px solid #7C3AED;
        }
        
        .student-badge {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          padding: 4px 8px;
          border-radius: 8px;
          font-size: 11px;
          font-weight: 500;
          border: 1px solid;
        }
        
        .selected-indicator {
          font-size: 10px;
          color: #7C3AED;
          margin-top: 8px;
          padding-top: 8px;
          border-top: 1px solid rgba(124, 58, 237, 0.2);
        }
      `}</style>

      <div className="courses-container">
        <div className="courses-header">
          <h3 className="text-white font-semibold flex items-center gap-2">
            <BookOpenIcon className="w-5 h-5 text-purple-400" />
            Your Courses
          </h3>
          <p className="text-xs text-gray-400 mt-1">Select a course to manage attendance</p>
        </div>
        <div>
          {courses.map(course => {
            const badgeStyle = getStudentCountBadge(course.studentCount);
            const isSelected = selectedCourseId === course.id;
            
            return (
              <div
                key={course.id}
                onClick={() => onSelectCourse(course.id)}
                className={`course-item ${isSelected ? 'selected' : ''}`}
              >
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h4 className="font-semibold text-white">{course.code}</h4>
                    <p className="text-sm text-gray-400 mt-1">{course.name}</p>
                  </div>
                  <span className={`student-badge ${badgeStyle.bg} ${badgeStyle.color} ${badgeStyle.border}`}>
                    <UsersIcon className="w-3 h-3" />
                    {course.studentCount} Students
                  </span>
                </div>
                
                <div className="flex flex-wrap gap-3 mt-2">
                  <div className="flex items-center gap-1 text-xs text-gray-500">
                    <BuildingOfficeIcon className="w-3 h-3" />
                    <span>{course.department}</span>
                  </div>
                  <div className="flex items-center gap-1 text-xs text-gray-500">
                    <AcademicCapIcon className="w-3 h-3" />
                    <span>{course.program}</span>
                  </div>
                  <div className="flex items-center gap-1 text-xs text-gray-500">
                    <CalendarIcon className="w-3 h-3" />
                    <span>Semester {course.semester}</span>
                  </div>
                </div>

                {isSelected && (
                  <div className="selected-indicator">
                    Currently Selected
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
};

export default CourseList;