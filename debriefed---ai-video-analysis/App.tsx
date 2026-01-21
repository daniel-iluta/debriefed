
import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import LandingPage from './components/LandingPage';
import Dashboard from './components/Dashboard';
import AnalysisView from './components/AnalysisView';
import Pricing from './components/Pricing';
import { UserPlan, Profile } from './types';

const App: React.FC = () => {
  // Mock Auth State for UI Demonstration
  const [session, setSession] = useState<any>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // In a real app, we'd use supabase.auth.onAuthStateChange
    // For this demonstration, we'll simulate a logged-in state if desired
    // Or stay in "Guest" mode (Landing Page)
    const timer = setTimeout(() => {
      setLoading(false);
    }, 800);
    return () => clearTimeout(timer);
  }, []);

  const login = () => {
    setSession({ user: { id: 'mock-uuid', email: 'creator@example.com' } });
    setProfile({
      id: 'mock-uuid',
      email: 'creator@example.com',
      plan: UserPlan.FREE,
      analysis_count: 1,
      created_at: new Date().toISOString()
    });
  };

  const logout = () => {
    setSession(null);
    setProfile(null);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-950 flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-gray-400 font-medium">Securing session...</p>
        </div>
      </div>
    );
  }

  return (
    <HashRouter>
      <Layout session={session} profile={profile} onLogout={logout}>
        <Routes>
          <Route path="/" element={session ? <Navigate to="/dashboard" /> : <LandingPage onLogin={login} />} />
          <Route path="/dashboard" element={session ? <Dashboard profile={profile!} /> : <Navigate to="/" />} />
          <Route path="/analysis/:id" element={session ? <AnalysisView /> : <Navigate to="/" />} />
          <Route path="/pricing" element={<Pricing currentPlan={profile?.plan || UserPlan.FREE} />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </Layout>
    </HashRouter>
  );
};

export default App;
