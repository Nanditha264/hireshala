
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
    <div className={`w-full max-w-[430px] sm:max-w-[1395px] mx-auto px-2 sm:px-4 md:px-0 mt-3 sm:mt-6 mb-3 sm:mb-4 flex justify-start ${className}`}>
      <button
        type="button"
        onClick={handleClick}
        className="flex cursor-pointer items-center gap-1.5 px-2.5 sm:px-3 py-1.5 text-xs sm:text-sm font-medium text-blue-600 border border-blue-300 bg-blue-50 hover:bg-blue-100 rounded-sm transition-all ml-0"
      >
        <ArrowLeft size={14} /> Back
      </button>
    </div>
  );
};

export default BackButton;

