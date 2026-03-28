import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Login from '../components/auth/Login';

// Admin Dashboards
import MainAdminDashboard from '../pages/admin/MainAdminDashboard';
import ITAdminDashboard from '../pages/admin/ITAdminDashboard';

// Staff Dashboards
import StudentAssistantDashboard from '../pages/staff/StudentAssistantDashboard';
import ProgramAssistantDashboard from '../pages/staff/ProgramAssistantDashboard';
import AccountantDashboard from '../pages/staff/AccountantDashboard';
import LibrarianDashboard from '../pages/staff/LibrarianDashboard';

// Student & Faculty Dashboards
import StudentDashboard from '../pages/student/StudentDashboard';
import FacultyDashboard from '../pages/faculty/FacultyDashboard';

const ProtectedRoute = ({ children, allowedRoles }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return <div className="flex justify-center items-center h-screen">Loading...</div>;
  }

  if (!user) {
    return <Navigate to="/login" />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to="/login" />;
  }

  return children;
};

const AppRoutes = () => {
  const { user } = useAuth();

  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      
      <Route
        path="/dashboard/admin/main"
        element={
          <ProtectedRoute allowedRoles={['Main Admin']}>
            <MainAdminDashboard />
          </ProtectedRoute>
        }
      />
      
      <Route
        path="/dashboard/admin/it"
        element={
          <ProtectedRoute allowedRoles={['IT Admin']}>
            <ITAdminDashboard />
          </ProtectedRoute>
        }
      />
      
      <Route
        path="/dashboard/staff/student-assistant"
        element={
          <ProtectedRoute allowedRoles={['Student Assistant']}>
            <StudentAssistantDashboard />
          </ProtectedRoute>
        }
      />
      
      <Route
        path="/dashboard/staff/program-assistant"
        element={
          <ProtectedRoute allowedRoles={['Program Assistant']}>
            <ProgramAssistantDashboard />
          </ProtectedRoute>
        }
      />
      
      <Route
        path="/dashboard/staff/accountant"
        element={
          <ProtectedRoute allowedRoles={['Accountant']}>
            <AccountantDashboard />
          </ProtectedRoute>
        }
      />
      
      <Route
        path="/dashboard/staff/librarian"
        element={
          <ProtectedRoute allowedRoles={['Librarian']}>
            <LibrarianDashboard />
          </ProtectedRoute>
        }
      />
      
      <Route
        path="/dashboard/student"
        element={
          <ProtectedRoute allowedRoles={['Student']}>
            <StudentDashboard />
          </ProtectedRoute>
        }
      />
      
      <Route
        path="/dashboard/faculty"
        element={
          <ProtectedRoute allowedRoles={['Faculty']}>
            <FacultyDashboard />
          </ProtectedRoute>
        }
      />
      
      <Route path="/" element={<Navigate to="/login" />} />
      <Route path="*" element={<Navigate to="/login" />} />
    </Routes>
  );
};

export default AppRoutes;