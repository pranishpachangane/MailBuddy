import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Landing from './pages/Landing';
import Signup from './pages/Signup';
import Login from './pages/Login';
import About from './pages/About';
import Dashboard from './pages/Dashboard';
import EmailAccounts from './pages/EmailAccounts';
import Settings from './pages/Settings';
import Profile from './pages/Profile';
import EmailDetailPage from './pages/EmailDetailPage';

import ProtectedRoute from './components/ProtectedRoute';
import { AuthProvider } from './context/AuthContext';

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/login" element={<Login />} />
          <Route path="/about" element={<About />} />

          <Route path="/dashboard" element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          } />

          <Route path="/email-accounts" element={
            <ProtectedRoute>
              <EmailAccounts />
            </ProtectedRoute>
          } />

          <Route path="/settings" element={
            <ProtectedRoute>
              <Settings />
            </ProtectedRoute>
          } />

          <Route path="/profile" element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          } />

          <Route path="/email/:id" element={
            <ProtectedRoute>
              <EmailDetailPage />
            </ProtectedRoute>
          } />

          {/* Fallback route */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}


// LET ME CHECK PACKAGE.JSON FIRST.


// Temporary wrapper to inject props into the composed Landing page without modifying Landing.jsx too heavily if we want to keep it clean. 
// Or better, we modify Landing.jsx to accept props. Let's modify Landing.jsx directly in next step, but for now this wrapper works or we can just render components directly.
// Actually, let's just modify Landing.jsx to accept the prop.
// Wait, I can't modify Landing.jsx IN THIS SAME TOOL CALL reliably if I am not sure of its content. 
// I will assume Landing.jsx composes Navbar. I need to pass `onNavigate` to Navbar inside Landing.
// So I should modify Landing.jsx first.
// For this step, I will just put the logic here, and subsequent specific tool call will update Landing.jsx.

const LandingWrapper = ({ onNavigate }) => {
  // We strictly need to modify Landing.jsx to accept props to pass to Navbar.
  // Since I can't import LandingWrapper (it's defined here), I will just use Landing and ensure I update Landing.jsx to accept props.
  return <Landing onNavigate={onNavigate} />;
}

export default App;;
