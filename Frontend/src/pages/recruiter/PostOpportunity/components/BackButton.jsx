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
    <div className={`w-full max-w-[430px] sm:max-w-[1142px] mx-auto px-3 sm:px-4 md:px-0 mt-4 sm:mt-6 mb-3 sm:mb-5 flex justify-start ${className}`}>
      <button
        type="button"
        onClick={handleClick}
        className="inline-flex cursor-pointer items-center gap-2 px-3.5 py-2 text-xs sm:text-sm font-semibold text-slate-700 bg-white hover:bg-slate-50 hover:text-[#003996] border border-slate-200/90 rounded-xl shadow-2xs transition-all"
      >
        <ArrowLeft size={15} />
        <span>Back to Opportunities</span>
      </button>
    </div>
  );
};

export default BackButton;
