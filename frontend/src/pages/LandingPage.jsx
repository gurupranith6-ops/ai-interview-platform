import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { 
  ShieldCheck, 
  Database, 
  RefreshCw, 
  Terminal, 
  Brain, 
  FileText, 
  History, 
  Sparkles, 
  ArrowRight,
  CheckCircle2,
  AlertTriangle
} from 'lucide-react';
import Spinner from '../components/Spinner';

const LandingPage = () => {
  const [health, setHealth] = useState({
    loading: true,
    appStatus: 'UNKNOWN',
    dbStatus: 'UNKNOWN',
    error: null
  });

  const checkSystemHealth = async () => {
    setHealth(prev => ({ ...prev, loading: true, error: null }));
    try {
      // Hit our health check endpoint
      const response = await axios.get('http://localhost:8080/api/health');
      if (response.status === 200 && response.data) {
        setHealth({
          loading: false,
          appStatus: response.data.application ? 'UP' : 'DOWN',
          dbStatus: response.data.database || 'DOWN',
          error: null
        });
      }
    } catch (err) {
      console.error('Error fetching health status:', err);
      setHealth({
        loading: false,
        appStatus: 'DOWN',
        dbStatus: 'DOWN',
        error: err.message || 'Unable to connect to backend server'
      });
    }
  };

  useEffect(() => {
    checkSystemHealth();
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-6 py-8" id="landing-page">
      {/* Hero Header */}
      <header className="text-center py-12 md:py-20 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-brand-primary/10 rounded-full blur-[120px] pointer-events-none -z-10 animate-pulse-slow"></div>
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-brand-primary/30 bg-brand-primary/10 text-brand-primary text-xs font-semibold uppercase tracking-wider mb-6">
          <Sparkles className="w-3.5 h-3.5 animate-spin" style={{ animationDuration: '6s' }} /> Next-Generation AI Agent
        </div>
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6 bg-gradient-to-r from-white via-slate-200 to-indigo-300 bg-clip-text text-transparent">
          Ace Your Technical Interviews <br/>
          <span className="bg-gradient-to-r from-brand-primary to-brand-secondary bg-clip-text text-transparent">Powered by Gemini AI</span>
        </h1>
        <p className="max-w-2xl mx-auto text-brand-textMuted text-lg mb-8">
          The ultimate platform for software engineers. Upload your resume, parse missing skills, generate customized mock interview sessions, and receive instant granular grading on every answer.
        </p>
        <div className="flex justify-center gap-4">
          <a href="#interview" className="px-6 py-3 rounded-lg bg-gradient-to-r from-brand-primary to-brand-secondary text-white font-medium hover:opacity-90 transition-all shadow-lg shadow-brand-primary/20 flex items-center gap-2">
            Start Mock Session <ArrowRight className="w-4 h-4" />
          </a>
          <a href="#resume" className="px-6 py-3 rounded-lg border border-brand-border bg-brand-card/50 hover:bg-brand-card text-brand-text font-medium transition-all">
            Analyze Resume
          </a>
        </div>
      </header>

      {/* Feature Section */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
        {/* ATS Resume Analysis Card */}
        <div className="glass-panel glass-panel-hover p-6 rounded-2xl flex flex-col justify-between">
          <div>
            <div className="w-12 h-12 rounded-xl bg-brand-secondary/10 border border-brand-secondary/30 flex items-center justify-center text-brand-secondary mb-4">
              <FileText className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold mb-2">ATS Resume Analysis</h3>
            <p className="text-brand-textMuted text-sm">
              Upload your PDF resume to receive a real-time ATS score, identifying critical missing skills, weaknesses, and improvement suggestions tailored to target roles.
            </p>
          </div>
          <div className="mt-6 flex items-center gap-1.5 text-xs text-brand-secondary font-semibold uppercase tracking-wider">
            Ready to test <CheckCircle2 className="w-3.5 h-3.5" />
          </div>
        </div>

        {/* AI Mock Interview Card */}
        <div className="glass-panel glass-panel-hover p-6 rounded-2xl flex flex-col justify-between">
          <div>
            <div className="w-12 h-12 rounded-xl bg-brand-success/10 border border-brand-success/30 flex items-center justify-center text-brand-success mb-4">
              <Terminal className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold mb-2">Interview Simulator</h3>
            <p className="text-brand-textMuted text-sm">
              Select your role, experience level, and difficulty. Our platform generates realistic timed HR, technical, and behavioral interview questions on the fly.
            </p>
          </div>
          <div className="mt-6 flex items-center gap-1.5 text-xs text-brand-success font-semibold uppercase tracking-wider">
            Under development <Sparkles className="w-3.5 h-3.5" />
          </div>
        </div>

        {/* AI Scoring Card */}
        <div className="glass-panel glass-panel-hover p-6 rounded-2xl flex flex-col justify-between">
          <div>
            <div className="w-12 h-12 rounded-xl bg-brand-warning/10 border border-brand-warning/30 flex items-center justify-center text-brand-warning mb-4">
              <Brain className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold mb-2">AI Answer Grading</h3>
            <p className="text-brand-textMuted text-sm">
              Submit your answers and get assessed by our Gemini integration. Receive a confidence score, detailed explanations of mistakes, and model answers for reference.
            </p>
          </div>
          <div className="mt-6 flex items-center gap-1.5 text-xs text-brand-warning font-semibold uppercase tracking-wider">
            Planning phase <History className="w-3.5 h-3.5" />
          </div>
        </div>
      </section>

      {/* Integration & System Status Dashboard */}
      <section className="glass-panel p-8 rounded-2xl border border-brand-border relative overflow-hidden mb-12">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8">
          <div>
            <h2 className="text-2xl font-bold flex items-center gap-2">
              System Architecture & Health Status
            </h2>
            <p className="text-brand-textMuted text-sm mt-1">
              Verify local connectivity from the React frontend to the Spring Boot REST API and the PostgreSQL/H2 database.
            </p>
          </div>
          <button 
            onClick={checkSystemHealth}
            disabled={health.loading}
            className="flex items-center gap-2 px-4 py-2 bg-brand-card hover:bg-brand-border border border-brand-border text-brand-text text-sm rounded-lg font-medium transition-all disabled:opacity-50"
          >
            <RefreshCw className={`w-4 h-4 ${health.loading ? 'animate-spin' : ''}`} />
            Refresh Connection
          </button>
        </div>

        {health.loading ? (
          <div className="py-8 flex flex-col items-center justify-center gap-4">
            <Spinner size="md" />
            <span className="text-brand-textMuted text-sm animate-pulse">Pinging services...</span>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* API Service Status */}
            <div className="flex items-center justify-between p-4 rounded-xl bg-brand-card/40 border border-brand-border">
              <div className="flex items-center gap-3">
                <div className={`p-2.5 rounded-lg ${health.appStatus === 'UP' ? 'bg-brand-success/10 text-brand-success' : 'bg-brand-error/10 text-brand-error'}`}>
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-sm">Spring Boot REST API</h4>
                  <p className="text-brand-textMuted text-xs mt-0.5">Port: 8080 | Context: /api</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className={`w-2.5 h-2.5 rounded-full ${health.appStatus === 'UP' ? 'bg-brand-success animate-pulse' : 'bg-brand-error'} `}></span>
                <span className={`text-xs font-bold ${health.appStatus === 'UP' ? 'text-brand-success' : 'text-brand-error'}`}>
                  {health.appStatus}
                </span>
              </div>
            </div>

            {/* Database Service Status */}
            <div className="flex items-center justify-between p-4 rounded-xl bg-brand-card/40 border border-brand-border">
              <div className="flex items-center gap-3">
                <div className={`p-2.5 rounded-lg ${health.dbStatus === 'UP' ? 'bg-brand-success/10 text-brand-success' : 'bg-brand-error/10 text-brand-error'}`}>
                  <Database className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-sm">Database Layer</h4>
                  <p className="text-brand-textMuted text-xs mt-0.5">PostgreSQL / H2 dev engine</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className={`w-2.5 h-2.5 rounded-full ${health.dbStatus === 'UP' ? 'bg-brand-success animate-pulse' : 'bg-brand-error'} `}></span>
                <span className={`text-xs font-bold ${health.dbStatus === 'UP' ? 'text-brand-success' : 'text-brand-error'}`}>
                  {health.dbStatus}
                </span>
              </div>
            </div>
          </div>
        )}

        {health.error && (
          <div className="mt-6 flex items-start gap-3 p-4 rounded-xl bg-brand-error/10 border border-brand-error/30 text-brand-error text-sm">
            <AlertTriangle className="w-5 h-5 shrink-0" />
            <div>
              <span className="font-bold">Connection Failed: </span>
              {health.error}. Make sure the Spring Boot backend server is running on port 8080.
            </div>
          </div>
        )}
      </section>
    </div>
  );
};

export default LandingPage;
