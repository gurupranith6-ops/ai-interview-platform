import React, { useState, useEffect } from 'react';
import resumeService from '../services/resumeService';
import { 
  Upload, 
  FileText, 
  CheckCircle2, 
  AlertTriangle, 
  Sparkles, 
  Layers, 
  RefreshCw, 
  Cpu, 
  Gauge 
} from 'lucide-react';
import Spinner from '../components/Spinner';

const ResumePage = () => {
  const [file, setFile] = useState(null);
  const [targetRole, setTargetRole] = useState('');
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(true);
  const [scanning, setScanning] = useState(false);
  const [error, setError] = useState('');
  const [dragActive, setDragActive] = useState(false);

  useEffect(() => {
    const fetchLatestAnalysis = async () => {
      try {
        const data = await resumeService.getLatestResume();
        if (data) {
          setAnalysis(data);
        }
      } catch (err) {
        console.error('Failed to fetch latest resume analysis', err);
      } finally {
        setLoading(false);
      }
    };

    fetchLatestAnalysis();
  }, []);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const droppedFile = e.dataTransfer.files[0];
      validateAndSetFile(droppedFile);
    }
  };

  const handleChange = (e) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      validateAndSetFile(selectedFile);
    }
  };

  const validateAndSetFile = (selectedFile) => {
    const allowedExtensions = ['pdf', 'docx', 'txt'];
    const extension = selectedFile.name.split('.').pop().toLowerCase();
    if (!allowedExtensions.includes(extension)) {
      setError("Unsupported file format. Please upload PDF, DOCX, or TXT documents.");
      return;
    }
    setError('');
    setFile(selectedFile);
  };

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file) return;

    setScanning(true);
    setError('');
    try {
      const data = await resumeService.uploadResume(file, targetRole);
      setAnalysis(data);
    } catch (err) {
      console.error(err);
      setError("Failed to parse and analyze resume. Please try again.");
    } finally {
      setScanning(false);
    }
  };

  const resetScanner = () => {
    setFile(null);
    setAnalysis(null);
  };

  const parseBullets = (text) => {
    if (!text) return [];
    return text.split('\n')
      .map(item => item.replace(/^[•\-\*]\s*/, '').trim())
      .filter(item => item.length > 0);
  };

  const parseTags = (text) => {
    if (!text) return [];
    return text.split(',')
      .map(item => item.trim())
      .filter(item => item.length > 0);
  };

  if (loading) {
    return (
      <div className="py-20 flex flex-col items-center justify-center gap-4" id="resume-loading">
        <Spinner size="lg" />
        <span className="text-brand-textMuted text-sm animate-pulse">Checking resume scans...</span>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-6 py-8" id="resume-page">
      <header className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-white flex items-center gap-2">
          <Layers className="w-8 h-8 text-brand-secondary" /> ATS Resume Scanner
        </h1>
        <p className="text-brand-textMuted text-sm mt-1">
          Scan your resume with Gemini AI against target placement descriptions to discover missing keywords.
        </p>
      </header>

      {error && (
        <div className="mb-6 p-4 rounded-xl bg-brand-error/10 border border-brand-error/30 text-brand-error text-sm animate-fade-in">
          {error}
        </div>
      )}

      {scanning ? (
        <div className="glass-panel p-16 text-center rounded-2xl border border-brand-border flex flex-col items-center justify-center min-h-[400px]" id="resume-scanning">
          <div className="relative mb-6">
            <Cpu className="w-16 h-16 text-brand-secondary animate-spin-slow" />
            <div className="absolute inset-0 bg-brand-secondary/20 rounded-full blur-[20px] animate-pulse"></div>
          </div>
          <h3 className="text-xl font-bold mb-2">Analyzing Resume with Gemini AI...</h3>
          <p className="text-brand-textMuted text-sm max-w-sm mx-auto mb-6">
            We are extracting file text and scoring it against technical requirements. This takes a few seconds.
          </p>
          <div className="w-64 bg-brand-bg rounded-full h-2 border border-brand-border overflow-hidden relative">
            <div className="bg-brand-secondary h-full rounded-full w-1/2 animate-shimmer absolute top-0 left-0"></div>
          </div>
        </div>
      ) : !analysis ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-fade-in" id="resume-upload-form">
          {/* Upload Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleUpload} className="space-y-6">
              {/* Target Job Role */}
              <div className="space-y-2">
                <label className="text-sm font-semibold text-brand-text uppercase tracking-wider block">
                  Target Placement Role
                </label>
                <input
                  type="text"
                  value={targetRole}
                  onChange={(e) => setTargetRole(e.target.value)}
                  placeholder="e.g. Java Backend Developer, Full Stack Engineer"
                  className="w-full bg-brand-bg/50 border border-brand-border hover:border-brand-primary/40 focus:border-brand-primary rounded-lg px-4 py-2.5 text-sm text-brand-text placeholder-brand-textMuted/40 outline-none transition-all"
                />
              </div>

              {/* File Dropzone */}
              <div 
                className={`border-2 border-dashed ${dragActive ? 'border-brand-secondary bg-brand-secondary/5' : 'border-brand-border bg-brand-card/25'} hover:border-brand-secondary/55 rounded-2xl p-10 text-center transition-all cursor-pointer relative`}
                onDragEnter={handleDrag}
                onDragOver={handleDrag}
                onDragLeave={handleDrag}
                onDrop={handleDrop}
              >
                <input 
                  type="file" 
                  id="resume-file-input" 
                  onChange={handleChange} 
                  accept=".pdf,.docx,.txt"
                  className="hidden"
                />
                <label htmlFor="resume-file-input" className="cursor-pointer space-y-4 block">
                  <div className="w-14 h-14 rounded-full bg-brand-card border border-brand-border flex items-center justify-center mx-auto text-brand-textMuted">
                    <Upload className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-brand-text font-semibold block text-sm">
                      {file ? file.name : "Choose a file or drag & drop"}
                    </span>
                    <span className="text-brand-textMuted text-xs mt-1 block">
                      Accepts PDF, DOCX, or TXT (Max 5MB)
                    </span>
                  </div>
                </label>
              </div>

              <button
                type="submit"
                disabled={!file}
                className="w-full py-3 rounded-lg bg-gradient-to-r from-brand-primary to-brand-secondary text-white font-medium hover:opacity-90 transition-all shadow-lg shadow-brand-primary/10 flex items-center justify-center gap-2 disabled:opacity-50"
              >
                <Sparkles className="w-4 h-4 fill-white" /> Scan Resume
              </button>
            </form>
          </div>

          {/* Guidelines info */}
          <div className="glass-panel p-6 rounded-2xl border border-brand-border space-y-4">
            <h3 className="text-lg font-bold flex items-center gap-2 text-brand-primary">
              <Cpu className="w-5 h-5" /> ATS Scanner Tips
            </h3>
            <ul className="space-y-3.5 text-xs text-brand-textMuted leading-relaxed">
              <li>
                <strong>Target Descriptions</strong>: Enter the exact role name to help Gemini align keywords correctly.
              </li>
              <li>
                <strong>Clean Layouts</strong>: PDF formatting with clear section headings yields the best parsing results.
              </li>
              <li>
                <strong>No Password Protection</strong>: Encrypted or password-locked documents cannot be read.
              </li>
            </ul>
          </div>
        </div>
      ) : (
        /* Scan Report Analysis Panel */
        <div className="space-y-8 animate-fade-in" id="ats-report-panel">
          {/* Top Banner: Score & Summary */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Score Dial */}
            <div className="glass-panel p-8 rounded-2xl border border-brand-border flex flex-col items-center justify-center text-center">
              <span className="text-brand-textMuted text-xs font-semibold uppercase tracking-wider block mb-4">ATS Compatibility</span>
              <div className="relative w-36 h-36 flex items-center justify-center rounded-full border-4 border-brand-border bg-brand-bg/50">
                {/* Visual Glow */}
                <div className="absolute inset-0 bg-brand-secondary/5 rounded-full blur-[25px]"></div>
                <div className="text-center">
                  <span className="text-4xl font-extrabold text-white">{analysis.atsScore}</span>
                  <span className="text-brand-textMuted text-xs block mt-0.5">/ 100</span>
                </div>
              </div>
              <span className="text-xs text-brand-textMuted mt-4 block">
                File: <strong className="text-brand-text">{analysis.fileName}</strong>
              </span>
            </div>

            {/* Profile Summary */}
            <div className="glass-panel p-8 rounded-2xl border border-brand-border lg:col-span-2 flex flex-col justify-between">
              <div>
                <h3 className="text-lg font-bold mb-3 flex items-center gap-2">
                  <FileText className="w-5 h-5 text-brand-primary" /> Profile Assessment
                </h3>
                <p className="text-sm text-brand-textMuted leading-relaxed">
                  {analysis.summary}
                </p>
              </div>
              <div className="flex gap-4 mt-6">
                <button
                  onClick={resetScanner}
                  className="px-5 py-2.5 rounded-lg border border-brand-border bg-brand-card hover:bg-brand-border text-brand-text font-medium text-sm transition-all flex items-center gap-2"
                >
                  <RefreshCw className="w-4 h-4" /> Scan Another Resume
                </button>
              </div>
            </div>
          </div>

          {/* Grids: Strengths & Weaknesses */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Strengths */}
            <div className="glass-panel p-6 rounded-2xl border border-brand-border">
              <h4 className="text-base font-bold text-white mb-4 flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-brand-success" /> Key Strengths
              </h4>
              <ul className="space-y-3 text-sm text-brand-textMuted">
                {parseBullets(analysis.strengths).map((bullet, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-brand-success mt-1">•</span>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Weaknesses */}
            <div className="glass-panel p-6 rounded-2xl border border-brand-border">
              <h4 className="text-base font-bold text-white mb-4 flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-brand-error" /> Critical Gaps
              </h4>
              <ul className="space-y-3 text-sm text-brand-textMuted">
                {parseBullets(analysis.weaknesses).map((bullet, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-brand-error mt-1">•</span>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Row 3: Missing Skills & Action Items */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Missing Skills */}
            <div className="glass-panel p-6 rounded-2xl border border-brand-border lg:col-span-1">
              <h4 className="text-base font-bold text-white mb-4 flex items-center gap-2">
                <Cpu className="w-5 h-5 text-brand-secondary" /> Missing Keywords
              </h4>
              <div className="flex flex-wrap gap-2">
                {parseTags(analysis.missingSkills).map((tag, idx) => (
                  <span 
                    key={idx} 
                    className="px-2.5 py-1.5 text-xs font-semibold rounded-lg bg-brand-secondary/10 border border-brand-secondary/30 text-brand-secondary"
                  >
                    {tag}
                  </span>
                ))}
                {parseTags(analysis.missingSkills).length === 0 && (
                  <span className="text-brand-textMuted text-xs">No missing key placement keywords detected!</span>
                )}
              </div>
            </div>

            {/* Suggestions Checklist */}
            <div className="glass-panel p-6 rounded-2xl border border-brand-border lg:col-span-2">
              <h4 className="text-base font-bold text-white mb-4 flex items-center gap-2">
                <Gauge className="w-5 h-5 text-brand-warning" /> Actionable Recommendations
              </h4>
              <ul className="space-y-3.5 text-sm text-brand-textMuted">
                {parseBullets(analysis.suggestions).map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <input 
                      type="checkbox" 
                      className="mt-1 h-4 w-4 rounded border-brand-border text-brand-primary bg-brand-bg focus:ring-brand-primary cursor-pointer"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ResumePage;
