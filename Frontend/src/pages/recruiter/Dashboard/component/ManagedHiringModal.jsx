import { useState } from 'react';
import { X, User, Briefcase, Building, Phone, Mail, Send, Users } from 'lucide-react';
import toast from 'react-hot-toast';
import { reqEnq } from '../../../../services/recuriter/recruiter-enq';

const InputField = ({ label, required, icon: Icon, placeholder, type = "text", name, value, onChange, error, maxLength }) => (
    <div className="mb-4 md:mb-5">
        <label className="block text-[#374151] text-[13px] font-medium mb-2">
            {label} {required && <span className="text-red-500">*</span>}
        </label>
        <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Icon size={18} className={`${error ? 'text-red-500' : 'text-[#9CA3AF]'}`} />
            </div>
            <input
                type={type}
                name={name}
                value={value}
                onChange={onChange}
                maxLength={maxLength}
                className={`w-full pl-11 pr-4 py-3 bg-[#F9FAFB] border rounded-xl text-[14px] text-[#111827] focus:outline-none focus:ring-2 transition-all placeholder-[#9CA3AF] ${error
                    ? 'border-red-500 focus:ring-red-500/20'
                    : 'border-[#F3F4F6] focus:ring-[#0165FF]/20 focus:border-[#0165FF]'
                    }`}
                placeholder={placeholder}
            />
        </div>
        {error && <p className="text-red-500 text-[11px] mt-1.5 ml-1 font-medium">{error}</p>}
    </div>
);

const ManagedHiringModal = ({ onClose, onSuccess }) => {
    const [formData, setFormData] = useState({
        name: '',
        designation: '',
        company: '',
        phone: '',
        email: ''
    });

    const [errors, setErrors] = useState({});
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        let newValue = value;
        if (name === 'name' || name === 'designation') {
            newValue = value.replace(/[^a-zA-Z\s]/g, '');
        } else if (name === 'phone') {
            newValue = value.replace(/[^0-9]/g, '');
        }
        setFormData(prev => ({ ...prev, [name]: newValue }));
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: '' }));
        }
    };

    const handleSubmit = async () => {
        const newErrors = {};

        if (!formData.name.trim()) newErrors.name = 'Name is required';
        if (!formData.designation.trim()) newErrors.designation = 'Designation is required';
        if (!formData.company.trim()) newErrors.company = 'Company name is required';

        if (!formData.phone) {
            newErrors.phone = 'Contact number is required';
        } else if (formData.phone.length !== 10) {
            newErrors.phone = 'Contact number must be exactly 10 digits';
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!formData.email) {
            newErrors.email = 'Email is required';
        } else if (!emailRegex.test(formData.email)) {
            newErrors.email = 'Please enter a valid email address';
        } else if (!formData.email.toLowerCase().endsWith('.com') && !formData.email.toLowerCase().endsWith('.in')) {
            newErrors.email = 'Email must end with .com or .in';
        }

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            toast.error("Please fill in all required fields correctly");
            return;
        }

        setIsSubmitting(true);
        const loadingToast = toast.loading("Submitting your enquiry...");

        try {
            // Prepare data for API
            const apiData = {
                recruiterFullName: formData.name,
                designation: formData.designation,
                companyName: formData.company,
                contactNumber: formData.phone,
                officialEmail: formData.email
            };

            console.log("Submitting enquiry with data:", apiData);
            const result = await reqEnq(apiData);
            console.log("API Response:", result);

            toast.dismiss(loadingToast);

            if (result.success) {
                toast.success("Your enquiry has been submitted successfully! We'll get back to you soon.", {
                    duration: 4000,
                    icon: "✅",
                });


                // Call success callback
                setTimeout(() => {
                    onSuccess();
                }, 1000);
            } else {
                toast.error(result.message || "Failed to submit enquiry. Please try again.", {
                    duration: 4000,
                });
            }
        } catch (error) {
            toast.dismiss(loadingToast);
            console.error("Enquiry submission error:", error);
            toast.error("An error occurred. Please try again later.", {
                duration: 4000,
            });
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-3 md:p-4 bg-black/50 backdrop-blur-sm">
            <div
                className="bg-white rounded-[20px] md:rounded-[24px] w-full max-w-[640px] shadow-2xl relative flex flex-col overflow-hidden max-h-[75vh] md:max-h-[90vh] animate-in fade-in zoom-in duration-200"
            >
                {/* Header */}
                <div className="px-5 py-5 md:px-8 md:pt-8 md:pb-6 border-b border-gray-100 flex flex-col md:flex-row md:items-start gap-3 md:gap-4 shrink-0 bg-white z-10">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 md:w-16 md:h-16 rounded-xl md:rounded-2xl bg-[#0165FF] flex items-center justify-center shrink-0 shadow-lg shadow-blue-500/30">
                            <Users className="text-white w-6 h-6 md:w-7 md:h-7" />
                        </div>
                        <h2 className="text-[18px] md:hidden font-bold text-[#111827] leading-tight pr-6">Enquire about Managed Hiring</h2>
                    </div>
                    <div className="flex-1 pt-1 md:pt-1">
                        <h2 className="hidden md:block text-[22px] font-bold text-[#111827] leading-tight mb-2">Enquire about Managed Hiring</h2>
                        <p className="text-[13px] md:text-[14px] text-[#6B7280] leading-relaxed pr-2 md:pr-8">
                            Get personalized enterprise hiring solutions tailored to your recruitment needs.
                        </p>
                    </div>
                    <button
                        onClick={onClose}
                        className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center text-gray-400 hover:text-gray-600 hover:bg-gray-50 transition-colors absolute top-4 right-4 md:top-8 md:right-8 z-20"
                        aria-label="Close modal"
                    >
                        <X size={16} />
                    </button>
                </div>

                {/* Body Form */}
                <div className="px-5 py-5 md:p-8 bg-white overflow-y-auto">
                    <InputField
                        label="Recruiter Full Name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        error={errors.name}
                        required
                        icon={User}
                        placeholder="Enter recruiter full name"
                    />
                    <InputField
                        label="Designation"
                        name="designation"
                        value={formData.designation}
                        onChange={handleChange}
                        error={errors.designation}
                        required
                        icon={Briefcase}
                        placeholder="Enter designation"
                    />
                    <InputField
                        label="Company Name"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        error={errors.company}
                        required
                        icon={Building}
                        placeholder="Enter company name"
                    />

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-0">
                        <InputField
                            label="Contact Number"
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            error={errors.phone}
                            maxLength={10}
                            required
                            icon={Phone}
                            placeholder="Enter 10-digit number"
                        />
                        <InputField
                            label="Official Email ID"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            error={errors.email}
                            required
                            icon={Mail}
                            type="email"
                            placeholder="Enter official email ID"
                        />
                    </div>

                    <button
                        onClick={handleSubmit}
                        disabled={isSubmitting}
                        type="button"
                        style={{ background: 'linear-gradient(180deg, #003996 0%, #005DF6 100%)' }}
                        className="w-full mt-2 text-white hover:opacity-90 py-3.5 rounded-xl font-medium text-[15px] flex items-center justify-center gap-2 transition-all shadow-md shadow-blue-500/20 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {isSubmitting ? 'Submitting...' : 'Submit Enquiry'}
                        {!isSubmitting && <Send size={16} className="mb-0.5" />}
                    </button>
                </div>
            </div>

            <div className="absolute inset-0 z-[-1]"></div>
        </div>
    );
};

export default ManagedHiringModal;
