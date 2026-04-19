import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';

// Pages
import Login from './pages/Login';
import Onboarding from './pages/Onboarding';
import Dashboard from './pages/Dashboard';
import CheckIn from './pages/CheckIn';
import History from './pages/History';
import Profile from './pages/Profile';
import BottomNav from './components/BottomNav';

function MainLayout({ children }) {
  return (
    <div className="min-h-screen bg-background text-textPrimary pb-20 md:pb-0">
      <div className="max-w-md mx-auto min-h-screen relative shadow-2xl bg-background border-x border-neutral-900 flex flex-col">
        <main className="flex-1 overflow-y-auto">
          {children}
        </main>
        <BottomNav />
      </div>
    </div>
  );
}

function App() {
  return (
    <Router>
      <AuthProvider>
        <Routes>
          <Route path="/login" element={
            <div className="max-w-md mx-auto min-h-screen relative bg-background">
              <Login />
            </div>
          } />
          <Route path="/onboarding" element={
            <ProtectedRoute>
              <div className="max-w-md mx-auto min-h-screen relative bg-background">
                <Onboarding />
              </div>
            </ProtectedRoute>
          } />
          
          {/* Protected routes with Navigation */}
          <Route path="/" element={
            <ProtectedRoute requireGoal={true}>
              <MainLayout>
                <Dashboard />
              </MainLayout>
            </ProtectedRoute>
          } />
          <Route path="/checkin" element={
            <ProtectedRoute requireGoal={true}>
              <MainLayout>
                <CheckIn />
              </MainLayout>
            </ProtectedRoute>
          } />
          <Route path="/history" element={
            <ProtectedRoute requireGoal={true}>
              <MainLayout>
                <History />
              </MainLayout>
            </ProtectedRoute>
          } />
          <Route path="/profile" element={
            <ProtectedRoute requireGoal={true}>
              <MainLayout>
                <Profile />
              </MainLayout>
            </ProtectedRoute>
          } />
          
          {/* Catch all */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AuthProvider>
    </Router>
  );
}

export default App;
