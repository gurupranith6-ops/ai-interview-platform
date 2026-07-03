import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import interviewService from '../services/interviewService';
import { ArrowLeft, Sparkles, Cpu, FileText, ChevronDown, ChevronUp } from 'lucide-react';
import Spinner from '../components/Spinner';

const ReportPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [expandedCards, setExpandedCards] = useState({});

  useEffect(() => {
    const fetchReport = async () => {
      try {
        const data = await interviewService.getInterviewReport(id);
        setReport(data);
        if (data.answers && data.answers.length > 0) {
          setExpandedCards({ [data.answers[0].id || 0]: true });
        }
      } catch (err) {
        console.error(err);
        setError('Failed to load interview report card details.');
      } finally {
        setLoading(false);
      }
    };

    fetchReport();
  }, [id]);

  const toggleExpand = (answerId) => {
    setExpandedCards(prev => ({
      ...prev,
      [answerId]: !prev[answerId]
    }));
  };

  const getDifficultyBadgeColor = (difficulty) => {
    switch (difficulty?.toUpperCase()) {
      case 'EASY':
        return 'bg-brand-success/10 border-brand-success/30 text-brand-success';
      case 'MEDIUM':
        return 'bg-brand-secondary/10 border-brand-secondary/30 text-brand-secondary';
      case 'HARD':
        return 'bg-brand-error/10 border-brand-error/30 text-brand-error';
      default:
        return 'bg-brand-card border-brand-border text-brand-textMuted';
    }
  };

  const getScoreColorClass = (score) => {
    if (score >= 8) return 'text-brand-success';
    if (score >= 6) return 'text-brand-secondary';
    return 'text-brand-error';
  };

  if (loading) {
    return (
      <div className="py-20 flex flex-col justify-center items-center gap-4">
        <Spinner size="lg" />
        <p className="text-brand-textMuted text-xs">Fetching report parameters...</p>
      </div>
    );
  }

  if (error || !report) {
    return (
      <div className="max-w-md mx-auto py-20 px-6 text-center">
        <h3 className="text-lg font-bold text-white mb-2">Report Load Error</h3>
        <p className="text-brand-textMuted text-sm mb-6">{error || 'Session report details could not be retrieved.'}</p>
        <button onClick={() => navigate('/history')} className="px-5 py-2.5 bg-brand-card border border-brand-border hover:bg-brand-border text-brand-text font-medium rounded-lg text-sm transition-all flex items-center gap-2 mx-auto">
          <ArrowLeft className="w-4 h-4" /> Back to History
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-6 py-8 animate-fade-in" id="report-page">
      {/* Header Back Link */}
      <button 
        onClick={() => navigate('/history')}
        className="mb-6 flex items-center gap-2 text-xs font-semibold text-brand-textMuted hover:text-white transition-all"
      >
        <ArrowLeft className="w-4 h-4" /> BACK TO PLACEMENT LOGS
      </button>

      {/* Main Header Card */}
      <div className="glass-panel p-8 rounded-2xl border border-brand-border grid grid-cols-1 md:grid-cols-3 gap-8 items-center mb-8 relative overflow-hidden">
        {/* Glow Effects */}
        <div className="absolute -top-24 -right-24 w-48 h-48 bg-brand-primary/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-brand-secondary/10 rounded-full blur-3xl"></div>

        <div className="md:col-span-2 space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            <span className={`px-2.5 py-1 text-xs font-bold rounded-full border uppercase ${getDifficultyBadgeColor(report.difficulty)}`}>
              {report.difficulty}
            </span>
            <span className="px-2.5 py-1 text-xs font-bold rounded-full border border-brand-border bg-brand-card/50 text-brand-textMuted uppercase">
              {report.experienceLevel} LEVEL
            </span>
          </div>

          <h1 className="text-3xl font-extrabold text-white tracking-tight">
            {report.jobRole} Report Card
          </h1>
          <p className="text-brand-textMuted text-xs">
            Completed on {new Date(report.completedAt).toLocaleDateString()} • Session Duration: {report.durationMinutes} min
          </p>
        </div>

        {/* Score Dial Gauge */}
        <div className="flex flex-col items-center justify-center">
          <div className="relative w-36 h-36 flex items-center justify-center rounded-full border-4 border-brand-border bg-brand-card/30">
            <div className="absolute inset-2 rounded-full border-2 border-dashed border-brand-primary/20 animate-spin-slow"></div>
            <div className="text-center">
              <span className="text-4xl font-extrabold text-white">{report.totalScore}%</span>
              <p className="text-[10px] font-bold text-brand-textMuted uppercase tracking-wider mt-0.5">Overall Grade</p>
            </div>
          </div>
        </div>
      </div>

      {/* Questions Grading Breakdown */}
      <div className="space-y-6">
        <h2 className="text-xl font-bold tracking-tight text-white flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-brand-primary animate-pulse-slow" /> Question-by-Question Evaluations
        </h2>

        {report.answers.map((ans, idx) => {
          const isExpanded = !!expandedCards[ans.id || idx];
          return (
            <div 
              key={ans.id || idx} 
              className={`glass-panel rounded-2xl border transition-all duration-300 ${
                isExpanded ? 'border-brand-primary/30 shadow-lg shadow-brand-primary/5' : 'border-brand-border hover:border-brand-border/80'
              }`}
            >
              {/* Header summary toggler */}
              <div 
                onClick={() => toggleExpand(ans.id || idx)}
                className="p-6 flex justify-between items-center cursor-pointer select-none"
              >
                <div className="space-y-2 flex-1 pr-6">
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-bold text-brand-textMuted">Q{idx + 1}</span>
                    <span className="px-2 py-0.5 text-[10px] font-semibold rounded-full border uppercase bg-brand-card text-brand-textMuted border-brand-border">
                      {ans.category}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-white leading-relaxed">
                    {ans.questionText}
                  </h3>
                </div>

                <div className="flex items-center gap-4 shrink-0">
                  <div className="text-right">
                    <span className={`text-xl font-extrabold ${getScoreColorClass(ans.score)}`}>
                      {ans.score}/10
                    </span>
                    <p className="text-[9px] text-brand-textMuted uppercase font-bold tracking-wider">Score</p>
                  </div>
                  {isExpanded ? <ChevronUp className="w-5 h-5 text-brand-textMuted" /> : <ChevronDown className="w-5 h-5 text-brand-textMuted" />}
                </div>
              </div>

              {/* Collapsible Grading Details */}
              {isExpanded && (
                <div className="border-t border-brand-border p-6 space-y-6 animate-slide-down">
                  {/* Candidate answer VS Model answer */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* User Answer */}
                    <div className="space-y-2">
                      <h4 className="text-xs font-semibold text-brand-textMuted uppercase tracking-wider flex items-center gap-1.5">
                        <FileText className="w-3.5 h-3.5" /> Your Response
                      </h4>
                      <div className="p-4 rounded-xl bg-brand-bg/50 border border-brand-border text-xs text-brand-text leading-relaxed whitespace-pre-wrap min-h-[120px]">
                        {ans.userAnswerText || 'No response recorded.'}
                      </div>
                    </div>

                    {/* Model Answer */}
                    <div className="space-y-2">
                      <h4 className="text-xs font-semibold text-brand-textMuted uppercase tracking-wider flex items-center gap-1.5">
                        <Cpu className="w-3.5 h-3.5" /> Expected Model Answer
                      </h4>
                      <div className="p-4 rounded-xl bg-brand-card/40 border border-brand-border text-xs text-brand-textMuted leading-relaxed whitespace-pre-wrap min-h-[120px]">
                        {ans.modelAnswer || 'No model criteria available.'}
                      </div>
                    </div>
                  </div>

                  {/* AI Feedback */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4 border-t border-brand-border/40 animate-fade-in">
                    {/* Confidence score block */}
                    <div className="space-y-2 flex flex-col justify-center items-center bg-brand-bg/25 border border-brand-border/60 rounded-xl p-4">
                      <span className="text-xs font-bold text-brand-textMuted uppercase tracking-wider mb-2">Estimated Confidence</span>
                      <div className="relative w-24 h-24 flex items-center justify-center rounded-full border-2 border-brand-primary bg-brand-card/20">
                        <span className="text-2xl font-extrabold text-brand-primary">{ans.confidenceScore}%</span>
                      </div>
                    </div>

                    {/* Explanation */}
                    <div className="md:col-span-2 space-y-4">
                      <div className="space-y-2">
                        <h5 className="text-xs font-bold text-brand-success uppercase tracking-wider">AI Grading Explanation</h5>
                        <div className="text-xs text-brand-text leading-relaxed whitespace-pre-line space-y-1">
                          {ans.aiExplanation}
                        </div>
                      </div>

                      <div className="space-y-2 pt-2">
                        <h5 className="text-xs font-bold text-brand-secondary uppercase tracking-wider">Improvement Suggestions</h5>
                        <div className="text-xs text-brand-textMuted leading-relaxed whitespace-pre-line space-y-1">
                          {ans.aiSuggestion}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ReportPage;
