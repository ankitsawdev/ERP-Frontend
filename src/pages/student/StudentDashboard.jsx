import React, { useState, useEffect } from "react";
import Layout from "../../components/common/Layout";
import QuickSummary from "../../components/student/dashboard/QuickSummary";
import ProfileCard from "../../components/student/profile/ProfileCard";
import StudentStats from "../../components/student/dashboard/StudentStats";
import MarksCard from "../../components/student/academics/MarksCard";
import OverallPerformance from "../../components/student/academics/OverallPerformance";
import AttendanceCard from "../../components/student/attendance/AttendanceCard";
import FeeStatusCard from "../../components/student/fees/FeeStatusCard";
import { studentService } from "../../services/studentService";
import LoadingSpinner from "../../components/it-admin/common/LoadingSpinner";
import {
  AcademicCapIcon,
  ChartBarIcon,
  CalendarIcon,
  CurrencyRupeeIcon,
  SparklesIcon,
} from "@heroicons/react/24/outline";

const StudentDashboard = () => {
  const [profile, setProfile] = useState(null);
  const [marks, setMarks] = useState(null);
  const [attendance, setAttendance] = useState(null);
  const [fee, setFee] = useState(null);
  const [summary, setSummary] = useState(null);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("overview");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    setLoading(true);
    try {
      const [profileData, marksData, attendanceData, feeData, summaryData] =
        await Promise.all([
          studentService.getStudentProfile(),
          studentService.getAllMarks(),
          studentService.getAttendance(),
          studentService.getFeeDetails(),
          studentService.getDashboardSummary(),
        ]);
      setProfile(profileData);
      setMarks(marksData);
      setAttendance(attendanceData);
      setFee(feeData);
      setSummary(summaryData);

      setStats({
        currentSemester: profileData.currentSemester,
        cgpa: marksData.overallCGPA,
        attendance: attendanceData.overall,
        creditsEarned: marksData.totalCreditsEarned,
        feeStatus: feeData.status,
      });
    } catch (error) {
      console.error("Error fetching dashboard data:", error);
    } finally {
      setLoading(false);
    }
  };

  const tabs = [
    { id: "overview", label: "Overview", icon: ChartBarIcon },
    { id: "academics", label: "Academics", icon: AcademicCapIcon },
    { id: "attendance", label: "Attendance", icon: CalendarIcon },
    { id: "fees", label: "Fees", icon: CurrencyRupeeIcon },
  ];

  if (loading) {
    return (
      <Layout>
        <div className="flex justify-center items-center min-h-[60vh]">
          <LoadingSpinner />
        </div>
      </Layout>
    );
  }

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500;600&display=swap');
        
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fadeInUp {
          animation: fadeInUp 0.6s ease-out;
        }
        
        .hero-section {
          background: linear-gradient(135deg, #7C3AED 0%, #2563EB 50%, #7C3AED 100%);
          background-size: 200% 200%;
          animation: gradientShift 10s ease infinite;
          border-radius: 24px;
          margin-bottom: 32px;
          position: relative;
          overflow: hidden;
        }
        
        @keyframes gradientShift {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        
        .hero-section::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: radial-gradient(circle at 20% 50%, rgba(255,255,255,0.1) 0%, transparent 50%);
        }
        
        .tab-navigation {
          background: rgba(255,255,255,0.02);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 20px;
          overflow: hidden;
          margin-bottom: 24px;
        }
        
        .tab-list {
          display: flex;
          flex-wrap: wrap;
        }
        
        .tab-button {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 14px 24px;
          font-size: 14px;
          font-weight: 600;
          background: none;
          border: none;
          cursor: pointer;
          transition: all 0.2s ease;
          color: rgba(255,255,255,0.6);
          position: relative;
        }
        
        .tab-button.active {
          color: #7C3AED;
          background: rgba(124, 58, 237, 0.1);
        }
        
        .tab-button.active::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          height: 2px;
          background: #7C3AED;
        }
        
        .tab-button:hover:not(.active) {
          color: rgba(255,255,255,0.9);
          background: rgba(255,255,255,0.03);
        }
        
        .tab-content {
          background: rgba(255,255,255,0.02);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 20px;
          padding: 24px;
        }
        
        .quick-actions {
          background: linear-gradient(135deg, rgba(124, 58, 237, 0.1) 0%, rgba(37, 99, 235, 0.1) 100%);
          border: 1px solid rgba(124, 58, 237, 0.2);
          border-radius: 16px;
          padding: 20px;
        }
        
        .action-btn {
          padding: 10px 20px;
          background: linear-gradient(135deg, #7C3AED 0%, #2563EB 100%);
          border: none;
          border-radius: 12px;
          color: white;
          font-weight: 600;
          transition: all 0.2s ease;
          cursor: pointer;
        }
        
        .action-btn:hover {
          transform: translateY(-1px);
          box-shadow: 0 4px 12px rgba(124, 58, 237, 0.3);
        }
      `}</style>

      <Layout>
        <div className={`${mounted ? "animate-fadeInUp" : ""}`}>
          {/* Hero Section */}
          <div className="hero-section">
            <div className="relative px-8 py-10">
              <div className="flex items-center gap-3 mb-2">
                {/* <SparklesIcon className="w-8 h-8 text-yellow-300" /> */}
                <h1
                  className="text-3xl md:text-4xl font-bold text-white"
                  style={{ fontFamily: "'Syne', sans-serif" }}
                >
                  Welcome back, {profile?.name}! 👋
                </h1>
              </div>
              
            </div>
          </div>

          {/* Quick Summary Cards */}
          {summary && <QuickSummary summary={summary} />}

          {/* Tab Navigation */}
          <div className="tab-navigation">
            <div className="tab-list">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`tab-button ${activeTab === tab.id ? "active" : ""}`}
                  >
                    <Icon className="w-5 h-5" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Tab Content */}
          <div className="tab-content">
            {/* Overview Tab */}
            {activeTab === "overview" && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <ProfileCard student={profile} />
                  <FeeStatusCard fee={fee} />
                </div>
                {stats && (
                  <div className="mt-4">
                    <StudentStats stats={stats} />
                  </div>
                )}
                <div className="quick-actions">
                  <h3 className="font-semibold text-white mb-3 flex items-center gap-2">
                    <SparklesIcon className="w-5 h-5 text-purple-400" />
                    Quick Actions
                  </h3>
                  <div className="flex flex-wrap gap-3">
                    <button
                      onClick={() => setActiveTab("academics")}
                      className="action-btn"
                    >
                      View Academics →
                    </button>
                    <button
                      onClick={() => setActiveTab("attendance")}
                      className="action-btn"
                      style={{
                        background:
                          "linear-gradient(135deg, #10B981 0%, #059669 100%)",
                      }}
                    >
                      Check Attendance →
                    </button>
                    <button
                      onClick={() => setActiveTab("fees")}
                      className="action-btn"
                      style={{
                        background:
                          "linear-gradient(135deg, #F59E0B 0%, #D97706 100%)",
                      }}
                    >
                      View Fee Details →
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Academics Tab */}
            {activeTab === "academics" && (
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <h2
                    className="text-2xl font-bold text-white"
                    style={{ fontFamily: "'Syne', sans-serif" }}
                  >
                    Academic Performance
                  </h2>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
                  <div className="bg-gradient-to-r from-purple-500 to-purple-600 rounded-xl p-5">
                    <p className="text-sm opacity-90">Overall CGPA</p>
                    <p className="text-3xl font-bold text-white">
                      {marks.overallCGPA}
                    </p>
                    <p className="text-xs opacity-80">Out of 4.0</p>
                  </div>
                  <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-xl p-5">
                    <p className="text-sm opacity-90">Credits Earned</p>
                    <p className="text-3xl font-bold text-white">
                      {marks.totalCreditsEarned}
                    </p>
                    <p className="text-xs opacity-80">
                      Total Credits Completed
                    </p>
                  </div>
                  <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl p-5">
                    <p className="text-sm opacity-90">Current Semester</p>
                    <p className="text-3xl font-bold text-white">
                      {profile?.currentSemester}
                    </p>
                    <p className="text-xs opacity-80">
                      Semester {profile?.currentSemester}
                    </p>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-white mb-4">
                    Semester-wise Performance
                  </h3>
                  <div className="space-y-4">
                    {marks.semesters.map((semester, idx) => (
                      <MarksCard key={idx} semester={semester} />
                    ))}
                  </div>
                </div>

                <div className="mt-6">
                  <OverallPerformance marks={marks} />
                </div>
              </div>
            )}

            {/* Attendance Tab */}
            {activeTab === "attendance" && (
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <h2
                    className="text-2xl font-bold text-white"
                    style={{ fontFamily: "'Syne', sans-serif" }}
                  >
                    Attendance Record
                  </h2>
                  <div className="text-sm text-gray-400">
                    Current Semester - Semester {attendance.currentSemester}
                  </div>
                </div>
                <AttendanceCard attendance={attendance} />

              </div>
            )}

            {/* Fees Tab */}
            {activeTab === "fees" && (
              <div className="space-y-6">
                <h2
                  className="text-2xl font-bold text-white"
                  style={{ fontFamily: "'Syne', sans-serif" }}
                >
                  Fee Management
                </h2>
                <FeeStatusCard fee={fee} />

                <div className="mt-4">
                  <h3 className="text-lg font-semibold text-white mb-3">
                    Payment Schedule
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-gray-800/30 border border-gray-700 rounded-xl p-5">
                      <p className="text-sm text-gray-400">
                        Next Installment Due
                      </p>
                      <p className="text-xl font-bold text-yellow-400">
                        Semester {profile?.currentSemester + 1}
                      </p>
                      <p className="text-sm text-gray-500 mt-1">
                        Due Date: July 15, 2025
                      </p>
                      <p className="text-lg font-semibold text-white mt-2">
                        ₹37,500
                      </p>
                    </div>
                    <div className="bg-gray-800/30 border border-gray-700 rounded-xl p-5">
                      <p className="text-sm text-gray-400">
                        Payment Methods Accepted
                      </p>
                      <div className="flex flex-wrap gap-2 mt-2">
                        <span className="px-2 py-1 bg-gray-700 rounded-lg text-sm text-gray-300">
                          Credit Card
                        </span>
                        <span className="px-2 py-1 bg-gray-700 rounded-lg text-sm text-gray-300">
                          Debit Card
                        </span>
                        <span className="px-2 py-1 bg-gray-700 rounded-lg text-sm text-gray-300">
                          Net Banking
                        </span>
                        <span className="px-2 py-1 bg-gray-700 rounded-lg text-sm text-gray-300">
                          UPI
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-purple-500/10 border border-purple-500/20 rounded-xl p-5">
                  <div className="flex items-start gap-3">
                    <span className="text-purple-400 text-xl">ℹ️</span>
                    <div>
                      <p className="font-semibold text-purple-300">
                        Need Help?
                      </p>
                      <p className="text-sm text-gray-400 mt-1">
                        For any fee-related queries, please contact the Accounts
                        Office or email accounts@college.edu
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </Layout>
    </>
  );
};

export default StudentDashboard;
