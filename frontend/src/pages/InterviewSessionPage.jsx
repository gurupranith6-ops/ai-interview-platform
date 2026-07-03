import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import interviewService from '../services/interviewService';
import { Clock, ArrowRight, ArrowLeft, CheckCircle2, AlertCircle } from 'lucide-react';
import Spinner from '../components/Spinner';

const InterviewSessionPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [session, setSession] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answersMap, setAnswersMap] = useState({});
  const [activeAnswer, setActiveAnswer] = useState('');
  const [timeLeft, setTimeLeft] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const rawSession = sessionStorage.getItem('activeSession');
    if (!rawSession) {
      setError('Active session not found. Please set up a mock interview first.');
      return;
    }

    const sessionData = JSON.parse(rawSession);
    if (sessionData.id !== id) {
      setError('Interview ID mismatch. Please restart the mock session.');
      return;
    }

    setSession(sessionData);
    setTimeLeft(sessionData.questions.length * 5 * 60);
  }, [id]);

  useEffect(() => {
    if (timeLeft <= 0 || submitting) return;

    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          handleSubmit(); 
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft, submitting]);

  useEffect(() => {
    if (!session) return;
    const currentQ = session.questions[currentIndex];
    setActiveAnswer(answersMap[currentQ.id] || '');
  }, [currentIndex, session]);

  const saveCurrentAnswer = () => {
    if (!session) return;
    const currentQ = session.questions[currentIndex];
    setAnswersMap(prev => ({
      ...prev,
      [currentQ.id]: activeAnswer
    }));
  };

  const handleNext = () => {
    saveCurrentAnswer();
    setCurrentIndex(prev => prev + 1);
  };

  const handlePrev = () => {
    saveCurrentAnswer();
    setCurrentIndex(prev => prev - 1);
  };

  const handleSubmit = async (e) => {
    if (e) e.preventDefault();
    setSubmitting(true);
    setError('');

    const currentQ = session.questions[currentIndex];
    const finalAnswersMap = {
      ...answersMap,
      [currentQ.id]: activeAnswer
    };

    const answersList = session.questions.map(q => ({
      questionId: q.id,
      userAnswerText: finalAnswersMap[q.id] || 'No answer provided.'
    }));

    try {
      await interviewService.submitInterview(session.id, { answers: answersList });
      sessionStorage.removeItem('activeSession');
      // Trigger AI evaluation immediately
      await interviewService.evaluateInterview(session.id);
      navigate(`/interview/report/${session.id}`);
    } catch (err) {
      console.error(err);
      setError('Failed to submit mock answers. Please try again.');
      setSubmitting(false);
    }
  };

  const formatTimer = (seconds) => {
    const min = Math.floor(seconds / 60);
    const sec = seconds % 60;
    return `${min.toString().padStart(2, '0')}:${sec.toString().padStart(2, '0')}`;
  };

  const getCategoryBadgeColor = (category) => {
    switch (category?.toUpperCase()) {
      case 'TECHNICAL':
        return 'bg-brand-primary/10 border-brand-primary/30 text-brand-primary';
      case 'BEHAVIORAL':
        return 'bg-brand-secondary/10 border-brand-secondary/30 text-brand-secondary';
      case 'HR':
        return 'bg-brand-success/10 border-brand-success/30 text-brand-success';
      default:
        return 'bg-brand-card border-brand-border text-brand-textMuted';
    }
  };

  if (error) {
    return (
      <div className="max-w-md mx-auto py-20 px-6 text-center">
        <AlertCircle className="w-12 h-12 text-brand-error mx-auto mb-4" />
        <h3 className="text-lg font-bold mb-2">Simulation Error</h3>
        <p className="text-brand-textMuted text-sm mb-6">{error}</p>
        <button onClick={() => navigate('/interview')} className="px-5 py-2.5 bg-gradient-to-r from-brand-primary to-brand-secondary text-white font-medium rounded-lg text-sm transition-all">
          Restart Setup
        </button>
      </div>
    );
  }

  if (!session) {
    return (
      <div className="py-20 flex justify-center items-center">
        <Spinner size="lg" />
      </div>
    );
  }

  const currentQuestion = session.questions[currentIndex];
  const progressPercent = ((currentIndex + 1) / session.questions.length) * 100;

  return (
    <div className="max-w-5xl mx-auto px-6 py-8" id="interview-session-page">
      {submitting ? (
        <div className="glass-panel p-16 text-center rounded-2xl border border-brand-border flex flex-col items-center justify-center min-h-[400px]">
          <Spinner size="lg" className="mb-4" />
          <h3 className="text-xl font-bold mb-2">Saving Mock Answers...</h3>
          <p className="text-brand-textMuted text-xs max-w-sm mx-auto">
            Your submissions are being registered in the SQL database. Next, you will be redirected to review your completed logs.
          </p>
        </div>
      ) : (
        <div className="space-y-6 animate-fade-in">
          {/* Top Panel: Timer and Progress */}
          <div className="glass-panel p-4 rounded-xl border border-brand-border flex justify-between items-center">
            <div className="flex items-center gap-4 flex-1">
              <span className="text-xs font-bold text-brand-textMuted uppercase tracking-wider shrink-0">
                Question {currentIndex + 1} of {session.questions.length}
              </span>
              <div className="w-full max-w-xs bg-brand-bg rounded-full h-2 border border-brand-border overflow-hidden">
                <div 
                  className="bg-brand-primary h-full rounded-full transition-all duration-300"
                  style={{ width: `${progressPercent}%` }}
                ></div>
              </div>
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-brand-error/20 bg-brand-error/5 text-brand-error text-sm font-semibold shrink-0">
              <Clock className="w-4 h-4" />
              <span>{formatTimer(timeLeft)}</span>
            </div>
          </div>

          {/* Active Question Panel */}
          <div className="glass-panel p-8 rounded-2xl border border-brand-border space-y-6">
            <div className="flex justify-between items-center">
              <span className={`px-2.5 py-1 text-xs font-semibold rounded-full border uppercase ${getCategoryBadgeColor(currentQuestion.category)}`}>
                {currentQuestion.category}
              </span>
              <span className="text-xs text-brand-textMuted font-medium">10 Points</span>
            </div>

            <h3 className="text-xl font-bold text-white leading-relaxed">
              {currentQuestion.questionText}
            </h3>

            <div className="space-y-2">
              <label className="text-xs font-semibold text-brand-textMuted uppercase tracking-wider block">
                Your Answer Response
              </label>
              <textarea
                value={activeAnswer}
                onChange={(e) => setActiveAnswer(e.target.value)}
                placeholder="Type your response here. Try to use STAR method for behavioral questions or list technical features for engineering queries..."
                className="w-full bg-brand-bg/50 border border-brand-border hover:border-brand-primary/40 focus:border-brand-primary rounded-xl px-4 py-3.5 text-sm text-brand-text placeholder-brand-textMuted/40 outline-none transition-all h-60 resize-none font-sans leading-relaxed"
                required
              />
            </div>
          </div>

          {/* Navigation Controls */}
          <div className="flex justify-between items-center">
            <button
              onClick={handlePrev}
              disabled={currentIndex === 0}
              className="px-5 py-2.5 rounded-lg border border-brand-border bg-brand-card hover:bg-brand-border text-brand-text font-medium text-sm transition-all flex items-center gap-2 disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <ArrowLeft className="w-4 h-4" /> Previous
            </button>

            {currentIndex < session.questions.length - 1 ? (
              <button
                onClick={handleNext}
                disabled={!activeAnswer.trim()}
                className="px-5 py-2.5 rounded-lg bg-brand-card hover:bg-brand-border border border-brand-border text-brand-text font-medium text-sm transition-all flex items-center gap-2 disabled:opacity-30 disabled:cursor-not-allowed"
              >
                Next <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                disabled={!activeAnswer.trim()}
                className="px-6 py-2.5 rounded-lg bg-gradient-to-r from-brand-primary to-brand-secondary text-white font-semibold text-sm transition-all shadow-lg shadow-brand-primary/10 flex items-center gap-2 disabled:opacity-30 disabled:cursor-not-allowed"
              >
                <CheckCircle2 className="w-4 h-4" /> Submit Mock Session
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default InterviewSessionPage;
