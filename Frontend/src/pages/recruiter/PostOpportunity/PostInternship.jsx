import  { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Briefcase, Users, Clock, Building, Grid3X3, MapPin, Calendar } from 'lucide-react';
import RecuriterNavbar from "../Navbar/RecuriterNavbar";
import RichTextArea from './components/RichTextArea';
import CustomSelect from './components/CustomSelect';
import BackButton from './components/BackButton';
import PageHeader from './components/PageHeader';
import PostingPlanSelector from './components/PostingPlanSelector';
import SkillsSection from './components/SkillsSection';
import FormFooter from './components/FormFooter';
import UnderReviewModal from './components/UnderReviewModal';
import { createInternship, updateInternship } from '../../../services/recuriter/recruiter-internship';
import toast from 'react-hot-toast';
import usePostingQuota from '../../../hooks/usePostingQuota';
// importing....

// Helper to parse stringified JSON safely
const safeParse = (val) => {
  if (typeof val === 'string') {
    try { return JSON.parse(val); } catch (e) { }
  }
  return val;
};

const parseLocationString = (loc) => {
  if (!loc) return '';
  if (typeof loc === 'string') return loc;
  const parts = [];
  if (loc.city) parts.push(loc.city);
  if (loc.state) parts.push(loc.state);
  return parts.join(', ');
};

const cleanItemStr = (val) => {
  if (Array.isArray(val)) {
    return val.map((s) => (typeof s === "string" ? s.replace(/<[^>]*>?/gm, "").trim() : s)).filter(Boolean).join("\n");
  }
  if (typeof val === "string" && val.trim()) {
    if (val.includes("<p>") || val.includes("<li>")) {
      return val
        .split(/<\/(?:p|li)>/i)
        .map((s) => s.replace(/<[^>]*>?/gm, "").trim())
        .filter(Boolean)
        .join("\n");
    }
    return val;
  }
  return "";
};

const joinArr = (primary, fallback) => {
  return cleanItemStr(primary) || cleanItemStr(fallback) || "";
};

const getStipendVal = (editItem, key) => {
  const parsedStipend = safeParse(editItem?.stipend);
  const parsedPackage = safeParse(editItem?.package);

  const altKey = key === 'min' ? 'minCTC' : 'maxCTC';
  const altKey2 = key === 'min' ? 'stipendMin' : 'stipendMax';

  if (parsedStipend && typeof parsedStipend === 'object') {
    if (parsedStipend[key] != null && parsedStipend[key] !== 0) return String(parsedStipend[key]);
    if (parsedStipend[altKey] != null && parsedStipend[altKey] !== 0) return String(parsedStipend[altKey]);
  }

  if (parsedPackage && typeof parsedPackage === 'object') {
    if (parsedPackage[key] != null && parsedPackage[key] !== 0) return String(parsedPackage[key]);
    if (parsedPackage[altKey] != null && parsedPackage[altKey] !== 0) return String(parsedPackage[altKey]);
  }

  if (editItem?.[altKey2] != null && editItem[altKey2] !== 0) return String(editItem[altKey2]);

  return '';
};

