import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import interviewService from '../services/interviewService';
import { History, Award, Calendar, Layers, Clock, AlertCircle } from 'lucide-react';
import Spinner from '../components/Spinner';

const HistoryPage = () => {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const data = await interviewService.getHistory();
        setHistory(data);
      } catch (err) {
        console.error('Failed to load history', err);
        setError('Unable to load mock interview history.');
      } finally {
        setLoading(false);
      }
    };

    fetchHistory();
  }, []);

  const getDifficultyBadge = (difficulty) => {
    switch (difficulty?.toUpperCase()) {
      case 'EASY':
        return <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-brand-success/15 border border-brand-success/30 text-brand-success uppercase">Easy</span>;
      case 'MEDIUM':
        return <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-brand-warning/15 border border-brand-warning/30 text-brand-warning uppercase">Medium</span>;
      case 'HARD':
        return <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-brand-error/15 border border-brand-error/30 text-brand-error uppercase">Hard</span>;
      default:
        return <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-brand-card border border-brand-border text-brand-textMuted uppercase">{difficulty}</span>;
    }
  };

  const getScoreColor = (score) => {
    if (score >= 70) return 'text-brand-success';
    if (score >= 50) return 'text-brand-warning';
    return 'text-brand-error';
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return 'N/A';
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  if (loading) {
    return (
      <div className="py-20 flex flex-col items-center justify-center gap-4" id="history-loading">
        <Spinner size="lg" />
        <span className="text-brand-textMuted text-sm animate-pulse">Loading mock history...</span>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-8" id="history-page">
      <header className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-white flex items-center gap-2">
          <History className="w-8 h-8 text-brand-primary" /> Mock Interview Logs
        </h1>
        <p className="text-brand-textMuted text-sm mt-1">Review your past performance grades and placement diagnoses.</p>
      </header>

      {error && (
        <div className="mb-6 p-4 rounded-xl bg-brand-error/10 border border-brand-error/30 text-brand-error text-sm">
          {error}
        </div>
      )}

      {history.length === 0 ? (
        <div className="glass-panel p-12 text-center rounded-2xl border border-brand-border">
          <AlertCircle className="w-12 h-12 text-brand-primary/40 mx-auto mb-4" />
          <h3 className="text-lg font-bold mb-2">No Mock Logs Found</h3>
          <p className="text-brand-textMuted text-sm max-w-sm mx-auto mb-6">
            You haven't completed any simulated interviews yet. Start your first session to record scores.
          </p>
          <Link to="/interview" className="px-5 py-2.5 bg-gradient-to-r from-brand-primary to-brand-secondary text-white font-medium rounded-lg hover:opacity-90 transition-all inline-block text-sm">
            Launch Mock Session
          </Link>
        </div>
      ) : (
        <div className="glass-panel rounded-2xl border border-brand-border overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-brand-border bg-brand-card/45 text-xs font-semibold uppercase tracking-wider text-brand-textMuted">
                  <th className="px-6 py-4">Job Role / Level</th>
                  <th className="px-6 py-4">Difficulty</th>
                  <th className="px-6 py-4">Duration</th>
                  <th className="px-6 py-4">Total Questions</th>
                  <th className="px-6 py-4">Date</th>
                  <th className="px-6 py-4">AI Score</th>
                  <th className="px-6 py-4 text-right">Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-brand-border/60 text-sm text-brand-textMuted">
                {history.map((row) => (
                  <tr key={row.id} className="hover:bg-brand-card/25 transition-colors">
                    <td className="px-6 py-4 text-brand-text">
                      <div className="font-bold">{row.jobRole}</div>
                      <div className="text-xs text-brand-textMuted mt-0.5 flex items-center gap-1">
                        <Layers className="w-3.5 h-3.5 text-brand-secondary" /> {row.experienceLevel} Level
                      </div>
                    </td>
                    <td className="px-6 py-4">{getDifficultyBadge(row.difficulty)}</td>
                    <td className="px-6 py-4">
                      <span className="flex items-center gap-1">
                        <Clock className="w-4 h-4 text-brand-textMuted" /> {row.durationMinutes || 0} min
                      </span>
                    </td>
                    <td className="px-6 py-4">{row.questionCount} Questions</td>
                    <td className="px-6 py-4">
                      <span className="flex items-center gap-1.5">
                        <Calendar className="w-4 h-4 text-brand-textMuted" /> {formatDate(row.startedAt)}
                      </span>
                    </td>
                    <td className="px-6 py-4 font-bold text-base">
                      <span className={`flex items-center gap-1 ${getScoreColor(row.totalScore)}`}>
                        <Award className="w-4 h-4" /> {row.totalScore}%
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button 
                        disabled
                        className="px-3.5 py-1.5 rounded-lg border border-brand-border bg-brand-card opacity-50 text-brand-textMuted text-xs font-semibold cursor-not-allowed inline-block animate-pulse"
                      >
                        Graded
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default HistoryPage;
