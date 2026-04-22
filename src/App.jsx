import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useNavigate, useLocation } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import Dashboard from './pages/Dashboard';
import TakeTest from './pages/TakeTest';
import QuizGenerator from './pages/QuizGenerator';
import Analytics from './pages/Analytics';
import Goals from './pages/Goals';
import StudyPlanner from './pages/StudyPlanner';
import Reminders from './pages/Reminders';
import Leaderboard from './pages/Leaderboard';
import Reports from './pages/Reports';
import Auth from './pages/Auth';

function AppContent() {
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);
  const navigate = useNavigate();
  const location = useLocation();

  // Simulate auth/loading initialization
  useEffect(() => {
    const timer = setTimeout(() => {
      // Removed the code that reads from localStorage here
      // This guarantees the app ALWAYS opens the Auth page every time it is run/refreshed
      setLoading(false);
    }, 800);
    return () => clearTimeout(timer);
  }, []);

  const handleLogin = (userData, hasPreviousData) => {
    setUser(userData);
    
    if (location.pathname === '/test' && location.search) {
      navigate(`${location.pathname}${location.search}`);
    } else if (hasPreviousData) {
      navigate('/');
    } else {
      navigate('/test');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('currentUser');
    setUser(null);
    navigate('/');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center text-primary-600 gap-4">
        <div className="w-12 h-12 border-4 border-current border-t-transparent rounded-full animate-spin"></div>
        <p className="font-medium text-lg font-display">Initializing Workspace...</p>
      </div>
    );
  }

  if (!user) {
    return (
      <Routes>
        <Route path="*" element={<Auth onLogin={handleLogin} />} />
      </Routes>
    );
  }

  return (
    <Routes>
      <Route path="/" element={<MainLayout onLogout={handleLogout} user={user} setUser={setUser} />}>
        <Route index element={<Dashboard />} />
        <Route path="test" element={<TakeTest />} />
        <Route path="quiz-generator" element={<QuizGenerator />} />
        <Route path="analytics" element={<Analytics />} />
        <Route path="goals" element={<Goals />} />
        <Route path="planner" element={<StudyPlanner />} />
        <Route path="reminders" element={<Reminders />} />
        <Route path="leaderboard" element={<Leaderboard />} />
        <Route path="reports" element={<Reports />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;
