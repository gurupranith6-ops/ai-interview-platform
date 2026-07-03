import React, { useState, useEffect } from 'react';
import adminService from '../services/adminService';
import { Search, ShieldAlert, Users } from 'lucide-react';
import Spinner from '../components/Spinner';

const AdminDashboardPage = () => {
  const [candidates, setCandidates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [readinessFilter, setReadinessFilter] = useState('ALL');

  useEffect(() => {
    const fetchCandidates = async () => {
      try {
        const data = await adminService.getCandidatesList();
        setCandidates(data);
      } catch (err) {
        console.error(err);
        setError('Unauthorized access. Only placement officers with admin credentials can view this dashboard.');
      } finally {
        setLoading(false);
      }
    };

    fetchCandidates();
  }, []);

  const getReadinessBadge = (score) => {
    if (score >= 75) return { text: 'EXCELLENT', class: 'bg-brand-success/15 border-brand-success/35 text-brand-success' };
    if (score >= 50) return { text: 'AVERAGE', class: 'bg-brand-secondary/15 border-brand-secondary/35 text-brand-secondary' };
    return { text: 'NEEDS FOCUS', class: 'bg-brand-error/15 border-brand-error/35 text-brand-error' };
  };

  const getAtsColorClass = (score) => {
    if (!score) return 'text-brand-textMuted';
    if (score >= 80) return 'text-brand-success';
    if (score >= 60) return 'text-brand-secondary';
    return 'text-brand-error';
  };

  const filteredCandidates = candidates.filter(cand => {
    const nameMatch = `${cand.firstName} ${cand.lastName}`.toLowerCase().includes(searchQuery.toLowerCase()) || 
                      cand.email.toLowerCase().includes(searchQuery.toLowerCase());
    
    if (readinessFilter === 'ALL') return nameMatch;
    if (readinessFilter === 'EXCELLENT') return nameMatch && cand.placementReadinessScore >= 75;
    if (readinessFilter === 'AVERAGE') return nameMatch && cand.placementReadinessScore >= 50 && cand.placementReadinessScore < 75;
    if (readinessFilter === 'FOCUS') return nameMatch && cand.placementReadinessScore < 50;
    return nameMatch;
  });

  if (loading) {
    return (
      <div className="py-20 flex flex-col justify-center items-center gap-4">
        <Spinner size="lg" />
        <p className="text-brand-textMuted text-xs">Loading admin records...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-md mx-auto py-20 px-6 text-center">
        <ShieldAlert className="w-12 h-12 text-brand-error mx-auto mb-4" />
        <h3 className="text-lg font-bold mb-2">Access Denied</h3>
        <p className="text-brand-textMuted text-sm mb-6">{error}</p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-8 animate-fade-in" id="admin-dashboard-page">
      <header className="mb-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-white flex items-center gap-2">
            <Users className="w-8 h-8 text-brand-primary" /> Placement Analytics Portal
          </h1>
          <p className="text-brand-textMuted text-sm mt-1">
            Monitor CS student resumes, completed AI mock statistics, and aggregate placement readiness metrics.
          </p>
        </div>

        <div className="flex gap-4 shrink-0">
          <div className="glass-panel px-4 py-2 rounded-xl border border-brand-border text-center">
            <span className="text-xs font-bold text-brand-textMuted block">Total Students</span>
            <span className="text-lg font-bold text-white">{candidates.length}</span>
          </div>
          <div className="glass-panel px-4 py-2 rounded-xl border border-brand-border text-center">
            <span className="text-xs font-bold text-brand-textMuted block">Placements Ready</span>
            <span className="text-lg font-bold text-brand-success">
              {candidates.filter(c => c.placementReadinessScore >= 75).length}
            </span>
          </div>
        </div>
      </header>

      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-brand-textMuted/60 absolute left-3.5 top-3" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search candidates by name or email..."
            className="w-full bg-brand-bg/50 border border-brand-border hover:border-brand-primary/40 focus:border-brand-primary rounded-lg pl-10 pr-4 py-2 text-sm text-brand-text placeholder-brand-textMuted/40 outline-none transition-all"
          />
        </div>

        <div className="flex gap-2">
          {['ALL', 'EXCELLENT', 'AVERAGE', 'FOCUS'].map((tab) => (
            <button
              key={tab}
              onClick={() => setReadinessFilter(tab)}
              className={`px-4 py-2 rounded-lg text-xs font-semibold border transition-all ${
                readinessFilter === tab 
                  ? 'bg-brand-primary/10 border-brand-primary/30 text-brand-primary' 
                  : 'bg-brand-card/30 border-brand-border text-brand-textMuted hover:text-white'
              }`}
            >
              {tab === 'FOCUS' ? 'NEEDS FOCUS' : tab}
            </button>
          ))}
        </div>
      </div>

      <div className="glass-panel rounded-2xl border border-brand-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-brand-border bg-brand-card/20 text-xs font-bold text-brand-textMuted uppercase tracking-wider">
                <th className="px-6 py-4">Student Details</th>
                <th className="px-6 py-4">Latest Resume</th>
                <th className="px-6 py-4">ATS Grade</th>
                <th className="px-6 py-4">Mocks Counts</th>
                <th className="px-6 py-4">Mocks Avg</th>
                <th className="px-6 py-4">Readiness score</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-border/60 text-xs">
              {filteredCandidates.length === 0 ? (
                <tr>
                  <td colSpan="6" className="px-6 py-12 text-center text-brand-textMuted">
                    No matching student records found.
                  </td>
                </tr>
              ) : (
                filteredCandidates.map((cand) => {
                  const badge = getReadinessBadge(cand.placementReadinessScore);
                  return (
                    <tr key={cand.userId} className="hover:bg-brand-card/10 transition-colors">
                      <td className="px-6 py-4">
                        <div className="font-semibold text-white text-sm">
                          {cand.firstName} {cand.lastName}
                        </div>
                        <div className="text-brand-textMuted text-xs mt-0.5">{cand.email}</div>
                      </td>

                      <td className="px-6 py-4 text-brand-textMuted truncate max-w-[200px]">
                        {cand.resumeFileName}
                      </td>

                      <td className="px-6 py-4 font-bold">
                        <span className={getAtsColorClass(cand.resumeAtsScore)}>
                          {cand.resumeAtsScore ? `${cand.resumeAtsScore}%` : 'N/A'}
                        </span>
                      </td>

                      <td className="px-6 py-4 font-semibold text-white">
                        {cand.interviewCount} sessions
                      </td>

                      <td className="px-6 py-4 font-semibold text-white">
                        {cand.interviewCount > 0 ? `${Math.round(cand.averageInterviewScore)}%` : 'N/A'}
                      </td>

                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <span className={`px-2 py-0.5 text-[10px] font-bold rounded border tracking-wider shrink-0 ${badge.class}`}>
                            {badge.text}
                          </span>
                          <div className="w-24 bg-brand-bg rounded-full h-1.5 overflow-hidden border border-brand-border shrink-0">
                            <div 
                              className={`h-full rounded-full ${
                                cand.placementReadinessScore >= 75 ? 'bg-brand-success' : cand.placementReadinessScore >= 50 ? 'bg-brand-secondary' : 'bg-brand-error'
                              }`}
                              style={{ width: `${cand.placementReadinessScore}%` }}
                            ></div>
                          </div>
                          <span className="font-extrabold text-white shrink-0">{cand.placementReadinessScore}%</span>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboardPage;
