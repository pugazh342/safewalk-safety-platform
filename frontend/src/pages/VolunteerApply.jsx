import React, { useState } from 'react';
import Navbar from '../components/Navbar';

const VolunteerApply = ({ userId }) => {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [idProof, setIdProof] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    try {
      const response = await fetch('http://localhost:5000/api/volunteers/apply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId, fullName, phone, idProof })
      });
      const result = await response.json();
      if (!result.success) throw new Error(result.message);

      setSubmitted(true);
    } catch (err) {
      setError(err.message || "Failed to submit application.");
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white flex flex-col">
      <Navbar />

      <div className="flex-1 flex items-center justify-center p-6">
        <div className="max-w-md w-full bg-slate-900 border border-slate-800 rounded-2xl p-8 space-y-6 shadow-xl">
          
          <div>
            <h1 className="text-2xl font-black tracking-tight text-white">Volunteer Application</h1>
            <p className="text-slate-400 text-sm mt-1">
              Join our community safety network. Submit your details for administrative review.
            </p>
          </div>

          {error && (
            <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-3 rounded-xl text-xs">
              {error}
            </div>
          )}

          {!submitted ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1">
                  Full Legal Name
                </label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-blue-500"
                  placeholder="Enter your full name"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1">
                  Phone Number
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-blue-500"
                  placeholder="+91 98765 43210"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1">
                  Government ID / License Reference
                </label>
                <input
                  type="text"
                  required
                  value={idProof}
                  onChange={(e) => setIdProof(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-blue-500"
                  placeholder="Aadhaar, Passport, or License ID"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-3.5 px-6 rounded-xl shadow-lg shadow-blue-600/25 transition-all text-sm mt-2"
              >
                Submit Application for Review
              </button>
            </form>
          ) : (
            <div className="bg-amber-500/10 border border-amber-500/20 p-6 rounded-xl text-center space-y-3">
              <span className="text-3xl">⏳</span>
              <h2 className="text-lg font-bold text-amber-400">Application Under Review</h2>
              <p className="text-xs text-slate-400 leading-relaxed">
                Your credentials have been submitted to the SafeWalk administration team. Once verified, your volunteer dashboard will unlock automatically.
              </p>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default VolunteerApply;