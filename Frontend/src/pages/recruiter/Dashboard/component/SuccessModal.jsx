import { X, Check, Phone, Mail } from 'lucide-react';

const SuccessModal = ({ onClose }) => {

    // const phoneNumber = localStorage.getItem("phone")
    // const emailAddress = localStorage.getItem("email")

    return (
        <div className="fixed inset-0 z-100 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <div className="bg-white rounded-3xl w-full max-w-125 shadow-2xl relative overflow-hidden animate-in fade-in zoom-in duration-300">
                <div className="relative p-8 md:p-10 flex flex-col items-center text-center">
                    <button
                        type="button"
                        onClick={onClose}
                        className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center text-gray-400 hover:text-gray-600 hover:bg-gray-50 transition-colors absolute top-6 right-6 md:top-8 md:right-8"
                        aria-label="Close modal"
                    >
                        <X size={16} />
                    </button>

                    <div className="mt-4 mb-8 relative">
                        <div className="w-24 h-24 bg-[#E8F8EC] rounded-full flex items-center justify-center relative z-10">
                            <Check size={48} strokeWidth={3} className="text-[#22C55E]" />
                        </div>

                        <div className="absolute top-2.5 right-[-15px] w-2 h-2 bg-[#8FA7FB] rounded-full"></div>
                        <div className="absolute top-[-5px] left-[15px] w-1.5 h-1.5 bg-[#8FA7FB] rounded-full"></div>
                        <div className="absolute bottom-5 left-[-20px] w-1.5 h-1.5 bg-[#8FA7FB] rounded-full opacity-60"></div>
                        <div className="absolute bottom-2.5 right-[-25px] w-1 h-1 bg-[#8FA7FB] rounded-full opacity-60"></div>
                    </div>

                    <h2 className="text-[28px] font-bold text-[#001D4A] mb-2">Thank You!</h2>
                    <h3 className="text-[15px] font-semibold text-[#111827] mb-3">
                        Your enquiry has been submitted successfully.
                    </h3>
                    <p className="text-[14px] text-[#6B7280] leading-relaxed mb-8 max-w-90">
                        Our team will get back to you as soon as possible. Meanwhile, feel free to reach us directly.
                    </p>

                    <div className="w-full h-px bg-gray-100 mb-8"></div>

                    <div className="w-full flex flex-col gap-6 text-left max-w-90">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-[#F0F5FF] rounded-full flex items-center justify-center shrink-0">
                                <Phone size={20} className="text-[#0165FF]" />
                            </div>
                            <div>
                                <p className="text-[13px] text-[#6B7280] mb-0.5">Call Us</p>
                                <p className="text-[16px] font-bold text-[#001D4A]">+91 11-4099-3101</p>
                            </div>
                        </div>

                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-[#F0F5FF] rounded-full flex items-center justify-center shrink-0">
                                <Mail size={20} className="text-[#0165FF]" />
                            </div>
                            <div>
                                <p className="text-[13px] text-[#6B7280] mb-0.5">Email Us</p>
                                <p className="text-[16px] font-bold text-[#001D4A]">support@hireshala.com</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="absolute inset-0 z-[-1]"></div>
        </div>
    );
};

export default SuccessModal;
