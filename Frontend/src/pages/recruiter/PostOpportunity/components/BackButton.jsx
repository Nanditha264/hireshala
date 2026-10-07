import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

/**
 * BackButton — navigates to recruiter jobs or custom target.
 * Props:
 *  - to: destination path (default: '/recruiter/jobs')
 *  - onClick: custom click handler
 *  - className: extra classes for the wrapper div
 */
const BackButton = ({ className = '', to = '/recruiter/jobs', onClick }) => { 
  const navigate = useNavigate();

  const handleClick = () => {
    if (onClick) {
      onClick();
    } else if (to) {
      navigate(to);
    } else {
      navigate('/recruiter/jobs');
    }
  };

  return (
    <div className={`w-full max-w-[430px] sm:max-w-[1142px] mx-auto px-3 sm:px-4 md:px-0 mt-2 sm:mt-2.5 mb-2 sm:mb-2.5 flex justify-start ${className}`}>
      <button
        type="button"
        onClick={handleClick}
        className="inline-flex cursor-pointer items-center gap-1.5 h-7 px-2.5 text-xs font-medium text-slate-700 bg-white hover:bg-slate-50 hover:text-blue-700 border border-slate-200/90 rounded-lg shadow-2xs transition-all"
      >
        <ArrowLeft size={13} />
        <span>Back to Opportunities</span>
      </button>
    </div>
  );
};

export default BackButton;
