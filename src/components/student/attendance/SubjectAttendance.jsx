import React from 'react';

const SubjectAttendance = ({ attendance }) => {
  const getAttendanceColor = (percentage) => {
    if (percentage >= 85) return 'text-green-600';
    if (percentage >= 75) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getProgressBarColor = (percentage) => {
    if (percentage >= 85) return 'bg-green-500';
    if (percentage >= 75) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      <div className="bg-gradient-to-r from-green-500 to-green-600 px-6 py-4">
        <h2 className="text-xl font-bold text-white">Attendance Record</h2>
        <p className="text-sm text-green-100">Current Semester - Semester {attendance.currentSemester}</p>
      </div>
      <div className="p-6">
        <div className="mb-6 text-center">
          <div className="inline-flex items-center justify-center p-6 bg-blue-50 rounded-full">
            <div>
              <p className="text-3xl font-bold text-blue-600">{attendance.overall}%</p>
              <p className="text-sm text-gray-600">Overall Attendance</p>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          {attendance.subjects.map((subject, idx) => (
            <div key={idx} className="border-b border-gray-200 pb-4 last:border-0">
              <div className="flex justify-between items-center mb-2">
                <div>
                  <p className="font-medium text-gray-900">{subject.code} - {subject.name}</p>
                  <p className="text-xs text-gray-500">{subject.attended} / {subject.totalClasses} classes</p>
                </div>
                <p className={`font-semibold ${getAttendanceColor(subject.percentage)}`}>
                  {subject.percentage}%
                </p>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className={`${getProgressBarColor(subject.percentage)} h-2 rounded-full transition-all duration-300`}
                  style={{ width: `${subject.percentage}%` }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* <div className="mt-6 p-4 bg-gray-50 rounded-lg">
          <p className="text-sm text-gray-600">
            <span className="font-semibold">Note:</span> Minimum 75% attendance is required to be eligible for examinations.
            {attendance.overall < 75 && (
              <span className="text-red-600 block mt-1">⚠️ Your attendance is below the required threshold.</span>
            )}
          </p>
        </div> */}
      </div>
    </div>
  );
};

export default SubjectAttendance;