import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Terminal, Brain, FileText, History, Cpu, LogOut, Users } from 'lucide-react';

const Navbar = () => {
  const { logout, user } = useAuth();

  return (
    <nav className="glass-panel sticky top-0 z-50 px-6 py-4 flex justify-between items-center border-b border-brand-border" id="app-navbar">
      <Link to="/" className="flex items-center gap-2">
        <Cpu className="text-brand-primary w-8 h-8 animate-pulse-slow" />
        <span className="text-xl font-bold tracking-wider bg-gradient-to-r from-brand-primary to-brand-secondary bg-clip-text text-transparent">
          INTERVIEW.AI
        </span>
      </Link>
      <div className="hidden md:flex items-center gap-6 text-sm font-medium text-brand-textMuted">
        <Link to="/" className="flex items-center gap-1.5 hover:text-brand-text transition-colors duration-200">
          <Brain className="w-4 h-4 text-brand-primary" /> Dashboard
        </Link>
        <Link to="/resume" className="flex items-center gap-1.5 hover:text-brand-text transition-colors duration-200">
          <FileText className="w-4 h-4 text-brand-secondary" /> ATS Resume
        </Link>
        <Link to="/interview" className="flex items-center gap-1.5 hover:text-brand-text transition-colors duration-200">
          <Terminal className="w-4 h-4 text-brand-success" /> Simulator
        </Link>
        <Link to="/history" className="flex items-center gap-1.5 hover:text-brand-text transition-colors duration-200">
          <History className="w-4 h-4 text-brand-warning" /> History
        </Link>
        {user && user.role === 'ROLE_ADMIN' && (
          <Link to="/admin" className="flex items-center gap-1.5 hover:text-brand-text transition-colors duration-200" id="admin-navbar-link">
            <Users className="w-4 h-4 text-brand-primary" /> Admin Portal
          </Link>
        )}
      </div>
      <div className="flex items-center gap-4">
        <Link to="/profile" className="text-xs font-semibold uppercase tracking-wider text-brand-primary border border-brand-primary/30 px-3 py-1.5 rounded-full bg-brand-primary/10 hover:border-brand-primary/60 transition-all" id="profile-badge-link">
          {user ? `${user.firstName} ${user.lastName || ''}` : 'Demo Account'}
        </Link>
        <button
          onClick={logout}
          className="p-2 rounded-lg bg-brand-card hover:bg-brand-border border border-brand-border text-brand-textMuted hover:text-brand-error transition-all"
          title="Sign Out"
          id="logout-button"
        >
          <LogOut className="w-4 h-4" />
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
