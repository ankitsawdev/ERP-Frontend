import React from "react";
import {
  TrophyIcon,
  ArrowTrendingUpIcon,
  ArrowTrendingDownIcon,
  AcademicCapIcon,
} from "@heroicons/react/24/outline";

const OverallPerformance = ({ marks }) => {
  const calculateOverallStats = () => {
    const totalCGPA = marks.semesters.reduce((sum, sem) => sum + sem.cgpa, 0);
    const averageCGPA = totalCGPA / marks.semesters.length;
    const totalCreditsEarned = marks.semesters.reduce(
      (sum, sem) => sum + sem.earnedCredits,
      0,
    );
    const totalCredits = marks.semesters.reduce(
      (sum, sem) => sum + sem.totalCredits,
      0,
    );

    const bestSemester = marks.semesters.reduce(
      (best, sem) => (sem.cgpa > best.cgpa ? sem : best),
      marks.semesters[0],
    );

    const worstSemester = marks.semesters.reduce(
      (worst, sem) => (sem.cgpa < worst.cgpa ? sem : worst),
      marks.semesters[0],
    );

    return {
      averageCGPA: averageCGPA.toFixed(2),
      totalCreditsEarned,
      totalCredits,
      completionRate: ((totalCreditsEarned / totalCredits) * 100).toFixed(1),
      bestSemester,
      worstSemester,
      totalSemesters: marks.semesters.length,
    };
  };

  const stats = calculateOverallStats();

  const getGrade = (cgpa) => {
    if (cgpa >= 3.5)
      return { grade: "A", color: "text-green-400", bg: "bg-green-500/20" };
    if (cgpa >= 3.0)
      return { grade: "B", color: "text-blue-400", bg: "bg-blue-500/20" };
    if (cgpa >= 2.5)
      return { grade: "C", color: "text-yellow-400", bg: "bg-yellow-500/20" };
    return { grade: "D", color: "text-red-400", bg: "bg-red-500/20" };
  };

  const performanceRating = getGrade(parseFloat(stats.averageCGPA));

  return (
    <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-gray-900 to-gray-800 overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-pink-500 px-6 py-5">
        <h2 className="text-xl font-bold text-white">
          Overall Academic Performance
        </h2>
        <p className="text-sm text-purple-100">
          Cumulative Performance Analysis
        </p>
      </div>

      {/* Body */}
      <div className="p-6">
        {/* CGPA Circle */}
        <div className="flex justify-center mb-8">
          <div className="relative w-36 h-36">
            <svg className="w-full h-full" viewBox="0 0 100 100">
              <circle
                cx="50"
                cy="50"
                r="45"
                stroke="rgba(255,255,255,0.1)"
                strokeWidth="8"
                fill="none"
              />
              <circle
                cx="50"
                cy="50"
                r="45"
                stroke="#8B5CF6"
                strokeWidth="8"
                fill="none"
                strokeDasharray={`${(parseFloat(stats.averageCGPA) / 4) * 283} 283`}
                strokeLinecap="round"
                transform="rotate(-90 50 50)"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-3xl font-bold text-white">
                {stats.averageCGPA}
              </span>
              <span className="text-xs text-gray-400">CGPA</span>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-white/5 border border-white/10 rounded-xl p-4 text-center">
            <AcademicCapIcon className="w-6 h-6 text-purple-400 mx-auto mb-2" />
            <p className="text-sm text-gray-400">Total Semesters</p>
            <p className="text-2xl font-bold text-purple-400">
              {stats.totalSemesters}
            </p>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-xl p-4 text-center">
            <TrophyIcon className="w-6 h-6 text-green-400 mx-auto mb-2" />
            <p className="text-sm text-gray-400">Credits Earned</p>
            <p className="text-2xl font-bold text-green-400">
              {stats.totalCreditsEarned}
            </p>
            <p className="text-xs text-gray-500">of {stats.totalCredits}</p>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-xl p-4 text-center">
            <ArrowTrendingUpIcon className="w-6 h-6 text-blue-400 mx-auto mb-2" />
            <p className="text-sm text-gray-400">Completion Rate</p>
            <p className="text-2xl font-bold text-blue-400">
              {stats.completionRate}%
            </p>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-xl p-4 text-center">
            <div
              className={`w-6 h-6 ${performanceRating.bg} rounded-full flex items-center justify-center mx-auto mb-2`}
            >
              <span className={`text-sm font-bold ${performanceRating.color}`}>
                {performanceRating.grade}
              </span>
            </div>
            <p className="text-sm text-gray-400">Performance Grade</p>
            <p className={`text-2xl font-bold ${performanceRating.color}`}>
              {performanceRating.grade}
            </p>
          </div>
        </div>

        {/* Trend */}
        <div className="mb-6">
          <h3 className="text-white font-semibold mb-3">
            Semester-wise CGPA Trend
          </h3>
          {marks.semesters.map((sem, idx) => (
            <div key={idx} className="mb-3">
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-400">Semester {sem.semester}</span>
                <span className="text-white">{sem.cgpa}</span>
              </div>
              <div className="bg-white/10 rounded-full h-2">
                <div
                  className="bg-purple-500 h-2 rounded-full"
                  style={{ width: `${(sem.cgpa / 4) * 100}%` }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Best / Worst */}
        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-white/5 border border-white/10 rounded-xl p-4">
            <TrophyIcon className="w-5 h-5 text-green-400 mb-2" />
            <p className="text-gray-400 text-sm">Best Semester</p>
            <p className="text-green-400 text-xl font-bold">
              {stats.bestSemester.cgpa}
            </p>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-xl p-4">
            <ArrowTrendingDownIcon className="w-5 h-5 text-orange-400 mb-2" />
            <p className="text-gray-400 text-sm">Needs Improvement</p>
            <p className="text-orange-400 text-xl font-bold">
              {stats.worstSemester.cgpa}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OverallPerformance;
