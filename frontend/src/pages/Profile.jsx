import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';

const Profile = ({ userId }) => {
  const [profile, setProfile] = useState({
    name: '',
    email: '',
    phone: '',
    role: 'USER',
    isVerified: false
  });
  const [emergencyContact, setEmergencyContact] = useState({ name: '', phone: '', email: '' });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState(null);

  useEffect(() => {
    fetchUserData();
  }, [userId]);

  const fetchUserData = async () => {
    try {
      const res = await fetch(`http://localhost:5000/api/users/${userId}`);
      const data = await res.json();
      if (data.success) {
        setProfile(data.user);
        if (data.emergencyContact) {
          setEmergencyContact(data.emergencyContact);
        }
      }
    } catch (err) {
      console.error("Error fetching profile:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage(null);

    try {
      const res = await fetch(`http://localhost:5000/api/users/${userId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          phone: profile.phone,
          emergencyContact
        })
      });
      const result = await res.json();
      if (!result.success) throw new Error(result.message);
      setMessage("Profile and emergency details updated successfully!");
    } catch (err) {
      setMessage("Error updating profile. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="min-h-screen bg-slate-950 flex items-center justify-center text-slate-400">Loading Profile...</div>;
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white flex flex-col">
      <Navbar />

      <div className="flex-1 flex flex-col items-center p-6">
        <div className="max-w-2xl w-full space-y-6">

          {message && (
            <div className="bg-blue-500/10 border border-blue-500/20 text-blue-300 p-4 rounded-xl text-xs font-medium">
              {message}
            </div>
          )}

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 space-y-6 shadow-xl">
            <div className="flex items-center gap-4 border-b border-slate-800 pb-6">
              <div className="h-16 w-16 bg-blue-600/20 border border-blue-500/30 rounded-2xl flex items-center justify-center text-blue-400 text-2xl font-black">
                {profile.name ? profile.name[0].toUpperCase() : 'U'}
              </div>
              <div>
                <h2 className="text-xl font-bold text-white">{profile.name || 'SafeWalk User'}</h2>
                <p className="text-xs text-slate-400 font-mono mt-0.5">{profile.email}</p>
                <div className="flex items-center gap-2 mt-2">
                  <span className="bg-blue-500/10 text-blue-400 border border-blue-500/20 text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase">
                    {profile.role}
                  </span>
                  {profile.role === 'VOLUNTEER' && (
                    <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase ${
                      profile.isVerified ? 'bg-green-500/10 text-green-400 border border-green-500/20' : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                    }`}>
                      {profile.isVerified ? 'Verified Escort' : 'Verification Pending'}
                    </span>
                  )}
                </div>
              </div>
            </div>

            <form onSubmit={handleUpdateProfile} className="space-y-6">
              <div className="space-y-4">
                <h3 className="text-sm font-bold text-slate-300 uppercase tracking-wider">Personal Contact</h3>
                <div>
                  <label className="block text-xs font-medium text-slate-400 mb-1">Phone Number</label>
                  <input
                    type="tel"
                    value={profile.phone || ''}
                    onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                    placeholder="+91 98765 43210"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              <div className="space-y-4 border-t border-slate-800 pt-6">
                <div>
                  <h3 className="text-sm font-bold text-red-400 uppercase tracking-wider">Emergency Contact (SOS Alert Target)</h3>
                  <p className="text-xs text-slate-500 mt-0.5">This person will receive email notifications if you trigger a panic alert.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-400 mb-1">Contact Name</label>
                    <input
                      type="text"
                      value={emergencyContact.name || ''}
                      onChange={(e) => setEmergencyContact({ ...emergencyContact, name: e.target.value })}
                      placeholder="Parent / Guardian Name"
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-red-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-400 mb-1">Contact Phone</label>
                    <input
                      type="tel"
                      value={emergencyContact.phone || ''}
                      onChange={(e) => setEmergencyContact({ ...emergencyContact, phone: e.target.value })}
                      placeholder="+91 98765 43210"
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-red-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-400 mb-1">Emergency Email (For Nodemailer Alerts)</label>
                  <input
                    type="email"
                    value={emergencyContact.email || ''}
                    onChange={(e) => setEmergencyContact({ ...emergencyContact, email: e.target.value })}
                    placeholder="guardian@example.com"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-red-500"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={saving}
                className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-3.5 px-6 rounded-xl shadow-lg shadow-blue-600/25 transition-all text-sm tracking-wide disabled:opacity-50"
              >
                {saving ? 'Saving Profile...' : 'Save Changes'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;