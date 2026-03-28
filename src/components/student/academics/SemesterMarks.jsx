import React, { useState } from 'react';

const SemesterMarks = ({ semesters }) => {
  const [selectedSemester, setSelectedSemester] = useState(semesters[semesters.length - 1]?.semester || 1);

  const currentSemesterData = semesters.find(s => s.semester === selectedSemester);

  const getGradeColor = (grade) => {
    const colors = {
      'A+': 'bg-green-100 text-green-800',
      'A': 'bg-green-100 text-green-800',
      'A-': 'bg-green-100 text-green-800',
      'B+': 'bg-yellow-100 text-yellow-800',
      'B': 'bg-yellow-100 text-yellow-800',
      'B-': 'bg-yellow-100 text-yellow-800',
      'C+': 'bg-orange-100 text-orange-800',
      'C': 'bg-orange-100 text-orange-800',
      'F': 'bg-red-100 text-red-800'
    };
    return colors[grade] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      <div className="bg-gradient-to-r from-purple-500 to-purple-600 px-6 py-4">
        <h2 className="text-xl font-bold text-white">Academic Performance</h2>
      </div>
      <div className="p-6">
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">Select Semester</label>
          <div className="flex flex-wrap gap-2">
            {semesters.map(sem => (
              <button
                key={sem.semester}
                onClick={() => setSelectedSemester(sem.semester)}
                className={`px-4 py-2 rounded-md transition-colors ${
                  selectedSemester === sem.semester
                    ? 'bg-purple-600 text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                Semester {sem.semester}
              </button>
            ))}
          </div>
        </div>

        {currentSemesterData && (
          <>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <div className="bg-blue-50 p-4 rounded-lg">
                <p className="text-sm text-gray-600">CGPA</p>
                <p className="text-2xl font-bold text-blue-600">{currentSemesterData.cgpa}</p>
                <p className="text-xs text-gray-500">Out of 4.0</p>
              </div>
              <div className="bg-green-50 p-4 rounded-lg">
                <p className="text-sm text-gray-600">Total Credits</p>
                <p className="text-2xl font-bold text-green-600">{currentSemesterData.totalCredits}</p>
              </div>
              <div className="bg-purple-50 p-4 rounded-lg">
                <p className="text-sm text-gray-600">Earned Credits</p>
                <p className="text-2xl font-bold text-purple-600">{currentSemesterData.earnedCredits}</p>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Course Code</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Course Name</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Credits</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Marks</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Grade</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {currentSemesterData.subjects.map((subject, idx) => (
                    <tr key={idx} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{subject.code}</td>
                      <td className="px-6 py-4 text-sm text-gray-600">{subject.name}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{subject.credits}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{subject.marks}</td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getGradeColor(subject.grade)}`}>
                          {subject.grade}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default SemesterMarks;