import React from "react";
import {
  BuildingOfficeIcon,
  AcademicCapIcon,
  BookOpenIcon,
  UserGroupIcon,
  ChartBarIcon,
  CalendarIcon,
} from "@heroicons/react/24/outline";

const SummaryCards = ({ stats }) => {
  const cards = [
    {
      title: "Total Departments",
      value: stats?.totalDepartments || 0,
      icon: BuildingOfficeIcon,
      color: "#7C3AED",
      change: "+2 this year",
    },
    {
      title: "Total Programs",
      value: stats?.totalPrograms || 0,
      icon: AcademicCapIcon,
      color: "#2563EB",
      change: "+5 this year",
    },
    {
      title: "Total Courses",
      value: stats?.totalCourses || 0,
      icon: BookOpenIcon,
      color: "#059669",
      change: "+12 this semester",
    },
    {
      title: "Total Faculty",
      value: stats?.totalFaculty || 0,
      icon: UserGroupIcon,
      color: "#D97706",
      change: "+3 this month",
    },
    {
      title: "Total Students",
      value: stats?.totalStudents || 0,
      icon: ChartBarIcon,
      color: "#4F46E5",
      change: "+15% vs last year",
    },
    {
      title: "Active Programs",
      value: stats?.activePrograms || 0,
      icon: CalendarIcon,
      color: "#0891B2",
      change: "Ongoing",
    },
  ];

  return (
    <>
      <style>{`
        .stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 20px;
        }
        
        .stat-card {
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 20px;
          padding: 20px;
          transition: all 0.3s ease;
          position: relative;
          overflow: hidden;
        }
        
        .stat-card:hover {
          transform: translateY(-4px);
          border-color: rgba(255, 255, 255, 0.15);
          background: rgba(255, 255, 255, 0.05);
        }
        
        .stat-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 3px;
          background: var(--card-color);
          opacity: 0;
          transition: opacity 0.3s ease;
        }
        
        .stat-card:hover::before {
          opacity: 1;
        }
        
        .stat-icon-wrapper {
          width: 48px;
          height: 48px;
          border-radius: 16px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(255, 255, 255, 0.05);
          margin-bottom: 16px;
        }
        
        .stat-icon {
          width: 28px;
          height: 28px;
        }
        
        .stat-value {
          font-family: 'Syne', sans-serif;
          font-size: 32px;
          font-weight: 800;
          background: linear-gradient(135deg, #fff 0%, rgba(255,255,255,0.8) 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          margin-bottom: 8px;
        }
        
        .stat-title {
          font-size: 13px;
          font-weight: 600;
          letter-spacing: 0.05em;
          text-transform: uppercase;
          color: rgba(255, 255, 255, 0.5);
          margin-bottom: 4px;
        }
        
        .stat-change {
          font-size: 11px;
          color: var(--change-color);
          display: flex;
          align-items: center;
          gap: 4px;
          margin-top: 12px;
          padding-top: 12px;
          border-top: 1px solid rgba(255, 255, 255, 0.05);
        }
      `}</style>

      <div className="stats-grid">
        {cards.map((card, index) => (
          <div
            key={index}
            className="stat-card"
            style={{
              "--card-color": card.color,
              "--change-color": card.title.includes("Inactive")
                ? "#EF4444"
                : "#10B981",
            }}
          >
            <div className="stat-icon-wrapper">
              <card.icon className="stat-icon" style={{ color: card.color }} />
            </div>
            <div className="stat-title">{card.title}</div>
            <div className="stat-value">{card.value}</div>
            <div className="stat-change">
              <svg
                className="w-3 h-3"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 7l5 5m0 0l-5 5m5-5H6"
                />
              </svg>
              {card.change}
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default SummaryCards;
