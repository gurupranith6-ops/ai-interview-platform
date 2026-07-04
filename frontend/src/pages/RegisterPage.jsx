import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { ShieldAlert, UserPlus, Mail, Lock, User, Cpu } from 'lucide-react';
import Spinner from '../components/Spinner';

const RegisterPage = () => {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const { register, isAuthenticated, loading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/');
    }
  }, [isAuthenticated, navigate]);

  const validate = () => {
    const tempErrors = {};
    if (!firstName) {
      tempErrors.firstName = 'First name is required';
    }
    if (!email) {
      tempErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      tempErrors.email = 'Invalid email address';
    }
    if (!password) {
      tempErrors.password = 'Password is required';
    } else if (password.length < 6) {
      tempErrors.password = 'Password must be at least 6 characters';
    }
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError('');
    if (!validate()) return;

    try {
      await register({ firstName, lastName, email, password });
      navigate('/login', { state: { message: 'Registration successful! Please log in to your account.' } });
    } catch (err) {
      console.error(err);
      const msg = err.response?.data?.error || 
                  err.response?.data?.password || 
                  err.response?.data?.email || 
                  err.response?.data?.firstName || 
                  'Registration failed. Please check inputs.';
      setSubmitError(msg);
    }
  };

  return (
    <div className="min-h-screen bg-brand-bg flex items-center justify-center px-6 relative overflow-hidden" id="register-page">
      {/* Background glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-brand-primary/10 rounded-full blur-[100px] pointer-events-none -z-10 animate-pulse-slow"></div>

      <div className="w-full max-w-md glass-panel p-8 rounded-2xl border border-brand-border shadow-glass my-8">
        {/* Logo */}
        <div className="flex flex-col items-center mb-8">
          <div className="w-12 h-12 rounded-xl bg-brand-primary/10 border border-brand-primary/30 flex items-center justify-center text-brand-primary mb-3">
            <Cpu className="w-6 h-6 animate-pulse-slow" />
          </div>
          <h2 className="text-2xl font-bold tracking-wider bg-gradient-to-r from-brand-primary to-brand-secondary bg-clip-text text-transparent">
            CREATE ACCOUNT
          </h2>
          <p className="text-brand-textMuted text-xs mt-1.5">Sign up to begin your placement preparations</p>
        </div>

        {submitError && (
          <div className="mb-6 flex items-start gap-2.5 p-3 rounded-lg bg-brand-error/10 border border-brand-error/30 text-brand-error text-xs">
            <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{submitError}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Names */}
          <div className="grid grid-cols-2 gap-4">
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
                  placeholder="John"
                  className={`w-full bg-brand-bg/50 border ${errors.firstName ? 'border-brand-error' : 'border-brand-border'} hover:border-brand-primary/40 focus:border-brand-primary rounded-lg pl-10 pr-4 py-2.5 text-sm text-brand-text placeholder-brand-textMuted/40 outline-none transition-all`}
                />
              </div>
              {errors.firstName && <p className="text-brand-error text-xs">{errors.firstName}</p>}
            </div>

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
                  placeholder="Doe"
                  className="w-full bg-brand-bg/50 border border-brand-border hover:border-brand-primary/40 focus:border-brand-primary rounded-lg pl-10 pr-4 py-2.5 text-sm text-brand-text placeholder-brand-textMuted/40 outline-none transition-all"
                />
              </div>
            </div>
          </div>

          {/* Email */}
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
                className={`w-full bg-brand-bg/50 border ${errors.email ? 'border-brand-error' : 'border-brand-border'} hover:border-brand-primary/40 focus:border-brand-primary rounded-lg pl-10 pr-4 py-2.5 text-sm text-brand-text placeholder-brand-textMuted/40 outline-none transition-all`}
              />
            </div>
            {errors.email && <p className="text-brand-error text-xs">{errors.email}</p>}
          </div>

          {/* Password */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-brand-textMuted uppercase tracking-wider block">
              Password
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-brand-textMuted">
                <Lock className="w-4 h-4" />
              </span>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className={`w-full bg-brand-bg/50 border ${errors.password ? 'border-brand-error' : 'border-brand-border'} hover:border-brand-primary/40 focus:border-brand-primary rounded-lg pl-10 pr-4 py-2.5 text-sm text-brand-text placeholder-brand-textMuted/40 outline-none transition-all`}
              />
            </div>
            {errors.password && <p className="text-brand-error text-xs">{errors.password}</p>}
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 rounded-lg bg-gradient-to-r from-brand-primary to-brand-secondary text-white font-medium hover:opacity-90 transition-all shadow-lg shadow-brand-primary/10 flex items-center justify-center gap-2 mt-4 disabled:opacity-50"
          >
            {loading ? (
              <Spinner size="sm" />
            ) : (
              <>
                <UserPlus className="w-4 h-4" /> Register
              </>
            )}
          </button>
        </form>

        <div className="mt-8 text-center text-xs text-brand-textMuted">
          Already have an account?{' '}
          <Link to="/login" className="text-brand-primary font-semibold hover:underline">
            Login Here
          </Link>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
