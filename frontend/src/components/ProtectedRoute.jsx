import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

export default function ProtectedRoute({ children, requireGoal = false }) {
  const { currentUser, userGoal } = useAuth();
  const location = useLocation();

  if (!currentUser) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // If the route requires a goal to be set and there isn't one, redirect to onboarding
  if (requireGoal && !userGoal && location.pathname !== '/onboarding') {
    return <Navigate to="/onboarding" replace />;
  }

  // If user has a goal and tries to access onboarding, redirect to dashboard
  if (userGoal && location.pathname === '/onboarding') {
    return <Navigate to="/" replace />;
  }

  return children;
}
