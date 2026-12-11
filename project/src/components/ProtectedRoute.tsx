import React from 'react';
import { Navigate } from 'react-router-dom';
import useAuthStore from '../store/authStore';
import { UserRole } from '../types';

interface ProtectedRouteProps {
  children: React.ReactNode;
  allowedRoles?: UserRole[];
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ 
  children, 
  allowedRoles = ['donor', 'ngo'] 
}) => {
  const { user, isAuthenticated } = useAuthStore();
  
  // Check if user is authenticated
  if (!isAuthenticated || !user) {
    return <Navigate to="/login" replace />;
  }
  
  // Check if user has the required role
  if (allowedRoles.length > 0 && !allowedRoles.includes(user.role)) {
    // Redirect to the appropriate dashboard
    if (user.role === 'donor') {
      return <Navigate to="/donor/dashboard" replace />;
    } else {
      return <Navigate to="/ngo/dashboard" replace />;
    }
  }
  
  return <>{children}</>;
};

export default ProtectedRoute;