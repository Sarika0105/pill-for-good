import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import useAuthStore from './store/authStore';
import { authService } from './services/authService';

// Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';

// Pages
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import DonorDashboard from './pages/donor/DonorDashboard';
import DonorMedicines from './pages/donor/DonorMedicines';
import AddMedicine from './pages/donor/AddMedicine';
import NGODashboard from './pages/ngo/NGODashboard';
import NGOMedicines from './pages/ngo/NGOMedicines';
import NGORequests from './pages/ngo/NGORequests';
import Messages from './pages/Messages';

function App() {
  const { isAuthenticated, user } = useAuthStore();
  
  // Check if user is already logged in
  useEffect(() => {
    const currentUser = authService.getCurrentUser();
    if (currentUser) {
      useAuthStore.setState({ user: currentUser, isAuthenticated: true });
    }
  }, []);
  
  // Helper function to determine redirect path based on role
  const getDashboardPath = () => {
    return user?.role === 'donor' ? '/donor/dashboard' : '/ngo/dashboard';
  };
  
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Navbar />
        
        <main className="flex-grow bg-gray-50">
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={isAuthenticated ? <Navigate to={getDashboardPath()} /> : <HomePage />} />
            <Route path="/login" element={isAuthenticated ? <Navigate to={getDashboardPath()} /> : <LoginPage />} />
            <Route path="/register" element={isAuthenticated ? <Navigate to={getDashboardPath()} /> : <RegisterPage />} />
            
            {/* Donor Routes */}
            <Route 
              path="/donor/dashboard" 
              element={
                <ProtectedRoute allowedRoles={['donor']}>
                  <DonorDashboard />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/donor/medicines" 
              element={
                <ProtectedRoute allowedRoles={['donor']}>
                  <DonorMedicines />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/donor/medicines/add" 
              element={
                <ProtectedRoute allowedRoles={['donor']}>
                  <AddMedicine />
                </ProtectedRoute>
              } 
            />
            
            {/* NGO Routes */}
            <Route 
              path="/ngo/dashboard" 
              element={
                <ProtectedRoute allowedRoles={['ngo']}>
                  <NGODashboard />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/ngo/medicines" 
              element={
                <ProtectedRoute allowedRoles={['ngo']}>
                  <NGOMedicines />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/ngo/requests" 
              element={
                <ProtectedRoute allowedRoles={['ngo']}>
                  <NGORequests />
                </ProtectedRoute>
              } 
            />
            
            {/* Shared Routes */}
            <Route 
              path="/messages" 
              element={
                <ProtectedRoute>
                  <Messages />
                </ProtectedRoute>
              } 
            />
            
            {/* Fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        
        <Footer />
        
        <Toaster position="top-right" />
      </div>
    </Router>
  );
}

export default App;