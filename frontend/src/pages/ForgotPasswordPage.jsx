import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import authService from '../services/authService';
import { Mail, CheckCircle2, ShieldAlert, KeyRound, Cpu } from 'lucide-react';
import Spinner from '../components/Spinner';

const ForgotPasswordPage = () => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');
  const [fieldError, setFieldError] = useState('');

  const handleForgotPassword = async (e) => {
    e.preventDefault();
    setError('');
    setFieldError('');

    if (!email) {
      setFieldError('Email is required');
      return;
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      setFieldError('Invalid email address');
      return;
    }

    setLoading(true);
    try {
      await authService.forgotPassword({ email });
      setSuccess(true);
    } catch (err) {
      console.error(err);
      const msg = err.response?.data?.error || 'Failed to send recovery instructions. Check your email address.';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-brand-bg flex items-center justify-center px-6 relative overflow-hidden" id="forgot-password-page">
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-brand-primary/10 rounded-full blur-[100px] pointer-events-none -z-10 animate-pulse-slow"></div>

      <div className="w-full max-w-md glass-panel p-8 rounded-2xl border border-brand-border shadow-glass">
        {/* Logo */}
        <div className="flex flex-col items-center mb-8">
          <div className="w-12 h-12 rounded-xl bg-brand-primary/10 border border-brand-primary/30 flex items-center justify-center text-brand-primary mb-3">
            <Cpu className="w-6 h-6 animate-pulse-slow" />
          </div>
          <h2 className="text-2xl font-bold tracking-wider bg-gradient-to-r from-brand-primary to-brand-secondary bg-clip-text text-transparent">
            PASSWORD RECOVERY
          </h2>
          <p className="text-brand-textMuted text-xs mt-1.5">Reset your placement platform password</p>
        </div>

        {success ? (
          <div className="text-center space-y-4">
            <div className="w-12 h-12 rounded-full bg-brand-success/10 border border-brand-success/30 flex items-center justify-center text-brand-success mx-auto">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold">Instructions Sent!</h3>
            <p className="text-brand-textMuted text-sm">
              We have printed the reset instructions to the **Spring Boot console log**. Open the backend terminal, copy the generated recovery token, and use it to complete the password update.
            </p>
            <div className="pt-4">
              <Link to="/reset-password" className="px-6 py-2.5 rounded-lg bg-gradient-to-r from-brand-primary to-brand-secondary text-white font-medium hover:opacity-90 transition-all inline-block text-sm">
                Enter Reset Token
              </Link>
            </div>
          </div>
        ) : (
          <form onSubmit={handleForgotPassword} className="space-y-5">
            {error && (
              <div className="flex items-start gap-2.5 p-3 rounded-lg bg-brand-error/10 border border-brand-error/30 text-brand-error text-xs">
                <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-brand-textMuted uppercase tracking-wider block">
                Email Address
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-brand-textMuted">
                  <Mail className="w-4 h-4" />
                </span>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className={`w-full bg-brand-bg/50 border ${fieldError ? 'border-brand-error' : 'border-brand-border'} hover:border-brand-primary/40 focus:border-brand-primary rounded-lg pl-10 pr-4 py-2.5 text-sm text-brand-text placeholder-brand-textMuted/40 outline-none transition-all`}
                />
              </div>
              {fieldError && <p className="text-brand-error text-xs">{fieldError}</p>}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 rounded-lg bg-gradient-to-r from-brand-primary to-brand-secondary text-white font-medium hover:opacity-90 transition-all shadow-lg shadow-brand-primary/10 flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {loading ? (
                <Spinner size="sm" />
              ) : (
                <>
                  <KeyRound className="w-4 h-4" /> Generate Token
                </>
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

export default ForgotPasswordPage;
