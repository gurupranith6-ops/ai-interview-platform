import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import interviewService from '../services/interviewService';
import { Play, Sparkles, Cpu, Compass } from 'lucide-react';
import Spinner from '../components/Spinner';

const InterviewSetupPage = () => {
  const [jobRole, setJobRole] = useState('Java Backend Developer');
  const [difficulty, setDifficulty] = useState('MEDIUM');
  const [experienceLevel, setExperienceLevel] = useState('JUNIOR');
  const [questionCount, setQuestionCount] = useState(3);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleStart = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const sessionData = await interviewService.generateInterview({
        jobRole,
        difficulty,
        experienceLevel,
        questionCount
      });
      // Store session data in sessionStorage to pass to the active session page
      sessionStorage.setItem('activeSession', JSON.stringify(sessionData));
      navigate(`/interview/session/${sessionData.id}`);
    } catch (err) {
      console.error(err);
      setError('Failed to generate mock questions. Please check server connections.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-6 py-8" id="interview-setup-page">
      <header className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-white flex items-center gap-2">
          <Cpu className="w-8 h-8 text-brand-success animate-pulse-slow" /> Interview Simulator Setup
        </h1>
        <p className="text-brand-textMuted text-sm mt-1">
          Configure job role and difficulty to generate tailored placement questions with Gemini AI.
        </p>
      </header>

      {error && (
        <div className="mb-6 p-4 rounded-xl bg-brand-error/10 border border-brand-error/30 text-brand-error text-sm">
          {error}
        </div>
      )}

      {loading ? (
        <div className="glass-panel p-16 text-center rounded-2xl border border-brand-border flex flex-col items-center justify-center min-h-[350px]">
          <Sparkles className="w-12 h-12 text-brand-primary animate-pulse-slow mb-4" />
          <h3 className="text-xl font-bold mb-2">Generating Tailored Placement Questions...</h3>
          <p className="text-brand-textMuted text-xs max-w-sm mx-auto mb-6">
            Gemini is aligning queries with your target role parameters and scanning your latest resume keywords.
          </p>
          <div className="w-48 bg-brand-bg rounded-full h-1.5 border border-brand-border overflow-hidden relative">
            <div className="bg-brand-primary h-full rounded-full w-1/2 animate-shimmer absolute top-0 left-0"></div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-fade-in">
          {/* Settings Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleStart} className="space-y-6">
              {/* Job Role */}
              <div className="space-y-2">
                <label className="text-xs font-semibold text-brand-text uppercase tracking-wider block">
                  Target Job Profile / Role
                </label>
                <input
                  type="text"
                  value={jobRole}
                  onChange={(e) => setJobRole(e.target.value)}
                  placeholder="e.g. Java Backend Developer, Full Stack Engineer"
                  className="w-full bg-brand-bg/50 border border-brand-border hover:border-brand-primary/40 focus:border-brand-primary rounded-lg px-4 py-2.5 text-sm text-brand-text placeholder-brand-textMuted/40 outline-none transition-all"
                  required
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Difficulty */}
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-brand-text uppercase tracking-wider block">
                    Difficulty
                  </label>
                  <select
                    value={difficulty}
                    onChange={(e) => setDifficulty(e.target.value)}
                    className="w-full bg-brand-card border border-brand-border hover:border-brand-primary/40 focus:border-brand-primary rounded-lg px-3 py-2.5 text-sm text-brand-text outline-none transition-all"
                  >
                    <option value="EASY">EASY</option>
                    <option value="MEDIUM">MEDIUM</option>
                    <option value="HARD">HARD</option>
                  </select>
                </div>

                {/* Experience level */}
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-brand-text uppercase tracking-wider block">
                    Experience Level
                  </label>
                  <select
                    value={experienceLevel}
                    onChange={(e) => setExperienceLevel(e.target.value)}
                    className="w-full bg-brand-card border border-brand-border hover:border-brand-primary/40 focus:border-brand-primary rounded-lg px-3 py-2.5 text-sm text-brand-text outline-none transition-all"
                  >
                    <option value="JUNIOR">JUNIOR (0-2 YRS)</option>
                    <option value="MID">MID LEVEL (2-5 YRS)</option>
                    <option value="SENIOR">SENIOR (5+ YRS)</option>
                  </select>
                </div>

                {/* Question Count */}
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-brand-text uppercase tracking-wider block">
                    Questions Count
                  </label>
                  <select
                    value={questionCount}
                    onChange={(e) => setQuestionCount(parseInt(e.target.value))}
                    className="w-full bg-brand-card border border-brand-border hover:border-brand-primary/40 focus:border-brand-primary rounded-lg px-3 py-2.5 text-sm text-brand-text outline-none transition-all"
                  >
                    <option value="3">3 QUESTIONS</option>
                    <option value="5">5 QUESTIONS</option>
                    <option value="10">10 QUESTIONS</option>
                  </select>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-lg bg-gradient-to-r from-brand-primary to-brand-secondary text-white font-medium hover:opacity-90 transition-all shadow-lg shadow-brand-primary/10 flex items-center justify-center gap-2"
              >
                <Play className="w-4 h-4 fill-white" /> Generate Mock Interview
              </button>
            </form>
          </div>

          {/* Quick rules sidebar */}
          <div className="glass-panel p-6 rounded-2xl border border-brand-border space-y-4 h-fit">
            <h3 className="text-base font-bold flex items-center gap-2 text-brand-secondary">
              <Compass className="w-5 h-5" /> Simulator Rules
            </h3>
            <ul className="space-y-3.5 text-xs text-brand-textMuted leading-relaxed">
              <li>
                <strong>Resume Adaptation</strong>: If you have uploaded a resume scan in the ATS tab, Gemini will customize questions to test your project stack.
              </li>
              <li>
                <strong>Ungraded Submissions</strong>: Submitting answers registers them to the history logs. The final score evaluations will activate in the next phase.
              </li>
            </ul>
          </div>
        </div>
      )}
    </div>
  );
};

export default InterviewSetupPage;
