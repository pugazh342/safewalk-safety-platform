import React from 'react';
import { useNavigate } from 'react-router-dom';

const Landing = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-950 text-white flex flex-col justify-between selection:bg-blue-500 selection:text-white">
      
      {/* Navigation Bar */}
      <nav className="max-w-7xl mx-auto w-full px-6 py-6 flex justify-between items-center border-b border-slate-800/60">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 bg-blue-600 rounded-xl flex items-center justify-center font-black text-xl shadow-lg shadow-blue-500/30">
            SW
          </div>
          <span className="text-xl font-black tracking-tight">SafeWalk</span>
        </div>
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate('/auth')}
            className="text-slate-300 hover:text-white font-medium text-sm transition-colors px-4 py-2"
          >
            Sign In
          </button>
          <button
            onClick={() => navigate('/auth')}
            className="bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm px-5 py-2.5 rounded-xl transition-all shadow-lg shadow-blue-600/20"
          >
            Get Started
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="max-w-5xl mx-auto px-6 py-20 text-center space-y-8 my-auto">
        <div className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/25 px-4 py-1.5 rounded-full text-blue-400 text-xs font-semibold tracking-wide uppercase">
          <span>🛡️</span> Real-Time Community Safety Network
        </div>
        
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-white leading-[1.1]">
          Never walk <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-500">alone</span> again.
        </h1>
        
        <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto font-normal leading-relaxed">
          SafeWalk connects verified community volunteers with passengers for real-time GPS escorted journeys, backed by instant SOS emergency panic alerts.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <button
            onClick={() => navigate('/auth')}
            className="w-full sm:w-auto bg-blue-600 hover:bg-blue-500 text-white font-bold text-base px-8 py-4 rounded-xl transition-all shadow-xl shadow-blue-600/30 flex items-center justify-center gap-2"
          >
            <span>🚶</span> Request a Safe Walk
          </button>
          <button
            onClick={() => navigate('/auth')}
            className="w-full sm:w-auto bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 font-bold text-base px-8 py-4 rounded-xl transition-all flex items-center justify-center gap-2"
          >
            <span>🤝</span> Become a Volunteer
          </button>
        </div>
      </main>

      {/* Feature Highlights Grid */}
      <section className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-3 gap-6 border-t border-slate-900">
        <div className="bg-slate-900/50 border border-slate-800/80 p-6 rounded-2xl space-y-3">
          <div className="text-3xl">📍</div>
          <h3 className="text-lg font-bold text-white">Live GPS Tracking</h3>
          <p className="text-slate-400 text-sm leading-relaxed">
            Encrypted WebSocket channels transmit live coordinate telemetry between passenger and volunteer maps seamlessly.
          </p>
        </div>
        <div className="bg-slate-900/50 border border-slate-800/80 p-6 rounded-2xl space-y-3">
          <div className="text-3xl">🚨</div>
          <h3 className="text-lg font-bold text-white">Instant Panic SOS</h3>
          <p className="text-slate-400 text-sm leading-relaxed">
            One-touch emergency triggers dispatch automated webhook alerts to Discord dashboards and designated personal emails instantly.
          </p>
        </div>
        <div className="bg-slate-900/50 border border-slate-800/80 p-6 rounded-2xl space-y-3">
          <div className="text-3xl">🔒</div>
          <h3 className="text-lg font-bold text-white">Verified Security</h3>
          <p className="text-slate-400 text-sm leading-relaxed">
            Rigorous identity document vetting and admin approval pipelines ensure only trusted community members escort users.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="max-w-7xl mx-auto w-full px-6 py-8 border-t border-slate-900 text-center text-slate-500 text-xs">
        &copy; {new Date().getFullYear()} SafeWalk Platform. All rights reserved. Built for community safety.
      </footer>

    </div>
  );
};

export default Landing;