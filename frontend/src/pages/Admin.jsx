import React, { useEffect, useState } from 'react';
import { socket } from '../services/socket';

const Admin = () => {
  const [sosAlerts, setSosAlerts] = useState([]);
  const [users, setUsers] = useState([]);

  useEffect(() => {
    // Join the admin dashboard room for real-time SOS alerts
    socket.emit('join_admin_dashboard');

    socket.on('emergency_sos_received', (data) => {
      setSosAlerts(prev => [data, ...prev]);
      alert(`🚨 CRITICAL EMERGENCY SOS FROM USER: ${data.userId}`);
    });

    return () => {
      socket.off('emergency_sos_received');
    };
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-white p-8">
      <div className="max-w-6xl mx-auto space-y-8">
        
        <div className="flex justify-between items-center border-b border-slate-800 pb-4">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight text-red-500">SafeWalk Command Center</h1>
            <p className="text-slate-400 text-sm mt-1">System-wide monitoring and emergency dispatch console.</p>
          </div>
          <span className="bg-red-500/10 text-red-400 border border-red-500/20 px-3 py-1 rounded-full text-xs font-mono animate-pulse">
            LIVE MONITORING ACTIVE
          </span>
        </div>

        {/* Emergency SOS Feed */}
        <div className="bg-slate-900 border border-red-900/50 rounded-2xl p-6 space-y-4 shadow-xl shadow-red-950/20">
          <h2 className="text-xl font-bold text-red-400 flex items-center gap-2">
            <span>🚨</span> Emergency SOS Alerts ({sosAlerts.length})
          </h2>

          {sosAlerts.length === 0 ? (
            <p className="text-slate-500 text-sm italic">No emergency signals recorded in this session.</p>
          ) : (
            <div className="space-y-3">
              {sosAlerts.map((alert, idx) => (
                <div key={idx} className="bg-red-950/30 border border-red-800/40 p-4 rounded-xl flex justify-between items-center">
                  <div>
                    <p className="font-mono text-xs text-red-300">User ID: {alert.userId}</p>
                    <p className="text-sm font-bold text-white mt-1">
                      Coordinates: {alert.lat.toFixed(5)}, {alert.lng.toFixed(5)}
                    </p>
                  </div>
                  <a
                    href={`https://maps.google.com/?q=${alert.lat},${alert.lng}`}
                    target="_blank"
                    rel="noreferrer"
                    className="bg-red-600 hover:bg-red-500 text-white text-xs font-bold px-4 py-2 rounded-lg transition-colors"
                  >
                    Open in Maps
                  </a>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* System Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl space-y-2">
            <p className="text-slate-400 text-sm font-medium">Active System Status</p>
            <p className="text-2xl font-bold text-green-400">Operational</p>
            <p className="text-xs text-slate-500 font-mono">WebSockets & Webhooks nominal</p>
          </div>
          <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl space-y-2">
            <p className="text-slate-400 text-sm font-medium">Database Connection</p>
            <p className="text-2xl font-bold text-blue-400">Supabase Connected</p>
            <p className="text-xs text-slate-500 font-mono">Prisma Client active</p>
          </div>
          <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl space-y-2">
            <p className="text-slate-400 text-sm font-medium">External Alerts</p>
            <p className="text-2xl font-bold text-purple-400">Discord & Email</p>
            <p className="text-xs text-slate-500 font-mono">Nodemailer ready</p>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Admin;