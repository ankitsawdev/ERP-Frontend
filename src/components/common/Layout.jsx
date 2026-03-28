// import React from "react";
// import { useNavigate } from "react-router-dom";
// import { useAuth } from "../../context/AuthContext";
// import { logout } from "../../utils/auth";

// const Layout = ({ children }) => {
//   const { user } = useAuth();
//   const navigate = useNavigate();

//   const handleLogout = () => {
//     logout();
//     navigate("/login");
//   };

//   return (
//     <div className="min-h-screen bg-gray-100">
//       <nav className="bg-white shadow-md sticky top-0 z-10">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="flex justify-between items-center h-16">
//             {/* Logo / Brand */}
//             <div className="flex items-center space-x-2">
//               <svg
//                 className="w-8 h-8 text-blue-600"
//                 fill="none"
//                 stroke="currentColor"
//                 viewBox="0 0 24 24"
//                 xmlns="http://www.w3.org/2000/svg"
//               >
//                 <path
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                   strokeWidth={2}
//                   d="M12 14l9-5-9-5-9 5 9 5z"
//                 />
//                 <path
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                   strokeWidth={2}
//                   d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"
//                 />
//                 <path
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                   strokeWidth={2}
//                   d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222"
//                 />
//               </svg>
//               <h1 className="text-xl font-bold text-gray-800 tracking-tight">
//                 College ERP System
//               </h1>
//             </div>

//             {/* User & Logout */}
//             <div className="flex items-center space-x-4">
//               {/* User info with avatar */}
//               <div className="flex items-center space-x-2">
//                 <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center">
//                   <svg
//                     className="w-5 h-5 text-gray-600"
//                     fill="none"
//                     stroke="currentColor"
//                     viewBox="0 0 24 24"
//                     xmlns="http://www.w3.org/2000/svg"
//                   >
//                     <path
//                       strokeLinecap="round"
//                       strokeLinejoin="round"
//                       strokeWidth={2}
//                       d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
//                     />
//                   </svg>
//                 </div>
//                 <span className="text-gray-700 font-medium hidden sm:inline">
//                   Welcome, {user?.name}
//                 </span>
//               </div>

//               {/* Logout button with icon */}
//               <button
//                 onClick={handleLogout}
//                 className="flex items-center space-x-2 bg-red-600 cursor-pointer text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-all duration-200 shadow-sm hover:shadow-md focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
//               >
//                 <svg
//                   className="w-5 h-5"
//                   fill="none"
//                   stroke="currentColor"
//                   viewBox="0 0 24 24"
//                   xmlns="http://www.w3.org/2000/svg"
//                 >
//                   <path
//                     strokeLinecap="round"
//                     strokeLinejoin="round"
//                     strokeWidth={2}
//                     d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
//                   />
//                 </svg>
//                 <span>Logout</span>
//               </button>
//             </div>
//           </div>
//         </div>
//       </nav>
//       <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">{children}</main>
//     </div>
//   );
// };

// export default Layout;



import React from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { logout } from "../../utils/auth";
import {
  AcademicCapIcon,
  ArrowRightOnRectangleIcon,
  UserCircleIcon,
  ChartBarIcon,
  Cog6ToothIcon,
  ChevronDownIcon,
} from "@heroicons/react/24/outline";

