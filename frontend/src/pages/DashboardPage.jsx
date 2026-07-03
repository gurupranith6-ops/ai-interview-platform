import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import interviewService from '../services/interviewService';
import { useAuth } from '../contexts/AuthContext';
import { 
  Trophy, 
  BrainCircuit, 
  Smile, 
  Play, 
  FileText, 
  Sparkles, 
  ArrowRight,
  TrendingUp,
  Cpu
} from 'lucide-react';
import Spinner from '../components/Spinner';

const DashboardPage = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const data = await interviewService.getStats();
        setStats(data);
      } catch (err) {
        console.error('Failed to load stats', err);
        setError('Unable to load placement analytics. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (loading) {
    return (
      <div className="py-20 flex flex-col items-center justify-center gap-4" id="dashboard-loading">
        <Spinner size="lg" />
        <span className="text-brand-textMuted text-sm animate-pulse">Loading placement analytics...</span>
      </div>
    );
  }

  // Format scores to a percentage or standard format (e.g. 7.5/10)
  const formatScore = (val) => (val * 10).toFixed(0) + '%';
  const formatConfidence = (val) => val.toFixed(0) + '%';

  return (
    <div className="max-w-7xl mx-auto px-6 py-8 animate-fade-in" id="dashboard-page">
      {/* Header Banner */}
      <div className="glass-panel p-8 rounded-2xl border border-brand-border relative overflow-hidden mb-8">
        <div className="absolute top-1/2 right-10 -translate-y-1/2 w-[250px] h-[250px] bg-brand-primary/10 rounded-full blur-[80px] pointer-events-none -z-10 animate-pulse-slow"></div>
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-brand-primary/30 bg-brand-primary/10 text-brand-primary text-xs font-semibold uppercase tracking-wider mb-3">
              <Sparkles className="w-3.5 h-3.5" /> Placement Readiness Engine
            </span>
            <h1 className="text-3xl font-bold tracking-tight text-white mb-2">
              Welcome back, {user?.firstName}!
            </h1>
            <p className="text-brand-textMuted text-sm max-w-xl">
              Track your mock interview metrics, parse resumes for missing skills, and practice with simulated interviews tailored for your placements.
            </p>
          </div>
          <div className="flex gap-4 shrink-0 w-full md:w-auto">
            <Link 
              to="/interview" 
              className="flex-1 md:flex-initial px-5 py-3 rounded-lg bg-gradient-to-r from-brand-primary to-brand-secondary text-white font-medium hover:opacity-90 transition-all shadow-lg shadow-brand-primary/10 flex items-center justify-center gap-2 text-sm"
            >
              <Play className="w-4 h-4 fill-white" /> Start Practice
            </Link>
            <Link 
              to="/resume" 
              className="flex-1 md:flex-initial px-5 py-3 rounded-lg border border-brand-border bg-brand-card/50 hover:bg-brand-card text-brand-text font-medium transition-all flex items-center justify-center gap-2 text-sm"
            >
              <FileText className="w-4 h-4 text-brand-secondary" /> Scan Resume
            </Link>
          </div>
        </div>
      </div>

      {error && (
        <div className="mb-8 p-4 rounded-xl bg-brand-error/10 border border-brand-error/30 text-brand-error text-sm">
          {error}
        </div>
      )}

      {/* Stats Cards Grid */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {/* Total Interviews */}
        <div className="glass-panel p-6 rounded-2xl flex items-center gap-5 border border-brand-border">
          <div className="w-14 h-14 rounded-2xl bg-brand-primary/10 border border-brand-primary/20 flex items-center justify-center text-brand-primary">
            <TrendingUp className="w-7 h-7" />
          </div>
          <div>
            <span className="text-brand-textMuted text-xs font-semibold uppercase tracking-wider block">Total Mock Sessions</span>
            <span className="text-3xl font-extrabold text-white mt-1 block">
              {stats?.totalInterviews || 0}
            </span>
          </div>
        </div>

        {/* Average Score */}
        <div className="glass-panel p-6 rounded-2xl flex items-center gap-5 border border-brand-border">
          <div className="w-14 h-14 rounded-2xl bg-brand-secondary/10 border border-brand-secondary/20 flex items-center justify-center text-brand-secondary">
            <Trophy className="w-7 h-7" />
          </div>
          <div>
            <span className="text-brand-textMuted text-xs font-semibold uppercase tracking-wider block">Average AI Score</span>
            <span className="text-3xl font-extrabold text-white mt-1 block">
              {stats?.totalInterviews > 0 ? formatScore(stats.averageScore) : 'N/A'}
            </span>
          </div>
        </div>

        {/* Average Confidence */}
        <div className="glass-panel p-6 rounded-2xl flex items-center gap-5 border border-brand-border">
          <div className="w-14 h-14 rounded-2xl bg-brand-success/10 border border-brand-success/20 flex items-center justify-center text-brand-success">
            <Smile className="w-7 h-7" />
          </div>
          <div>
            <span className="text-brand-textMuted text-xs font-semibold uppercase tracking-wider block">Average Confidence</span>
            <span className="text-3xl font-extrabold text-white mt-1 block">
              {stats?.totalInterviews > 0 ? formatConfidence(stats.averageConfidence) : 'N/A'}
            </span>
          </div>
        </div>
      </section>

      {/* Category Performance Analytics */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <div className="glass-panel p-6 rounded-2xl border border-brand-border lg:col-span-2">
          <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
            <BrainCircuit className="w-5 h-5 text-brand-primary" />
            Performance by Category
          </h3>

          <div className="space-y-6">
            {/* Technical */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-sm">
                <span className="font-semibold text-brand-text">Technical Skills</span>
                <span className="font-bold text-brand-primary">
                  {stats?.categoryAverages?.TECHNICAL ? (stats.categoryAverages.TECHNICAL * 10).toFixed(0) : 0}%
                </span>
              </div>
              <div className="w-full bg-brand-bg rounded-full h-3.5 border border-brand-border overflow-hidden">
                <div 
                  className="bg-gradient-to-r from-brand-primary to-brand-secondary h-full rounded-full transition-all duration-500" 
                  style={{ width: `${(stats?.categoryAverages?.TECHNICAL || 0) * 10}%` }}
                ></div>
              </div>
            </div>

            {/* Behavioral */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-sm">
                <span className="font-semibold text-brand-text">Behavioral (STAR Method)</span>
                <span className="font-bold text-brand-secondary">
                  {stats?.categoryAverages?.BEHAVIORAL ? (stats.categoryAverages.BEHAVIORAL * 10).toFixed(0) : 0}%
                </span>
              </div>
              <div className="w-full bg-brand-bg rounded-full h-3.5 border border-brand-border overflow-hidden">
                <div 
                  className="bg-gradient-to-r from-brand-secondary to-indigo-400 h-full rounded-full transition-all duration-500" 
                  style={{ width: `${(stats?.categoryAverages?.BEHAVIORAL || 0) * 10}%` }}
                ></div>
              </div>
            </div>

            {/* HR */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-sm">
                <span className="font-semibold text-brand-text">HR & Communication</span>
                <span className="font-bold text-brand-success">
                  {stats?.categoryAverages?.HR ? (stats.categoryAverages.HR * 10).toFixed(0) : 0}%
                </span>
              </div>
              <div className="w-full bg-brand-bg rounded-full h-3.5 border border-brand-border overflow-hidden">
                <div 
                  className="bg-gradient-to-r from-brand-success to-emerald-400 h-full rounded-full transition-all duration-500" 
                  style={{ width: `${(stats?.categoryAverages?.HR || 0) * 10}%` }}
                ></div>
              </div>
            </div>
          </div>
        </div>

        {/* Placement Readiness Card */}
        <div className="glass-panel p-6 rounded-2xl border border-brand-border flex flex-col justify-between">
          <div>
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <Cpu className="w-5 h-5 text-brand-warning" />
              AI Placement Report
            </h3>
            <p className="text-sm text-brand-textMuted leading-relaxed mb-4">
              {stats?.totalInterviews > 0 ? (
                stats.averageScore >= 7.0 ? (
                  "Excellent performance! Your mock score is above 70%, which is competitive for top-tier placements. Keep refining your Java backend garbage collection and systems design explanations."
                ) : (
                  "Good start, but there is room for improvement. Focus on strengthening your technical explanations by detailing specific framework implementations and transacting properties."
                )
              ) : (
                "You have not taken any mock interviews yet. Take your first simulated mock session to receive a complete AI diagnosis and category analytics report."
              )}
            </p>
          </div>
          <Link 
            to="/history" 
            className="flex items-center justify-between p-3 rounded-xl bg-brand-card/50 hover:bg-brand-card border border-brand-border text-sm text-brand-text transition-all group"
          >
            <span>View historical logs</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default DashboardPage;
