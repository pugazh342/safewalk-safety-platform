import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { supabase } from './services/supabase';
import Landing from './pages/Landing';
import Auth from './pages/Auth';
import Matchmaking from './pages/Matchmaking';
import Volunteer from './pages/Volunteer';
import VolunteerApply from './pages/VolunteerApply';
import Profile from './pages/Profile';
import Admin from './pages/Admin';

function App() {
  const [session, setSession] = useState(null);
  const [isInitializing, setIsInitializing] = useState(true);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setIsInitializing(false);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    return () => subscription.unsubscribe();
  }, []);

  if (isInitializing) {
    return <div className="min-h-screen bg-slate-950 flex items-center justify-center font-medium text-slate-400">Loading SafeWalk...</div>;
  }

  return (
    <Router>
      <Routes>
        {/* Public Landing Page */}
        <Route path="/" element={!session ? <Landing /> : <Navigate to="/dashboard" replace />} />
        
        {/* Auth Route */}
        <Route path="/auth" element={!session ? <Auth /> : <Navigate to="/dashboard" replace />} />

        {/* Passenger Lobby & Map Booking */}
        <Route path="/dashboard" element={session ? <Matchmaking userId={session.user.id} /> : <Navigate to="/auth" replace />} />
        
        {/* Volunteer Application Route */}
        <Route path="/volunteer-apply" element={session ? <VolunteerApply userId={session.user.id} /> : <Navigate to="/auth" replace />} />

        {/* Volunteer Hub Route */}
        <Route path="/volunteer" element={session ? <Volunteer userId={session.user.id} /> : <Navigate to="/auth" replace />} />

        {/* Account Profile Route */}
        <Route path="/profile" element={session ? <Profile userId={session.user.id} /> : <Navigate to="/auth" replace />} />
        
        {/* Admin Dashboard Route */}
        <Route path="/admin" element={<Admin />} />
        
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;