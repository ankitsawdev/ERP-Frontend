import React from 'react';

const CourseCard = ({ course, isSelected, onSelect }) => {
  const statusColors = {
    low: 'bg-yellow-100 text-yellow-800',
    medium: 'bg-green-100 text-green-800',
    high: 'bg-blue-100 text-blue-800'
  };

  const getStudentCountStatus = (count) => {
    if (count <= 20) return 'low';
    if (count <= 50) return 'medium';
    return 'high';
  };

  const studentStatus = getStudentCountStatus(course.studentCount);

  return (
    <div
      onClick={() => onSelect(course.id)}
      className={`p-4 rounded-lg cursor-pointer transition-all duration-200 ${
        isSelected
          ? 'bg-blue-50 border-2 border-blue-500 shadow-md'
          : 'bg-white border border-gray-200 hover:shadow-md hover:border-blue-300'
      }`}
    >
      <div className="flex justify-between items-start mb-2">
        <div>
          <h3 className="font-semibold text-gray-900">{course.code}</h3>
          <p className="text-sm text-gray-600 mt-1">{course.name}</p>
        </div>
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusColors[studentStatus]}`}>
          {course.studentCount} Students
        </span>
      </div>
      
      <div className="mt-3 space-y-1">
        <div className="flex items-center text-xs text-gray-500">
          <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
          </svg>
          <span>{course.department}</span>
        </div>
        <div className="flex items-center text-xs text-gray-500">
          <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
          </svg>
          <span>{course.program} - Semester {course.semester}</span>
        </div>
      </div>

      {isSelected && (
        <div className="mt-3 pt-2 border-t border-blue-200">
          <span className="text-xs text-blue-600 font-medium">Currently Selected</span>
        </div>
      )}
    </div>
  );
};

export default CourseCard;