const Layout = ({ children }) => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [showUserMenu, setShowUserMenu] = React.useState(false);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500;600&display=swap');

        .layout-root {
          font-family: 'DM Sans', sans-serif;
          background: linear-gradient(135deg, #0A0A0F 0%, #0F0F1A 100%);
          min-height: 100vh;
        }

        /* Modern Navbar */
        .navbar {
          background: rgba(10, 10, 15, 0.95);
          backdrop-filter: blur(20px);
          border-bottom: 1px solid rgba(255, 255, 255, 0.08);
          position: sticky;
          top: 0;
          z-index: 50;
        }

        .nav-container {
          max-width: 1400px;
          margin: 0 auto;
          padding: 0 24px;
        }

        .nav-content {
          display: flex;
          justify-content: space-between;
          align-items: center;
          height: 70px;
        }

        /* Logo Section */
        .logo-section {
          display: flex;
          align-items: center;
          gap: 12px;
          cursor: pointer;
        }

        .logo-icon {
          width: 36px;
          height: 36px;
          background: linear-gradient(135deg, #7C3AED 0%, #2563EB 100%);
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .logo-icon svg {
          width: 20px;
          height: 20px;
          color: white;
        }

        .logo-text {
          font-family: 'Syne', sans-serif;
          font-size: 20px;
          font-weight: 800;
          background: linear-gradient(135deg, #fff 0%, rgba(255,255,255,0.7) 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        /* User Section */
        .user-section {
          display: flex;
          align-items: center;
          gap: 20px;
        }

        .user-menu-btn {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 8px 16px;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 40px;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .user-menu-btn:hover {
          background: rgba(255, 255, 255, 0.1);
          border-color: rgba(255, 255, 255, 0.2);
        }

        .user-avatar {
          width: 32px;
          height: 32px;
          background: linear-gradient(135deg, #7C3AED 0%, #2563EB 100%);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .user-avatar svg {
          width: 18px;
          height: 18px;
          color: white;
        }

        .user-name {
          font-size: 14px;
          font-weight: 500;
          color: rgba(255, 255, 255, 0.9);
        }

        .logout-btn {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 8px 20px;
          background: rgba(239, 68, 68, 0.1);
          border: 1px solid rgba(239, 68, 68, 0.3);
          border-radius: 40px;
          color: #F87171;
          font-size: 14px;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .logout-btn:hover {
          background: rgba(239, 68, 68, 0.2);
          border-color: rgba(239, 68, 68, 0.5);
          transform: translateY(-1px);
        }

        /* Dropdown Menu */
        .dropdown-menu {
          position: absolute;
          top: 70px;
          right: 24px;
          background: rgba(20, 20, 30, 0.98);
          backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 16px;
          min-width: 240px;
          overflow: hidden;
          animation: dropdownFade 0.2s ease;
          box-shadow: 0 20px 35px -10px rgba(0, 0, 0, 0.3);
        }

        @keyframes dropdownFade {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .dropdown-header {
          padding: 16px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.08);
        }

        .dropdown-user-name {
          font-weight: 600;
          color: white;
          margin-bottom: 4px;
        }

        .dropdown-user-email {
          font-size: 12px;
          color: rgba(255, 255, 255, 0.5);
        }

        .dropdown-item {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 12px 16px;
          color: rgba(255, 255, 255, 0.7);
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .dropdown-item:hover {
          background: rgba(255, 255, 255, 0.05);
          color: white;
        }

        .dropdown-divider {
          height: 1px;
          background: rgba(255, 255, 255, 0.08);
          margin: 8px 0;
        }

        /* Main Content */
        .main-content {
          max-width: 1400px;
          margin: 0 auto;
          padding: 32px 24px;
          min-height: calc(100vh - 70px);
        }
      `}</style>

      <div className="layout-root">
        <nav className="navbar">
          <div className="nav-container">
            <div className="nav-content">
              {/* Logo / Brand */}
              <div className="logo-section" onClick={() => navigate("/dashboard")}>
                <div className="logo-icon">
                  <AcademicCapIcon />
                </div>
                <h1 className="logo-text">College ERP System</h1>
              </div>

              {/* User & Logout */}
              <div className="user-section">
                <div className="user-menu-btn" onClick={() => setShowUserMenu(!showUserMenu)}>
                  <div className="user-avatar">
                    <UserCircleIcon />
                  </div>
                  <span className="user-name hidden sm:inline">
                    {user?.name || 'User'}
                  </span>
                  <ChevronDownIcon className="w-4 h-4 text-gray-400" />
                </div>

                <button onClick={handleLogout} className="logout-btn">
                  <ArrowRightOnRectangleIcon className="w-4 h-4" />
                  <span>Logout</span>
                </button>
              </div>
            </div>
          </div>

          {/* Dropdown Menu */}
          {showUserMenu && (
            <div className="dropdown-menu">
              <div className="dropdown-header">
                <div className="dropdown-user-name">{user?.name || 'User'}</div>
                <div className="dropdown-user-email">{user?.email || 'user@college.edu'}</div>
              </div>
              <div className="dropdown-item" onClick={() => navigate("/profile")}>
                <UserCircleIcon className="w-5 h-5" />
                <span>Profile Settings</span>
              </div>
              <div className="dropdown-item" onClick={() => navigate("/dashboard")}>
                <ChartBarIcon className="w-5 h-5" />
                <span>Dashboard</span>
              </div>
              <div className="dropdown-divider" />
              <div className="dropdown-item" onClick={handleLogout}>
                <ArrowRightOnRectangleIcon className="w-5 h-5" />
                <span>Sign Out</span>
              </div>
            </div>
          )}
        </nav>

        <main className="main-content">
          {children}
        </main>
      </div>
    </>
  );
};

export default Layout;