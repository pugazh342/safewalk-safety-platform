import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { supabase } from '../services/supabase';

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleSignOut = () => {
    supabase.auth.signOut();
    navigate('/');
  };

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="w-full bg-slate-900 border-b border-slate-800 px-6 py-4 flex justify-between items-center mb-6">
      <div className="flex items-center gap-6">
        <div 
          onClick={() => navigate('/dashboard')}
          className="flex items-center gap-2 cursor-pointer"
        >
          <div className="h-8 w-8 bg-blue-600 rounded-lg flex items-center justify-center font-black text-sm shadow-md shadow-blue-500/20">
            SW
          </div>
          <span className="font-bold tracking-tight text-white hidden sm:inline">SafeWalk</span>
        </div>

        <div className="flex items-center gap-2 text-sm">
          <button
            onClick={() => navigate('/dashboard')}
            className={`px-3 py-1.5 rounded-lg transition-colors font-medium ${
              isActive('/dashboard') ? 'bg-blue-600/20 text-blue-400 border border-blue-500/30' : 'text-slate-400 hover:text-white'
            }`}
          >
            Dashboard
          </button>
          <button
            onClick={() => navigate('/volunteer')}
            className={`px-3 py-1.5 rounded-lg transition-colors font-medium ${
              isActive('/volunteer') ? 'bg-blue-600/20 text-blue-400 border border-blue-500/30' : 'text-slate-400 hover:text-white'
            }`}
          >
            Volunteer Hub
          </button>
          <button
            onClick={() => navigate('/volunteer-apply')}
            className={`px-3 py-1.5 rounded-lg transition-colors font-medium ${
              isActive('/volunteer-apply') ? 'bg-blue-600/20 text-blue-400 border border-blue-500/30' : 'text-slate-400 hover:text-white'
            }`}
          >
            Apply
          </button>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button
          onClick={() => navigate('/profile')}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors border ${
            isActive('/profile') 
              ? 'bg-slate-800 text-white border-slate-700' 
              : 'bg-slate-950 text-slate-300 border-slate-800 hover:bg-slate-800'
          }`}
        >
          👤 Profile
        </button>
        <button
          onClick={handleSignOut}
          className="bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 font-semibold px-3 py-1.5 rounded-lg text-xs transition-colors"
        >
          Sign Out
        </button>
      </div>
    </nav>
  );
};

export default Navbar;