import React from 'react';
import Navbar from '../components/Navbar';

const DashboardLayout = ({ children }) => {
  return (
    <div className="min-h-screen bg-brand-bg text-brand-text flex flex-col" id="dashboard-layout">
      <Navbar />
      <main className="flex-grow">
        {children}
      </main>
      <footer className="border-t border-brand-border py-6 px-6 text-center text-sm text-brand-textMuted bg-brand-card/20">
        <p>© {new Date().getFullYear()} INTERVIEW.AI. Built for Computer Science Placements. Gemini Powered.</p>
      </footer>
    </div>
  );
};

export default DashboardLayout;