// Extracted format initial form data to reduce complexity
const getInitialFormData = (editItem) => {
  if (!editItem) return null;

  let wMode = 'On-site';
  const itemMode = (editItem.workMode || editItem.mode || '').toUpperCase();
  if (itemMode === 'REMOTE') wMode = 'Remote';
  else if (itemMode === 'HYBRID') wMode = 'Hybrid';

  const mappedIncentives = { informalDressCode: false, certificate: false, flexibleHours: false, letterOfRec: false, fiveDaysAWeek: false, freeSnacks: false };
  const perksArr = Array.isArray(editItem.perks) ? editItem.perks : (Array.isArray(editItem.employeeBenefits) ? editItem.employeeBenefits : []);
  perksArr.forEach(p => { if (typeof p === 'string' && p in mappedIncentives) mappedIncentives[p] = true; });

  const deadlineVal = editItem.applicationDeadline || editItem.applicationEndDate || editItem.deadline;
  let formattedDeadline = '';
  if (deadlineVal) {
    try {
      formattedDeadline = new Date(deadlineVal).toISOString().split('T')[0];
    } catch (e) {
      formattedDeadline = String(deadlineVal).split('T')[0];
    }
  }

  const formData = {
    title: editItem.title || '',
    openings: (editItem.numberOfOpenings ?? editItem.openings ?? '').toString(),
    duration: editItem.internshipDuration || editItem.duration || editItem.experience || '',
    location: parseLocationString(editItem.location),
    deadline: formattedDeadline,
    aboutRole: editItem.aboutTheRole || editItem.aboutRole || editItem.description || '',
    rolesResp: joinArr(editItem.rolesAndResponsibilities, editItem.roleResponsibilities),
    requirements: joinArr(editItem.requirements, ''),
    preferredQual: joinArr(editItem.preferredQualification, editItem.preferredQualifications),
    eligibility: joinArr(editItem.eligibility, ''),
    additionalInfo: editItem.additionalInfo || '',
    internshipType: ['Paid', 'Unpaid'].includes(editItem.internshipType) ? editItem.internshipType : 'Paid',
    stipendMin: getStipendVal(editItem, 'min'),
    stipendMax: getStipendVal(editItem, 'max'),
    additionalPerks: editItem.additionalPerks || editItem.additionalEmployeeBenefits || editItem.additionalCompensation || ''
  };

  return {
    formData,
    workMode: wMode,
    department: editItem.department || '',
    category: editItem.category || '',
    skills: Array.isArray(editItem.skills) ? editItem.skills : [],
    incentives: mappedIncentives
  };
};

// Extracted payload formatter to reduce complexity
const buildPayload = (stateData, statusType = "UNDER_REVIEW", postingPlan = "free") => {
  const { formData, workMode, department, category, skills, incentives } = stateData;
  let mode = "REMOTE";
  if (workMode === "On-site" || workMode === "ONSITE") mode = "ONSITE";
  else if (workMode === "Hybrid" || workMode === "HYBRID") mode = "HYBRID";

  const perksArray = Object.keys(incentives).filter((k) => incentives[k]);

  return {
    title: formData.title || "Internship Opportunity",
    workMode: mode,
    numberOfOpenings: Math.max(1, Number(formData.openings) || 1),
    internshipDuration: formData.duration || "3 Months",
    department: department || "Engineering",
    category: category || "Software Development",
    location: formData.location || "India",
    applicationDeadline: formData.deadline ? new Date(formData.deadline).toISOString() : new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
    aboutRole: formData.aboutRole || "Join our team as an intern to build scalable products.",
    rolesAndResponsibilities: formData.rolesResp || "Design, develop, and maintain web application components.",
    requirements: formData.requirements || "Pursuing or completed a Bachelor's degree in CS or related field.",
    preferredQualification: formData.preferredQual || "Hands-on experience with modern Web development frameworks.",
    eligibility: formData.eligibility || "Open to freshers and early-career developers.",
    additionalInfo: formData.additionalInfo || "",
    skills: skills.length > 0 ? skills : ["React.js", "JavaScript"],
    internshipType: formData.internshipType || "Paid",
    stipend: {
      min: Number(formData.stipendMin) || 0,
      max: Number(formData.stipendMax) || 0,
    },
    perks: perksArray,
    additionalPerks: formData.additionalPerks || "",
    postingPlan,
    plan: postingPlan === "premium" ? "PREMIUM" : "FREE",
    status: statusType,
  };
};

const saveInternshipOpportunity = async (editItem, isEditing, payload) => {
  if (isEditing) {
    return await updateInternship(editItem._id || editItem.id, payload);
  }
  return await createInternship(payload);
};

