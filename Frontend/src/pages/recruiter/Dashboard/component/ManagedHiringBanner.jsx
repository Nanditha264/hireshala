import { useState, useEffect } from 'react';
import banner1 from '../../../../assets/icons/manage_hiring1.svg';
import banner2 from '../../../../assets/icons/manage_hiring2.svg';
import banner3 from '../../../../assets/icons/manage_hiring3.svg';
import banner5 from '../../../../assets/icons/manage_hiring5.svg';
import banner6 from '../../../../assets/icons/manage_hiring6.svg';
import mobileBanner from '../../../../assets/icons/mobile_manage_hiring.svg';
import talentCard from '../../../../assets/images/dash_banner1.svg';
import ManagedHiringModal from './ManagedHiringModal';
import SuccessModal from './SuccessModal';

const ManagedHiringBanner = () => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isTransitioning, setIsTransitioning] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);
    const [isPaused, setIsPaused] = useState(false);
    const banners = [banner1, banner2, banner3, banner5, banner6];
    const extendedBanners = [...banners, banners[0]]; 

    useEffect(() => {
        if (isPaused) return;

        const timer = setInterval(() => {
            setIsTransitioning(true);
            setCurrentIndex((prevIndex) => prevIndex + 1);
        }, 5000); // 5 seconds

        return () => clearInterval(timer);
    }, [isPaused]);

    useEffect(() => {
        if (currentIndex === extendedBanners.length - 1) {
            const timeout = setTimeout(() => {
                setIsTransitioning(false);
                setCurrentIndex(0);
            }, 700);
            
            return () => clearTimeout(timeout);
        }
    }, [currentIndex, extendedBanners.length]);

    const handleEnquireClick = () => {
        setIsModalOpen(true);
    };

    const handleEnquirySuccess = () => {
        setIsModalOpen(false);
        setIsSuccessModalOpen(true);
    };

    return (
        <>
            {/* Mobile View */}
            <div 
                className="block md:hidden w-full relative" 
            >
                <img src={mobileBanner} alt="Managed Hiring Mobile" className="w-full h-auto rounded-xl" />
                
                {/* Invisible button over Enquire Now */}
                <button
                    type="button"
                    className="absolute z-20 cursor-pointer"
                    style={{
                        left: '4%', 
                        bottom: '12%', 
                        width: '28%', 
                        height: '22%'
                    }}
                    onClick={handleEnquireClick}
                    title="Enquire Now"
                    aria-label="Enquire Now"
                />

                <img 
                    src={talentCard} 
                    alt="Talent Sourcing Card" 
                    className="absolute z-10 w-[14%] xs:w-[12%] sm:w-[10%] h-auto drop-shadow-sm"
                    style={{ top: '15%', right: '19%' }}
                />
            </div>

            {/* Desktop View (Carousel) */}
            <div 
                className="hidden md:block w-full aspect-1032/315 rounded-xl overflow-hidden relative group bg-transparent"
                onMouseEnter={() => setIsPaused(true)}
                onMouseLeave={() => setIsPaused(false)}
            >
                <div
                    className={`flex h-full ${isTransitioning ? 'transition-transform duration-700 ease-in-out' : ''}`}
                    style={{ transform: `translateX(-${currentIndex * 100}%)` }}
                >
                    {extendedBanners.map((banner, index) => (
                        <div key={`managed-banner-slide-${index}`} className="w-full h-full shrink-0 flex relative">
                            <img
                                src={banner}
                                alt={`Managed Hiring Banner ${(index % banners.length) + 1}`}
                                className="w-full h-full object-cover block m-0 p-0"
                            />
                            <button
                                type='button'
                                className="absolute z-30 cursor-pointer"
                                style={{
                                    left: '4.8%',
                                    bottom: '10%',
                                    width: '18%',
                                    height: '18%'
                                }}
                                onClick={handleEnquireClick}
                                title="Enquire Now"
                                aria-label="Enquire Now"
                            />
                        </div>
                    ))}
                </div>

            </div>

            {/* Modal Overlays (Shared) */}
            {isModalOpen && (
                <ManagedHiringModal 
                    onClose={() => setIsModalOpen(false)} 
                    onSuccess={handleEnquirySuccess} 
                />
            )}
            
            {isSuccessModalOpen && (
                <SuccessModal onClose={() => setIsSuccessModalOpen(false)} />
            )}
        </>
    );
};

export default ManagedHiringBanner;
