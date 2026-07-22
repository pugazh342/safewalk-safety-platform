import React, { useState, useEffect } from 'react';
import LiveMap from '../components/LiveMap';
import Navbar from '../components/Navbar';

const Matchmaking = ({ userId }) => {
  const [pickup, setPickup] = useState('Annamalaiyar Temple, Tiruvannamalai');
  const [dropoff, setDropoff] = useState('Railway Station, Tiruvannamalai');
  const [activeRequest, setActiveRequest] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleRequestEscort = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const startLat = 12.2285;
    const startLng = 79.0664;
    const endLat = 12.2335;
    const endLng = 79.0681;

    try {
      const response = await fetch('http://localhost:5000/api/requests', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId, startLat, startLng, endLat, endLng })
      });
      const result = await response.json();
      if (!result.success) throw new Error(result.message);
      setActiveRequest(result.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let interval;
    if (activeRequest && activeRequest.status === 'PENDING') {
      interval = setInterval(async () => {
        try {
          const res = await fetch('http://localhost:5000/api/requests/pending');
          const data = await res.json();
          if (data.success && data.data) {
            const found = data.data.find(r => r.id === activeRequest.id);
            if (!found) {
              setActiveRequest(prev => ({ ...prev, status: 'ACCEPTED' }));
            }
          }
        } catch (err) {
          console.error(err);
        }
      }, 3000);
    }
    return () => clearInterval(interval);
  }, [activeRequest]);

  return (
    <div className="min-h-screen bg-slate-950 text-white flex flex-col">
      <Navbar />
      
      <div className="max-w-4xl w-full mx-auto p-6 space-y-6">
        {error && (
          <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-4 rounded-xl text-sm font-medium">
            {error}
          </div>
        )}

        {!activeRequest ? (
          <div className="bg-slate-900 border border-slate-800 rounded-2xl shadow-xl p-8 space-y-6">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-white">Book Your Safe Escort</h2>
              <p className="text-slate-400 text-sm mt-1">
                Enter your locations to broadcast your route to verified volunteers nearby.
              </p>
            </div>

            <form onSubmit={handleRequestEscort} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
                  Pickup Location
                </label>
                <input
                  type="text"
                  required
                  value={pickup}
                  onChange={(e) => setPickup(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
                  Dropoff Destination
                </label>
                <input
                  type="text"
                  required
                  value={dropoff}
                  onChange={(e) => setDropoff(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-blue-500"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-4 px-6 rounded-xl shadow-lg shadow-blue-600/25 transition-all text-sm tracking-wide disabled:opacity-50 mt-2"
              >
                {loading ? 'Broadcasting Request...' : 'Find Volunteer Escort'}
              </button>
            </form>
          </div>
        ) : (
          <div className="space-y-4">
            <div className={`border p-4 rounded-2xl flex justify-between items-center transition-colors ${
              activeRequest.status === 'ACCEPTED' 
                ? 'bg-green-500/10 border-green-500/25 text-green-300' 
                : 'bg-blue-500/10 border-blue-500/25 text-blue-300'
            }`}>
              <div>
                <p className="font-bold text-sm">
                  {activeRequest.status === 'ACCEPTED' 
                    ? 'Volunteer Assigned! Live Tracking Active...' 
                    : 'Broadcasting: Searching for Volunteer...'}
                </p>
                <p className="text-xs opacity-75 mt-0.5 font-mono">Route: {pickup} ➔ {dropoff}</p>
              </div>
              <span className={`text-xs font-bold px-3 py-1 rounded-full text-white tracking-wider animate-pulse ${
                activeRequest.status === 'ACCEPTED' ? 'bg-green-600' : 'bg-blue-600'
              }`}>
                {activeRequest.status}
              </span>
            </div>

            <LiveMap requestId={activeRequest.id} />
          </div>
        )}
      </div>
    </div>
  );
};

export default Matchmaking;