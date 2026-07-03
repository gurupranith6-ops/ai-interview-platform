import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import userService from '../services/userService';
import interviewService from '../services/interviewService';
import { User, Mail, Shield, CheckCircle2, AlertCircle, Save } from 'lucide-react';
import Spinner from '../components/Spinner';

const ProfilePage = () => {
  const { user, setUser } = useAuth();
  const [firstName, setFirstName] = useState(user?.firstName || '');
  const [lastName, setLastName] = useState(user?.lastName || '');
  const [stats, setStats] = useState(null);
  const [loadingStats, setLoadingStats] = useState(true);
  const [saving, setSaving] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const data = await interviewService.getStats();
        setStats(data);
      } catch (err) {
        console.error('Failed to load stats on profile page', err);
      } finally {
        setLoadingStats(false);
      }
    };

    fetchStats();
  }, []);

  const validate = () => {
    const errors = {};
    if (!firstName.trim()) {
      errors.firstName = 'First name is required';
    }
    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSuccessMsg('');
    setErrorMsg('');
    if (!validate()) return;

    setSaving(true);
    try {
      const updatedUser = await userService.updateProfile({ firstName, lastName });
      setUser(updatedUser);
      setSuccessMsg('Profile details updated successfully.');
    } catch (err) {
      console.error(err);
      const msg = err.response?.data?.firstName || err.response?.data?.error || 'Failed to update profile details.';
      setErrorMsg(msg);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-6 py-8 animate-fade-in" id="profile-page">
      <header className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-white flex items-center gap-2">
          <User className="w-8 h-8 text-brand-primary" /> Student Settings
        </h1>
        <p className="text-brand-textMuted text-sm mt-1">Manage your account profile details and placements metadata.</p>
      </header>

      {successMsg && (
        <div className="mb-6 flex items-start gap-2.5 p-3 rounded-lg bg-brand-success/10 border border-brand-success/30 text-brand-success text-xs animate-fade-in">
          <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{successMsg}</span>
        </div>
      )}

      {errorMsg && (
        <div className="mb-6 flex items-start gap-2.5 p-3 rounded-lg bg-brand-error/10 border border-brand-error/30 text-brand-error text-xs animate-fade-in">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{errorMsg}</span>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Left Side: Summary Card */}
        <div className="glass-panel p-6 rounded-2xl border border-brand-border flex flex-col items-center text-center justify-between">
          <div className="space-y-4">
            <div className="w-20 h-20 rounded-full bg-brand-primary/10 border border-brand-primary/30 flex items-center justify-center text-brand-primary text-3xl font-bold uppercase">
              {user?.firstName?.charAt(0) || 'U'}
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">
                {user?.firstName} {user?.lastName || ''}
              </h2>
              <p className="text-brand-textMuted text-xs mt-1">{user?.email}</p>
            </div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-brand-secondary/30 bg-brand-secondary/10 text-brand-secondary text-xs font-semibold uppercase tracking-wider">
              <Shield className="w-3.5 h-3.5" /> Candidate Account
            </div>
          </div>

          <div className="w-full pt-6 border-t border-brand-border/40 mt-6 space-y-4 text-left text-xs">
            <div className="flex justify-between items-center">
              <span className="text-brand-textMuted uppercase tracking-wider font-semibold">Total Interviews</span>
              <span className="text-white font-bold">{loadingStats ? '...' : (stats?.totalInterviews || 0)}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-brand-textMuted uppercase tracking-wider font-semibold">Average AI Score</span>
              <span className="text-brand-success font-bold">
                {loadingStats ? '...' : (stats?.totalInterviews > 0 ? `${(stats.averageScore * 10).toFixed(0)}%` : 'N/A')}
              </span>
            </div>
          </div>
        </div>

        {/* Right Side: Edit Form */}
        <div className="glass-panel p-6 rounded-2xl border border-brand-border md:col-span-2">
          <h3 className="text-lg font-bold mb-6">Modify Profile Info</h3>
          <form onSubmit={handleSave} className="space-y-5">
            {/* Email (Disabled) */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-brand-textMuted uppercase tracking-wider block">
                Email Address (Primary Identity)
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-brand-textMuted/40">
                  <Mail className="w-4 h-4" />
                </span>
                <input
                  type="email"
                  value={user?.email || ''}
                  disabled
                  className="w-full bg-brand-bg/25 border border-brand-border/50 rounded-lg pl-10 pr-4 py-2.5 text-sm text-brand-textMuted/50 cursor-not-allowed outline-none"
                />
              </div>
            </div>

            {/* First Name */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-brand-textMuted uppercase tracking-wider block">
                First Name
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-brand-textMuted">
                  <User className="w-4 h-4" />
                </span>
                <input
                  type="text"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  placeholder="Enter first name"
                  className={`w-full bg-brand-bg/50 border ${fieldErrors.firstName ? 'border-brand-error' : 'border-brand-border'} hover:border-brand-primary/40 focus:border-brand-primary rounded-lg pl-10 pr-4 py-2.5 text-sm text-brand-text placeholder-brand-textMuted/40 outline-none transition-all`}
                />
              </div>
              {fieldErrors.firstName && <p className="text-brand-error text-xs">{fieldErrors.firstName}</p>}
            </div>

            {/* Last Name */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-brand-textMuted uppercase tracking-wider block">
                Last Name
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-brand-textMuted">
                  <User className="w-4 h-4" />
                </span>
                <input
                  type="text"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  placeholder="Enter last name"
                  className="w-full bg-brand-bg/50 border border-brand-border hover:border-brand-primary/40 focus:border-brand-primary rounded-lg pl-10 pr-4 py-2.5 text-sm text-brand-text placeholder-brand-textMuted/40 outline-none transition-all"
                />
              </div>
            </div>

            {/* Save Button */}
            <button
              type="submit"
              disabled={saving}
              className="w-full md:w-auto px-6 py-2.5 rounded-lg bg-gradient-to-r from-brand-primary to-brand-secondary text-white font-medium hover:opacity-90 transition-all shadow-lg shadow-brand-primary/10 flex items-center justify-center gap-2 mt-4 disabled:opacity-50"
            >
              {saving ? (
                <Spinner size="sm" />
              ) : (
                <>
                  <Save className="w-4 h-4" /> Save Changes
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