const RECOMMENDED_SKILLS = ['HTML', 'CSS', 'Tailwind CSS', 'Redux', 'REST API', 'Next.js', 'Docker', 'GraphQL', 'PostgreSQL', 'Kubernetes', 'Python', 'Figma'];
const DEPARTMENT_OPTIONS = ['Engineering', 'Marketing', 'Design', 'Sales', 'HR', 'Finance', 'Operations', 'Customer Support', 'Legal', 'Business Development', 'Content & Communications', 'Quality Assurance', 'Supply Chain & Logistics', 'Research & Development', 'Administration'];
const CATEGORY_OPTIONS = ['Quantum Computing', 'AR/VR (Augmented & Virtual Reality)', 'Internet of Things (IoT)', 'Network Engineering', 'Cloud Computing', 'Data Analytics', 'Software Development', 'Web Development', 'Mobile App Development', 'Artificial Intelligence (AI)', 'Machine Learning (ML)', 'Data Science', 'Ethical Hacking', 'System Administration', 'Database Administration', 'Data Engineering', 'DevOps', 'Cybersecurity', 'Blockchain', 'UI/UX Design', 'Game Development', 'Embedded Systems', 'Robotics', 'Big Data', 'Natural Language Processing (NLP)', 'Computer Vision', 'E-commerce', 'FinTech', 'EdTech', 'HealthTech'];
const DURATION_OPTIONS = ['2 Months', '3 Months', '6 Months'];
const INTERNSHIP_TYPE_OPTIONS = ['Paid', 'Unpaid'];

