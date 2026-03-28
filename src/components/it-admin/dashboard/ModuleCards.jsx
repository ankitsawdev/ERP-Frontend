import React from "react";
import {
  BuildingOffice2Icon,
  AcademicCapIcon,
  BookOpenIcon,
  UserGroupIcon,
  UsersIcon,
  ChartBarIcon,
  UserCircleIcon,
  ShieldCheckIcon,
} from "@heroicons/react/24/outline";

const ModuleCards = ({ onModuleSelect }) => {
  const modules = [
    {
      id: "departments",
      title: "Departments",
      description: "Manage academic departments and their details",
      icon: BuildingOffice2Icon,
      color: "#7C3AED",
      gradient: "from-purple-500/20 to-purple-600/10",
    },
    {
      id: "programs",
      title: "Programs",
      description: "Manage academic programs and curriculum",
      icon: AcademicCapIcon,
      color: "#2563EB",
      gradient: "from-blue-500/20 to-blue-600/10",
    },
    {
      id: "courses",
      title: "Courses",
      description: "Manage courses, syllabi, and schedules",
      icon: BookOpenIcon,
      color: "#059669",
      gradient: "from-green-500/20 to-green-600/10",
    },
    {
      id: "faculty",
      title: "Faculty",
      description: "Manage faculty profiles and assignments",
      icon: UserGroupIcon,
      color: "#D97706",
      gradient: "from-orange-500/20 to-orange-600/10",
    },
    {
      id: "accountants",
      title: "Accountants",
      description: "Manage finance and accounting staff",
      icon: ChartBarIcon,
      color: "#4F46E5",
      gradient: "from-indigo-500/20 to-indigo-600/10",
    },
    {
      id: "librarians",
      title: "Librarians",
      description: "Manage library staff and resources",
      icon: UsersIcon,
      color: "#0891B2",
      gradient: "from-cyan-500/20 to-cyan-600/10",
    },
    {
      id: "program-assistants",
      title: "Program Assistants",
      description: "Manage program support staff",
      icon: UserCircleIcon,
      color: "#EC489A",
      gradient: "from-pink-500/20 to-pink-600/10",
    },
    {
      id: "student-assistants",
      title: "Student Assistants",
      description: "Manage student support staff",
      icon: ShieldCheckIcon,
      color: "#14B8A6",
      gradient: "from-teal-500/20 to-teal-600/10",
    },
  ];

  return (
    <>
      <style>{`
        .modules-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 24px;
        }
        
        .module-card {
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 20px;
          padding: 24px;
          cursor: pointer;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          position: relative;
          overflow: hidden;
        }
        
        .module-card:hover {
          transform: translateY(-6px);
          border-color: var(--card-color);
          background: var(--gradient);
        }
        
        .module-icon-wrapper {
          width: 56px;
          height: 56px;
          border-radius: 16px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, var(--card-color) 0%, var(--card-color-light) 100%);
          margin-bottom: 20px;
          transition: transform 0.3s ease;
        }
        
        .module-card:hover .module-icon-wrapper {
          transform: scale(1.05);
        }
        
        .module-icon {
          width: 28px;
          height: 28px;
          color: white;
        }
        
        .module-title {
          font-family: 'Syne', sans-serif;
          font-size: 20px;
          font-weight: 700;
          color: white;
          margin-bottom: 8px;
        }
        
        .module-description {
          font-size: 13px;
          color: rgba(255, 255, 255, 0.5);
          line-height: 1.5;
          margin-bottom: 20px;
        }
        
        .module-link {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 13px;
          font-weight: 600;
          color: var(--card-color);
          transition: gap 0.3s ease;
        }
        
        .module-card:hover .module-link {
          gap: 10px;
        }
        
        .module-link svg {
          width: 16px;
          height: 16px;
          transition: transform 0.3s ease;
        }
        
        .module-card:hover .module-link svg {
          transform: translateX(4px);
        }
      `}</style>

      <div className="modules-grid">
        {modules.map((module) => (
          <div
            key={module.id}
            className="module-card"
            onClick={() => onModuleSelect(module.id)}
            style={{
              "--card-color": module.color,
              "--card-color-light": module.color + "80",
              "--gradient": `linear-gradient(135deg, ${module.color}10 0%, ${module.color}05 100%)`,
            }}
          >
            <div className="module-icon-wrapper">
              <module.icon className="module-icon" />
            </div>
            <h3 className="module-title">{module.title}</h3>
            <p className="module-description">{module.description}</p>
            <div className="module-link">
              <span>Manage {module.title}</span>
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default ModuleCards;
