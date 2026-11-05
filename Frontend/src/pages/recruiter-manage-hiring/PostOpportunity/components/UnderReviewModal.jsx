import { useNavigate } from 'react-router-dom';
import { ArrowRight, Megaphone } from 'lucide-react';
import blueTick from '../../../../assets/webp/tick_logo.webp';
import new1 from '../../../../assets/webp/green.webp';
import new2 from '../../../../assets/webp/blue.webp';

const UnderReviewModal = ({ isOpen, onClose, title, type = 'Internship' }) => {
  const navigate = useNavigate();

  if (!isOpen) return null;

  let displayTitle = title?.trim();

  if (!displayTitle) {
    if (type === 'Job') {
      displayTitle = 'Software Engineer';
    } else {
      displayTitle = 'UI/UX Designer Intern';
    }
  }

  const handleGoToDashboard = () => {
    if (onClose) onClose();
    navigate('/recruiter-manage-hiring/dashboard');
  };

  const handleViewPublishedPosting = () => {
    if (onClose) onClose();
    navigate('/recruiter-manage-hiring/dashboard');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs transition-opacity animate-fade-in">
      <div className="bg-white rounded-[28px] p-5 sm:p-8 max-w-[480px] w-full shadow-2xl relative flex flex-col items-center text-center">
        {/* Main Checkmark Badge */}
        <div className="mb-3">
          <img
            src={blueTick}
            alt="Under Review"
            className="w-[140px] h-[135px] sm:w-[170px] sm:h-[165px] object-contain"
          />
        </div>

        {/* Heading */}
        <h2 className="text-xl sm:text-[26px] font-bold text-gray-900 tracking-tight">
          {type} Under Review
        </h2>

        {/* Blue Accent Line under Title */}
        <div className="w-[140px] sm:w-[180px] h-[3px] bg-[#005DF6] rounded-full mt-2 mb-4 mx-auto" />

        {/* Subtext Description */}
        <p className="text-black text-xs sm:text-base leading-relaxed max-w-[390px] mb-6">
          Your{' '}
          <span className="text-[#005DF6] font-semibold">
            &lsquo;{displayTitle}&rsquo;
          </span>{' '}
          listing has been submitted. We will review and publish it within{' '}
          <span className="text-[#005DF6] font-semibold">48-72 hours .</span>
        </p>

        {/* Action Buttons */}
        <div className="w-full flex flex-col gap-3">
          <button
            type="button"
            onClick={handleGoToDashboard}
            className="w-full py-3 px-6 rounded-xl bg-[#003996] hover:bg-[#002A6A] text-white font-semibold text-sm transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>Go to Dashboard</span>
            <ArrowRight size={16} />
          </button>

          <button
            type="button"
            onClick={handleViewPublishedPosting}
            className="w-full py-2.5 px-6 rounded-xl border border-gray-200 text-gray-700 hover:bg-gray-50 font-medium text-sm transition-all cursor-pointer"
          >
            View My Listings
          </button>
        </div>
      </div>
    </div>
  );
};

export default UnderReviewModal;