// MAIN PAGE COMPONENT
export default function PostInternship() {
  const navigate = useNavigate();
  const location = useLocation();
  const editItem = location.state?.editItem || null;
  const isEditing = Boolean(editItem);
  const postingQuota = usePostingQuota();
  // Navigation & Toggle State
  const [activeTab, setActiveTab] = useState('internship'); // 'jobs' | 'internship'
  const [postingPlan, setPostingPlan] = useState('free');
  const [workMode, setWorkMode] = useState('On-site'); // 'On-site' | 'Hybrid' | 'Remote'
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [stipendError, setStipendError] = useState('');
  const [isScrolled, setIsScrolled] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  // Form Fields State
  const [formData, setFormData] = useState({ title: '', openings: '', duration: '', location: '', deadline: '', aboutRole: '', rolesResp: '', requirements: '', preferredQual: '', eligibility: '', additionalInfo: '', internshipType: '', stipendMin: '', stipendMax: '', additionalPerks: '' });
  // Department & Category State
  const [department, setDepartment] = useState('');
  const [category, setCategory] = useState('');
  // Skills & Incentives State
  const [skills, setSkills] = useState([]);
  const [skillInput, setSkillInput] = useState('');
  const [incentives, setIncentives] = useState({ informalDressCode: false, certificate: false, flexibleHours: false, letterOfRec: false, fiveDaysAWeek: false, freeSnacks: false, });

  // Populate form if editing
  useEffect(() => {
    if (editItem) {
      const statusStr = String(editItem.status || editItem.rawStatus || "").toUpperCase();
      if (statusStr && statusStr !== "DRAFT" && statusStr !== "REJECT" && statusStr !== "REJECTED") {
        alert("Only draft or rejected listings can be edited.");
        navigate("/recruiter/internships", { replace: true });
        return;
      }
      if (editItem.postingPlan || editItem.plan) {
        setPostingPlan((editItem.postingPlan || editItem.plan).toLowerCase());
      }
    }
    const initialData = getInitialFormData(editItem);
    if (initialData) {
      setFormData(initialData.formData);
      setWorkMode(initialData.workMode);
      setDepartment(initialData.department);
      setCategory(initialData.category);
      setSkills(initialData.skills);
      setIncentives(initialData.incentives);
    }
  }, [editItem, navigate]);

  // Handlers
  const handleInputChange = (field, value) => { setFormData((prev) => { const nextData = { ...prev, [field]: value }; validateStipend(nextData.stipendMin, nextData.stipendMax, nextData.internshipType); return nextData; }); };
  const validateStipend = (minStr, maxStr, type) => {
    if (type !== 'Paid') { setStipendError(''); return true; }
    const min = minStr ? Number(minStr) : 0;
    const max = maxStr ? Number(maxStr) : 0;
    if (minStr && maxStr && max <= min) { setStipendError('Maximum stipend must be greater than minimum stipend.'); return false; }
    setStipendError(''); return true;
  };
  const handleInternshipTypeChange = (value) => { handleInputChange('internshipType', value); if (value === 'Unpaid') { handleInputChange('stipendMin', ''); handleInputChange('stipendMax', ''); setStipendError(''); } };
  const handleNumericInputChange = (field, value, maxLength) => {
    const sanitizedValue = value.replace(/\D/g, '').slice(0, maxLength);
    handleInputChange(field, sanitizedValue);
  };
  const handleIncentiveToggle = (key) => { setIncentives((prev) => ({ ...prev, [key]: !prev[key] })); };
  const isPaidInternship = formData.internshipType === 'Paid';
  const addSkill = (skill) => {
    const sanitized = skill.replace(/\d/g, '').trim();
    if (sanitized && !skills.includes(sanitized)) { setSkills([...skills, sanitized]); setSkillInput(''); }
  };
  const removeSkill = (skillToRemove) => { setSkills(skills.filter((skill) => skill !== skillToRemove)); };
  const handleTabChange = (tab) => { if (tab === 'jobs' || tab === 'job') { navigate('/recruiter/post-job'); } else { setActiveTab('internship'); } };

  const formatPayload = (statusType = "UNDER_REVIEW") => {
    return buildPayload({ formData, workMode, department, category, skills, incentives }, statusType, postingPlan);
  };

  const [isSavingDraft, setIsSavingDraft] = useState(false);

  const handleSaveDraft = async () => {
    if (isSavingDraft || submitting) return;
    setIsSavingDraft(true);
    const payload = formatPayload("DRAFT");
    try {
      const res = await saveInternshipOpportunity(editItem, isEditing, payload);
      if (res.success) {
        toast.success("Internship draft saved successfully!");
        navigate('/recruiter/internships');
      } else {
        toast.error(res.message || "Failed to save draft.");
      }
    } catch (err) {
      toast.error("An error occurred: " + err.message);
    } finally {
      setIsSavingDraft(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.openings || Number(formData.openings) <= 0) {
      toast.error("Number of Openings must be at least 1.");
      return;
    }
    const isStipendValid = validateStipend(formData.stipendMin, formData.stipendMax, formData.internshipType);
    if (!isStipendValid) return;

    const payload = formatPayload("UNDER_REVIEW");
    setSubmitting(true);
    const res = await saveInternshipOpportunity(editItem, isEditing, payload);
    setSubmitting(false);

    if (res.success) {
      setIsModalOpen(true);
    } else {
      const errFallback = isEditing ? "Failed to update internship." : "Failed to post internship.";
      toast.error(res.message || errFallback);
    }
  };
  // Scroll listener to change back button
  useEffect(() => {
    const handleScroll = () => { setIsScrolled(window.scrollY > 100); };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);


  return (
    <div className="min-h-screen w-full flex flex-col items-center pb-20 text-gray-800 antialiased overflow-x-hidden" style={{ background: 'linear-gradient(345.59deg, #E5EAF1 15.56%, #FFFFFF 78.29%)' }} >
      <RecuriterNavbar toggleSidebar={() => { }} />
      <div className="w-full"> <BackButton />
        <main className="w-full max-w-[430px] sm:max-w-[1142px] mx-auto px-2 sm:px-4 md:px-0 mt-0">
          <PageHeader
            activeTab={activeTab}
            subtitle="Share your internship and connect with right talent"
            onTabChange={handleTabChange}
            showTabs={false}
          />
          <PostingPlanSelector
            opportunityType="internship"
            onTypeChange={(type) => {
              if (type === 'jobs' || type === 'job') {
                navigate('/recruiter/post-job');
              }
            }}
            selectedPlan={postingPlan}
            onPlanChange={setPostingPlan}
            quota={postingQuota}
          />
          {/* ---------------- MAIN FORM CARD ---------------- */}
          <form id="post-internship-form" onSubmit={handleSubmit} className="w-full bg-transparent sm:bg-white rounded-none sm:rounded-[28px] border-0 sm:border sm:border-[#C3C6D5] p-0 sm:p-6 md:p-10 shadow-none sm:shadow-sm" >
            <h2 className="text-3xl sm:text-3xl font-bold text-[#012C95] mb-4 sm:mb-6">{isEditing ? 'Edit Internship' : 'Internship Details'}</h2>
            {/* Section: Basic Info */}
            <div className="mb-8">
              {/* Internship Title */}
              <div className="mb-6">
                <label htmlFor="title" className="block text-sm font-bold text-gray-800 mb-1.5"> Internship Title <span className="text-red-500">*</span> </label>
                <div className="relative"> <Briefcase size={18} className="absolute left-3.5 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  <input id="title" type="text" placeholder="e.g. Marketing Intern" value={formData.title} maxLength={50} onChange={(e) => handleInputChange('title', e.target.value)} className="w-full min-h-[48px] bg-[#F8FAFE] border border-[#D7DFEA] rounded-[14px] pl-10 pr-4 py-2.5 text-sm text-gray-700 focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none transition-all shadow-sm" required />
                </div>
                <span className="text-[11px] text-gray-400 mt-1 block"> Be specific — clear titles attract better applicants </span>
              </div>
              {/* Work Mode Toggle */}
              <fieldset className="mb-6 border-none p-0 m-0">
                <legend className="block text-sm font-semibold text-gray-800 mb-2">
                  Work Mode <span className="text-red-500">*</span>
                </legend>
                <div className="flex flex-wrap gap-2.5"> {['On-site', 'Hybrid', 'Remote'].map((mode) => (
                  <button key={mode} type="button" onClick={() => setWorkMode(mode)} className={`flex-1 sm:flex-none justify-center px-4 sm:px-6 py-2.5 rounded-full text-sm font-bold transition-all border-2 ${workMode === mode ? 'bg-[#F3F6FB] text-blue-600 border-blue-500' : 'bg-white text-gray-500 border-gray-200 hover:border-gray-300'}`} > {mode} </button>
                ))} </div> </fieldset>
              {/* Grid: Openings, Duration, Department, Category */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5 mb-6">
                {/* Number of Openings */}
                <div> <label htmlFor="openings" className="block text-sm font-semibold text-gray-800 mb-1.5"> Number of Openings <span className="text-red-500">*</span> </label>
                  <div className="relative">
                    <Users size={18} className="absolute left-3.5 top-1/2 transform -translate-y-1/2 text-gray-400" />
                    <input id="openings" type="text" inputMode="numeric" placeholder="e.g. 5" value={formData.openings}
                      onChange={(e) => { const sanitizedValue = e.target.value.split('').filter((char) => char >= '0' && char <= '9').join(''); handleInputChange('openings', sanitizedValue); }} className="w-full min-h-[48px] bg-[#F8FAFE] border border-[#D7DFEA] rounded-[14px] pl-10 pr-4 py-2.5 text-sm text-gray-700 focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none transition-all shadow-sm" required />
                  </div>
                </div>
                {/* Internship Duration - Custom Dropdown */}
                <CustomSelect label="Internship Duration" value={formData.duration} onChange={(val) => handleInputChange('duration', val)} placeholder="Select Duration" icon={Clock} options={DURATION_OPTIONS} required={true} />
                {/* Department / Team - Custom Dropdown */}
                <CustomSelect label="Department / Team" value={department} onChange={setDepartment} placeholder="Select Department" icon={Building} options={DEPARTMENT_OPTIONS} required={true} />
                {/* Domain / Category - Custom Dropdown */}
                <CustomSelect label="Domain / Category" value={category} onChange={setCategory} placeholder="Select Category" icon={Grid3X3} options={CATEGORY_OPTIONS} required={false} />
              </div>
              {/* Grid: Location, Deadline */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5">
                {/* Location */}
                <div> <label htmlFor="location" className="block text-sm font-bold text-gray-800 mb-1.5"> Location <span className="text-red-500">*</span> </label>
                  <div className="relative">
                    <MapPin size={18} className="absolute left-3.5 top-1/2 transform -translate-y-1/2 text-gray-400" />
                    <input id="location" type="text" placeholder="Complete Office Address" value={formData.location} maxLength={50} onChange={(e) => handleInputChange('location', e.target.value)} className="w-full min-h-[48px] bg-[#F8FAFE] border border-[#D7DFEA] rounded-[14px] pl-10 pr-4 py-2.5 text-sm text-gray-700 focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none transition-all shadow-sm" required />
                  </div>
                </div>
                {/* Application Deadline */}
                <div> <label htmlFor="deadline" className="block text-sm font-bold text-gray-800 mb-1.5"> Application Deadline </label>
                  <div className="relative">
                    <Calendar size={18} className="absolute left-3.5 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none" />
                    <input id="deadline" type="date" min={new Date().toISOString().split('T')[0]} value={formData.deadline} onChange={(e) => handleInputChange('deadline', e.target.value)} onClick={(e) => e.currentTarget.showPicker?.()} className="w-full min-h-[48px] bg-[#F8FAFE] border border-[#D7DFEA] rounded-[14px] pl-10 pr-4 py-2.5 text-sm text-gray-700 focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none transition-all shadow-sm [&::-webkit-calendar-picker-indicator]:cursor-pointer [&::-webkit-calendar-picker-indicator]:opacity-100" />
                  </div>
                </div>
              </div>
            </div>
            {/* Section: Internship Description */}
            <div className="mb-8">
              <h3 className="text-xl font-extrabold text-gray-900 mb-5">Internship Description</h3>
              <RichTextArea label="About the Role" value={formData.aboutRole} onChange={(val) => handleInputChange('aboutRole', val)} />
              <RichTextArea label="Roles and Responsibility" value={formData.rolesResp} onChange={(val) => handleInputChange('rolesResp', val)} />
              <RichTextArea label="Requirements" value={formData.requirements} onChange={(val) => handleInputChange('requirements', val)} />
              <RichTextArea label="Preferred qualification" value={formData.preferredQual} onChange={(val) => handleInputChange('preferredQual', val)} />
              <RichTextArea label="Eligibility" value={formData.eligibility} onChange={(val) => handleInputChange('eligibility', val)} />
              <RichTextArea label="Additional info" value={formData.additionalInfo} onChange={(val) => handleInputChange('additionalInfo', val)} />
            </div>
            {/* Section: Skills Required */}
            <div className="mb-8">
              <h3 className="text-xl font-extrabold text-gray-900 mb-3">Skills Required</h3>
              <SkillsSection skills={skills} skillInput={skillInput} setSkillInput={setSkillInput} addSkill={addSkill} removeSkill={removeSkill} recommendedSkills={RECOMMENDED_SKILLS} pillBorderColor="border-blue-200" />
            </div>
            {/* Section: Internship Type */}
            <div className="mb-8">
              <CustomSelect label="Internship Type" value={formData.internshipType} onChange={handleInternshipTypeChange} placeholder="Select Internship Type" icon={Briefcase} options={INTERNSHIP_TYPE_OPTIONS} required={true} />
            </div>
            {/* Section: Stipend & Perks */}
            <div className="mb-8">
              <h3 className="text-xl font-extrabold text-black-900 mb-4">Stipend &amp; Perks</h3>
              {/* Stipend Range */}
              {isPaidInternship && (
                <fieldset className="mb-6 border-none p-0 m-0">
                  <legend className="block text-base font-semibold text-black-600 mb-2"> Stipend Range (Monthly) </legend>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-full">
                    <div className="relative">
                      <label htmlFor="stipendMin" className="sr-only"> Minimum Stipend </label>
                      <span className="absolute left-3.5 top-1/2 transform -translate-y-1/2 text-gray-400 text-lg">₹</span>
                      <input id="stipendMin" type="text" inputMode="numeric" pattern="[0-9]*" placeholder="Min" value={formData.stipendMin} onChange={(e) => handleNumericInputChange('stipendMin', e.target.value, 8)} maxLength={8} className="w-full min-h-[48px] bg-[#F8FAFE] border border-[#D7DFEA] rounded-[14px] pl-10 pr-4 py-2.5 text-sm text-gray-700 outline-none focus:bg-white focus:ring-2 focus:ring-blue-500 transition-all shadow-sm" />
                    </div>
                    <div className="relative">
                      <label htmlFor="stipendMax" className="sr-only"> Maximum Stipend </label>
                      <span className="absolute left-3.5 top-1/2 transform -translate-y-1/2 text-gray-400 text-lg">₹</span>
                      <input id="stipendMax" type="text" inputMode="numeric" pattern="[0-9]*" placeholder="Max" value={formData.stipendMax} onChange={(e) => handleNumericInputChange('stipendMax', e.target.value, 8)} maxLength={8} className={`w-full min-h-[48px] bg-[#F8FAFE] border ${stipendError ? 'border-red-500' : 'border-[#D7DFEA]'} rounded-[14px] pl-10 pr-4 py-2.5 text-sm text-gray-700 outline-none focus:bg-white focus:ring-2 focus:ring-blue-500 transition-all shadow-sm`} />
                    </div>
                  </div>
                  {stipendError && (
                    <p className="text-red-500 text-xs font-semibold mt-1.5">{stipendError}</p>
                  )}
                </fieldset>
              )}
              {/* Incentive Checkboxes */}
              <fieldset className="mb-6 border-none p-0 m-0">
                <legend className="block text-sm font-semibold text-black-600 mb-3"> Incentive </legend>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-gray-700 max-w-xl">
                  {[
                    { key: 'informalDressCode', label: 'Informal Dress Code' },
                    { key: 'letterOfRec', label: 'Letter of Recommendation' },
                    { key: 'certificate', label: 'Certificate' },
                    { key: 'fiveDaysAWeek', label: '5 Days A Week' },
                    { key: 'flexibleHours', label: 'Flexible Work Hours' },
                    { key: 'freeSnacks', label: 'Free Snacks/Beverages' },
                  ].map((item) => (
                    <label key={item.key} className="flex items-center gap-2 cursor-pointer select-none">
                      <input type="checkbox" checked={incentives[item.key]} onChange={() => handleIncentiveToggle(item.key)} className="rounded border-gray-300 text-blue-600 focus:ring-blue-500 w-4 h-4" />
                      <span>{item.label}</span>
                    </label>))}
                </div>
              </fieldset>
              {/* Additional Perks */}
              <div>
                <label htmlFor="additionalPerks" className="block text-base font-semibold text-black-600 mb-1.5"> Additional perks </label>
                <div className="relative">
                  <Briefcase size={18} className="absolute left-3.5 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  <input id="additionalPerks" type="text" placeholder="Describe additional benefits to provide" value={formData.additionalPerks} maxLength={50} onChange={(e) => handleInputChange('additionalPerks', e.target.value)} className="w-full min-h-[48px] bg-[#F8FAFE] border border-[#D7DFEA] rounded-[14px] pl-10 pr-4 py-2.5 text-sm text-gray-700 outline-none focus:bg-white focus:ring-2 focus:ring-blue-500 transition-all shadow-sm" />
                </div>
              </div>
            </div>
            {/* ---------------- FOOTER ACTIONS ---------------- */}
            <FormFooter
              opportunityType="Internship"
              postingPlan={postingPlan}
              onSaveDraft={handleSaveDraft}
              onCancel={() => navigate('/recruiter/jobs')}
              isSavingDraft={isSavingDraft}
              isSubmitting={submitting}
            />
          </form>
        </main>
      </div>
      <UnderReviewModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={formData.title} type="Internship" />
    </div>
  );
}