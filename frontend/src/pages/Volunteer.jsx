import React, { useEffect, useState } from 'react';
import { socket, joinActiveRequest } from '../services/socket';
import Navbar from '../components/Navbar';

const Volunteer = ({ userId }) => {
  const [pendingRequests, setPendingRequests] = useState([]);
  const [activeEscort, setActiveEscort] = useState(null);
  const [isSharing, setIsSharing] = useState(false);
  const [location, setLocation] = useState(null);
  const [error, setError] = useState(null);

  const fetchPendingRequests = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/requests/pending');
      const result = await response.json();
      if (result.success && Array.isArray(result.data)) {
        setPendingRequests(result.data);
      }
    } catch (err) {
      console.error("Failed to fetch pending requests:", err);
    }
  };

  useEffect(() => {
    if (!activeEscort) {
      fetchPendingRequests();
      const interval = setInterval(fetchPendingRequests, 3000);
      return () => clearInterval(interval);
    }
  }, [activeEscort]);

  const handleAcceptRequest = async (requestId) => {
    setError(null);
    try {
      const response = await fetch(`http://localhost:5000/api/requests/${requestId}/accept`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ volunteerId: userId })
      });
      const result = await response.json();
      if (!result.success) throw new Error(result.message);

      setActiveEscort(result.data);
      setIsSharing(true);
      joinActiveRequest(requestId);
    } catch (err) {
      setError(err.message);
    }
  };

  useEffect(() => {
    let watchId;
    if (isSharing && activeEscort) {
      if ("geolocation" in navigator) {
        watchId = navigator.geolocation.watchPosition(
          (position) => {
            setError(null);
            const { latitude, longitude } = position.coords;
            setLocation({ lat: latitude, lng: longitude });

            socket.emit('location_ping', {
              requestId: activeEscort.id,
              lat: latitude,
              lng: longitude
            });
          },
          (err) => {
            console.error(err);
            setError("Ensure location permissions are granted.");
          },
          { enableHighAccuracy: true, maximumAge: 0, timeout: 5000 }
        );
      } else {
        setError("Geolocation is not supported by your browser.");
      }
    }
    return () => {
      if (watchId) navigator.geolocation.clearWatch(watchId);
    };
  }, [isSharing, activeEscort]);

  return (
    <div className="min-h-screen bg-slate-950 text-white flex flex-col">
      <Navbar />

      <div className="flex-1 flex items-center justify-center p-4">
        <div className="max-w-xl w-full bg-slate-900 border border-slate-800 rounded-2xl p-8 shadow-2xl space-y-6">
          
          <div className="text-center">
            <h1 className="text-3xl font-bold tracking-tight">Volunteer Hub</h1>
            <p className="text-slate-400 mt-1 text-sm">Accept nearby passenger escort requests.</p>
          </div>

          {error && <p className="text-red-400 text-sm text-center bg-red-500/10 p-3 rounded-xl border border-red-500/20">{error}</p>}

          {!activeEscort ? (
            <div className="space-y-4">
              <div className="flex justify-between items-center border-b border-slate-800 pb-3">
                <h2 className="text-sm font-semibold text-slate-300 uppercase tracking-wider">
                  Available Requests ({pendingRequests.length})
                </h2>
                <button
                  onClick={fetchPendingRequests}
                  className="bg-slate-800 hover:bg-slate-700 text-xs font-medium px-3 py-1.5 rounded-lg transition-colors text-slate-300 border border-slate-700"
                >
                  🔄 Refresh
                </button>
              </div>
              
              {pendingRequests.length === 0 ? (
                <div className="text-center py-12 text-slate-500 space-y-2">
                  <p className="text-sm">No pending requests nearby.</p>
                  <p className="text-xs">New passenger requests will appear here automatically.</p>
                </div>
              ) : (
                <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
                  {pendingRequests.map((req) => (
                    <div key={req.id} className="bg-slate-950 p-4 rounded-xl border border-slate-800 flex justify-between items-center">
                      <div>
                        <p className="text-xs font-mono text-slate-400">ID: {req.id.slice(0, 8)}...</p>
                        <p className="text-xs font-medium text-slate-200 mt-1">
                          📍 Start: {req.startLat.toFixed(3)}, {req.startLng.toFixed(3)}
                        </p>
                      </div>
                      <button
                        onClick={() => handleAcceptRequest(req.id)}
                        className="bg-green-600 hover:bg-green-500 text-white text-xs font-bold px-4 py-2 rounded-xl transition-colors shadow-lg shadow-green-600/20"
                      >
                        Accept Walk
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <div className="space-y-6 text-center">
              <div className="p-6 bg-slate-950 rounded-xl border border-slate-800 space-y-3">
                <span className="flex h-4 w-4 relative mx-auto">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-4 w-4 bg-green-500"></span>
                </span>
                <p className="text-green-400 font-bold text-lg">Active Escort in Progress</p>
                <p className="text-xs text-slate-400 font-mono">Connected to Request: {activeEscort.id.slice(0, 12)}...</p>
                {location && (
                  <p className="text-xs text-slate-500 font-mono">
                    Current GPS: {location.lat.toFixed(5)}, {location.lng.toFixed(5)}
                  </p>
                )}
              </div>

              <button
                onClick={() => { setActiveEscort(null); setIsSharing(false); }}
                className="w-full bg-red-600 hover:bg-red-500 text-white font-bold py-3.5 px-4 rounded-xl transition-colors text-sm shadow-lg shadow-red-600/20"
              >
                Complete / End Escort
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default Volunteer;