import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import authService from '../services/authService';
import { CheckCircle2, ShieldAlert, Lock, Hash, Cpu } from 'lucide-react';
import Spinner from '../components/Spinner';

const ResetPasswordPage = () => {
  const [searchParams] = useSearchParams();
  const [token, setToken] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const tokenParam = searchParams.get('token');
    if (tokenParam) {
      setToken(tokenParam);
    }
  }, [searchParams]);

  const validate = () => {
    const tempErrors = {};
    if (!token) {
      tempErrors.token = 'Token is required';
    }
    if (!newPassword) {
      tempErrors.newPassword = 'New password is required';
    } else if (newPassword.length < 6) {
      tempErrors.newPassword = 'Password must be at least 6 characters';
    }
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();
    setError('');
    if (!validate()) return;

    setLoading(true);
    try {
      await authService.resetPassword({ token, newPassword });
      setSuccess(true);
    } catch (err) {
      console.error(err);
      const msg = err.response?.data?.error || 'Reset failed. Token might be expired or invalid.';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-brand-bg flex items-center justify-center px-6 relative overflow-hidden" id="reset-password-page">
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-brand-primary/10 rounded-full blur-[100px] pointer-events-none -z-10 animate-pulse-slow"></div>

      <div className="w-full max-w-md glass-panel p-8 rounded-2xl border border-brand-border shadow-glass">
        {/* Logo */}
        <div className="flex flex-col items-center mb-8">
          <div className="w-12 h-12 rounded-xl bg-brand-primary/10 border border-brand-primary/30 flex items-center justify-center text-brand-primary mb-3">
            <Cpu className="w-6 h-6 animate-pulse-slow" />
          </div>
          <h2 className="text-2xl font-bold tracking-wider bg-gradient-to-r from-brand-primary to-brand-secondary bg-clip-text text-transparent">
            RESET PASSWORD
          </h2>
          <p className="text-brand-textMuted text-xs mt-1.5">Enter token to set your new password</p>
        </div>

        {success ? (
          <div className="text-center space-y-4">
            <div className="w-12 h-12 rounded-full bg-brand-success/10 border border-brand-success/30 flex items-center justify-center text-brand-success mx-auto">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold">Password Reset Successful!</h3>
            <p className="text-brand-textMuted text-sm">
              Your password has been changed. You can now use your new credentials to log in.
            </p>
            <div className="pt-4">
              <Link to="/login" className="px-6 py-2.5 rounded-lg bg-gradient-to-r from-brand-primary to-brand-secondary text-white font-medium hover:opacity-90 transition-all inline-block text-sm">
                Login Now
              </Link>
            </div>
          </div>
        ) : (
          <form onSubmit={handleResetPassword} className="space-y-4">
            {error && (
              <div className="flex items-start gap-2.5 p-3 rounded-lg bg-brand-error/10 border border-brand-error/30 text-brand-error text-xs">
                <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            {/* Token */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-brand-textMuted uppercase tracking-wider block">
                Reset Token
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-brand-textMuted">
                  <Hash className="w-4 h-4" />
                </span>
                <input
                  type="text"
                  value={token}
                  onChange={(e) => setToken(e.target.value)}
                  placeholder="Paste UUID token from logs"
                  className={`w-full bg-brand-bg/50 border ${errors.token ? 'border-brand-error' : 'border-brand-border'} hover:border-brand-primary/40 focus:border-brand-primary rounded-lg pl-10 pr-4 py-2.5 text-sm text-brand-text placeholder-brand-textMuted/40 outline-none transition-all`}
                />
              </div>
              {errors.token && <p className="text-brand-error text-xs">{errors.token}</p>}
            </div>

            {/* Password */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-brand-textMuted uppercase tracking-wider block">
                New Password
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-brand-textMuted">
                  <Lock className="w-4 h-4" />
                </span>
                <input
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="••••••••"
                  className={`w-full bg-brand-bg/50 border ${errors.newPassword ? 'border-brand-error' : 'border-brand-border'} hover:border-brand-primary/40 focus:border-brand-primary rounded-lg pl-10 pr-4 py-2.5 text-sm text-brand-text placeholder-brand-textMuted/40 outline-none transition-all`}
                />
              </div>
              {errors.newPassword && <p className="text-brand-error text-xs">{errors.newPassword}</p>}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 rounded-lg bg-gradient-to-r from-brand-primary to-brand-secondary text-white font-medium hover:opacity-90 transition-all shadow-lg shadow-brand-primary/10 flex items-center justify-center gap-2 mt-4 disabled:opacity-50"
            >
              {loading ? (
                <Spinner size="sm" />
              ) : (
                'Reset Password'
              )}
            </button>
          </form>
        )}

        <div className="mt-8 text-center text-xs text-brand-textMuted">
          Back to{' '}
          <Link to="/login" className="text-brand-primary font-semibold hover:underline">
            Login
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ResetPasswordPage;
