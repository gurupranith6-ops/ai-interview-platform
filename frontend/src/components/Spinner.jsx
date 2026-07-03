import React from 'react';

const Spinner = ({ size = 'md' }) => {
  const sizeClasses = {
    sm: 'w-5 h-5 border-2',
    md: 'w-8 h-8 border-3',
    lg: 'w-12 h-12 border-4'
  };

  return (
    <div className="flex justify-center items-center" id="loading-spinner">
      <div className={`animate-spin rounded-full border-brand-border border-t-brand-primary ${sizeClasses[size]}`}></div>
    </div>
  );
};

export default Spinner;
