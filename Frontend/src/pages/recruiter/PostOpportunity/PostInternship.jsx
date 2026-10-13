import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  Briefcase,
  Users,
  Clock,
  Building,
  MapPin,
  Calendar,
  Mail,
  FileText,
  Award,
  FileCheck,
  Home,
  Zap,
  Sparkles,
  Layers,
  CheckCircle2,
  AlertCircle,
  ShieldCheck,
} from 'lucide-react';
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
import {
  DEPARTMENT_OPTIONS,
  DURATION_OPTIONS,
  RECOMMENDED_SKILLS,
  safeParse,
  parseLocationString,
  cleanItemStr,
  joinArr,
  formatDeadlineDate,
} from './postingHelpers';

// Perks list specified for internships
const INTERNSHIP_PERKS = [
  { key: 'certificate', label: 'Internship Certificate', icon: Award },
  { key: 'letterOfRec', label: 'Letter of Recommendation', icon: FileCheck },
  { key: 'flexibleHours', label: 'Flexible Hours', icon: Clock },
  { key: 'mentorship', label: 'Mentorship', icon: Users },
  { key: 'ppo', label: 'Pre-placement Offer', icon: Briefcase },
  { key: 'wfh', label: 'Work-from-Home Option', icon: Home },
  { key: 'bonus', label: 'Performance Bonus', icon: Zap },
  { key: 'realWorldProjects', label: 'Real-world Projects', icon: Layers },
];

const WORK_MODE_OPTIONS = [
  { id: 'Remote', label: 'Remote', symbol: '⌘' },
  { id: 'On-site', label: 'On-site', symbol: '⌖' },
  { id: 'Hybrid', label: 'Hybrid', symbol: '⇄' },
];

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

const getInitialFormData = (editItem) => {
  if (!editItem) return null;

  let wMode = 'On-site';
  const itemMode = (editItem.workMode || editItem.mode || '').toUpperCase();
  if (itemMode === 'REMOTE') wMode = 'Remote';
  else if (itemMode === 'HYBRID') wMode = 'Hybrid';

  const mappedPerks = {};
  INTERNSHIP_PERKS.forEach((p) => {
    mappedPerks[p.key] = false;
  });

  const perksArr = Array.isArray(editItem.perks)
    ? editItem.perks
    : Array.isArray(editItem.employeeBenefits)
      ? editItem.employeeBenefits
      : [];

  perksArr.forEach((p) => {
    if (typeof p === 'string') {
      const match = INTERNSHIP_PERKS.find(
        (item) => item.label.toLowerCase() === p.toLowerCase() || item.key.toLowerCase() === p.toLowerCase()
      );
      if (match) {
        mappedPerks[match.key] = true;
      }
    }
  });

  const deadlineVal = editItem.applicationDeadline || editItem.applicationEndDate || editItem.deadline;
  const formattedDeadline = formatDeadlineDate(deadlineVal);

  const formData = {
    title: editItem.title || '',
    openings: (editItem.numberOfOpenings ?? editItem.openings ?? '').toString(),
    duration: editItem.internshipDuration || editItem.duration || '',
    location: parseLocationString(editItem.location),
    deadline: formattedDeadline,
    aboutRole: editItem.aboutTheRole || editItem.aboutRole || editItem.description || '',
    rolesResp: joinArr(editItem.rolesAndResponsibilities, editItem.roleResponsibilities),
    eligibility: joinArr(editItem.eligibility, editItem.requirements || ''),
    additionalInfo: editItem.additionalInfo || '',
    contactEmail: editItem.contactEmail || editItem.applicationContactEmail || '',
    applicationInstructions: editItem.applicationInstructions || '',
    internshipType: ['Paid', 'Unpaid'].includes(editItem.internshipType) ? editItem.internshipType : 'Paid',
    stipendMin: getStipendVal(editItem, 'min'),
    stipendMax: getStipendVal(editItem, 'max'),
  };

  return {
    formData,
    workMode: wMode,
    department: editItem.department || '',
    skills: Array.isArray(editItem.skills) ? editItem.skills : [],
    perks: mappedPerks,
  };
};

const buildPayload = (stateData, statusType = 'UNDER_REVIEW', postingPlan = 'free') => {
  const { formData, workMode, department, skills, perks } = stateData;
  let mode = 'REMOTE';
  if (workMode === 'On-site' || workMode === 'ONSITE') mode = 'ONSITE';
  else if (workMode === 'Hybrid' || workMode === 'HYBRID') mode = 'HYBRID';

  const selectedPerks = INTERNSHIP_PERKS.filter((p) => perks[p.key]).map((p) => p.label);

  const stipendMin = formData.internshipType === 'Unpaid' ? 0 : Number(formData.stipendMin) || 0;
  const stipendMax = formData.internshipType === 'Unpaid' ? 0 : Number(formData.stipendMax) || stipendMin || 0;

  return {
    title: formData.title.trim() || 'Internship Opportunity',
    workMode: mode,
    numberOfOpenings: Math.max(1, Number(formData.openings) || 1),
    internshipDuration: formData.duration || '3 Months',
    department: department || 'Engineering',
    category: department || 'Engineering',
    location: formData.location.trim() || 'India',
    applicationDeadline: formData.deadline
      ? new Date(formData.deadline).toISOString()
      : new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
    aboutRole: formData.aboutRole.trim() || 'Join our team as an intern to build scalable products.',
    rolesAndResponsibilities: formData.rolesResp.trim() || 'Design, develop, and maintain components.',
    requirements: formData.eligibility.trim() || 'Pursuing or completed a Bachelor degree in related field.',
    eligibility: formData.eligibility.trim() || 'Open to all eligible candidates.',
    additionalInfo: formData.additionalInfo.trim(),
    contactEmail: formData.contactEmail.trim(),
    applicationInstructions: formData.applicationInstructions.trim(),
    skills: skills.length > 0 ? skills : ['Communication', 'Teamwork'],
    internshipType: formData.internshipType || 'Paid',
    stipend: {
      min: stipendMin,
      max: stipendMax,
    },
    perks: selectedPerks,
    postingPlan,
    plan: postingPlan === 'premium' ? 'PREMIUM' : 'FREE',
    status: statusType,
  };
};

const saveInternshipOpportunity = async (editItem, isEditing, payload) => {
  if (isEditing) {
    return await updateInternship(editItem._id || editItem.id, payload);
  }
  return await createInternship(payload);
};

export default function PostInternship() {
  const navigate = useNavigate();
  const location = useLocation();
  const editItem = location.state?.editItem || null;
  const isEditing = Boolean(editItem);
  const postingQuota = usePostingQuota();

  const [activeTab, setActiveTab] = useState('internship');
  const [postingPlan, setPostingPlan] = useState('free');
  const [workMode, setWorkMode] = useState('Remote');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [stipendError, setStipendError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [isSavingDraft, setIsSavingDraft] = useState(false);

  // Form Fields State
  const [formData, setFormData] = useState({
    title: '',
    openings: '',
    duration: '',
    location: '',
    deadline: '',
    aboutRole: '',
    rolesResp: '',
    eligibility: '',
    additionalInfo: '',
    contactEmail: '',
    applicationInstructions: '',
    internshipType: 'Paid',
    stipendMin: '',
    stipendMax: '',
  });

  const [department, setDepartment] = useState('');
  const [skills, setSkills] = useState([]);
  const [skillInput, setSkillInput] = useState('');

  const initialPerksState = {};
  INTERNSHIP_PERKS.forEach((p) => {
    initialPerksState[p.key] = false;
  });
  const [perks, setPerks] = useState(initialPerksState);
  const [confirmAccuracy, setConfirmAccuracy] = useState(false);

  // Populate form if editing
  useEffect(() => {
    if (editItem) {
      const statusStr = String(editItem.status || editItem.rawStatus || '').toUpperCase();
      if (statusStr && statusStr !== 'DRAFT' && statusStr !== 'REJECT' && statusStr !== 'REJECTED') {
        alert('Only draft or rejected listings can be edited.');
        navigate('/recruiter/internships', { replace: true });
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
      setSkills(initialData.skills);
      setPerks(initialData.perks);
    }
  }, [editItem, navigate]);

  // Handlers
  const handleInputChange = (field, value) => {
    setFormData((prev) => {
      const nextData = { ...prev, [field]: value };
      if (field === 'stipendMin' || field === 'stipendMax') {
        validateStipend(nextData.stipendMin, nextData.stipendMax, nextData.internshipType);
      }
      return nextData;
    });
  };

  const validateStipend = (minStr, maxStr, type) => {
    if (type !== 'Paid') {
      setStipendError('');
      return true;
    }
    const min = minStr ? Number(minStr) : 0;
    const max = maxStr ? Number(maxStr) : 0;
    if (minStr && maxStr && max < min) {
      setStipendError('Maximum stipend must be greater than or equal to minimum stipend.');
      return false;
    }
    setStipendError('');
    return true;
  };

  const handleInternshipTypeChange = (value) => {
    handleInputChange('internshipType', value);
    if (value === 'Unpaid') {
      handleInputChange('stipendMin', '');
      handleInputChange('stipendMax', '');
      setStipendError('');
    }
  };

  const handleNumericInputChange = (field, value, maxLength = 8) => {
    const sanitized = value.replace(/\D/g, '').slice(0, maxLength);
    handleInputChange(field, sanitized);
  };

  const togglePerk = (key) => {
    setPerks((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const addSkill = (skill) => {
    const sanitized = skill.replace(/\d/g, '').trim();
    if (sanitized && !skills.includes(sanitized)) {
      setSkills([...skills, sanitized]);
      setSkillInput('');
    }
  };

  const removeSkill = (skillToRemove) => {
    setSkills((prev) => prev.filter((skill) => skill !== skillToRemove));
  };

  const handleTabChange = (tab) => {
    if (tab === 'jobs' || tab === 'job') {
      navigate('/recruiter/post-job');
    } else {
      setActiveTab('internship');
    }
  };

  const formatPayload = (statusType = 'UNDER_REVIEW') => {
    return buildPayload({ formData, workMode, department, skills, perks }, statusType, postingPlan);
  };

  const handleSaveDraft = async () => {
    if (isSavingDraft || submitting) return;
    setIsSavingDraft(true);
    const payload = formatPayload('DRAFT');
    try {
      const res = await saveInternshipOpportunity(editItem, isEditing, payload);
      if (res.success) {
        toast.success('Internship draft saved successfully!');
        navigate('/recruiter/internships');
      } else {
        toast.error(res.message || 'Failed to save draft.');
      }
    } catch (err) {
      toast.error('An error occurred: ' + err.message);
    } finally {
      setIsSavingDraft(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!department) {
      toast.error('Please select a department.');
      return;
    }
    if (!formData.title.trim()) {
      toast.error('Please enter the Profile / Role.');
      return;
    }
    if (!formData.duration) {
      toast.error('Please select the Internship Duration.');
      return;
    }
    if (!formData.location.trim()) {
      toast.error('Please enter the Location.');
      return;
    }
    if (!formData.openings || Number(formData.openings) <= 0) {
      toast.error('Number of Openings must be at least 1.');
      return;
    }
    if (!formData.deadline) {
      toast.error('Please select an Application Closing Date.');
      return;
    }
    if (!formData.aboutRole.trim()) {
      toast.error('Please provide information in "About the Internship".');
      return;
    }
    if (!formData.rolesResp.trim()) {
      toast.error('Please list "Roles & Responsibilities".');
      return;
    }
    if (skills.length === 0) {
      toast.error('Please add at least one Required Skill.');
      return;
    }
    if (!formData.eligibility.trim()) {
      toast.error('Please specify "Who Can Apply?".');
      return;
    }

    if (formData.internshipType === 'Paid') {
      const isValid = validateStipend(formData.stipendMin, formData.stipendMax, formData.internshipType);
      if (!isValid) return;
    }

    if (!confirmAccuracy) {
      toast.error('Please confirm that the information is accurate before submitting.');
      return;
    }

    const payload = formatPayload('UNDER_REVIEW');
    setSubmitting(true);
    const res = await saveInternshipOpportunity(editItem, isEditing, payload);
    setSubmitting(false);

    if (res.success) {
      setIsModalOpen(true);
    } else {
      const errFallback = isEditing ? 'Failed to update internship.' : 'Failed to post internship.';
      toast.error(res.message || errFallback);
    }
  };

  return (
    <div className="min-h-screen w-full flex flex-col items-center pb-20 text-slate-800 antialiased overflow-x-hidden bg-[#F8FAFC]">
      <RecuriterNavbar toggleSidebar={() => { }} />

      <div className="w-full">
        <BackButton />

        <main className="w-full max-w-[430px] sm:max-w-[1142px] mx-auto px-3 sm:px-4 md:px-0 mt-0">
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
          <form
            id="post-internship-form"
            onSubmit={handleSubmit}
            className="w-full bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-7 md:p-8 shadow-sm space-y-10"
          >
            {/* ================= SECTION 01: BASIC DETAILS ================= */}
            <section>
              <div className="flex items-start gap-3 pb-4 mb-6 border-b border-slate-100">
                <span className="w-8 h-8 rounded-lg bg-[#EFF4FF] text-[#155EEF] font-bold text-sm flex items-center justify-center shrink-0 shadow-2xs">
                  01
                </span>
                <div>
                  <h3 className="text-base font-bold text-slate-900">Internship Details</h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Specify the core role, department, work mode, and timeline.
                  </p>
                </div>
              </div>

              <div className="space-y-6">
                {/* Department & Profile / Role Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5">
                  {/* Department * */}
                  <div>
                    <CustomSelect
                      label="Department"
                      value={department}
                      onChange={setDepartment}
                      placeholder="Select department"
                      icon={Building}
                      options={DEPARTMENT_OPTIONS}
                      required={true}
                    />
                  </div>

                  {/* Profile / Role * */}
                  <div>
                    <label htmlFor="title" className="block text-sm font-bold text-gray-800 mb-1.5">
                      Profile / Role <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <Briefcase size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                      <input
                        id="title"
                        type="text"
                        placeholder="e.g. Software Developer Intern"
                        value={formData.title}
                        maxLength={70}
                        onChange={(e) => handleInputChange('title', e.target.value)}
                        className="w-full min-h-[48px] bg-[#F8FAFE] border border-[#D7DFEA] rounded-[14px] pl-10 pr-4 py-2.5 text-sm text-gray-700 focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none transition-all shadow-sm"
                        required
                      />
                    </div>
                    <span className="text-[11px] text-gray-400 mt-1 block">
                      Be specific — clear titles attract better applicants
                    </span>
                  </div>
                </div>

                {/* Internship Duration & Location Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5">
                  {/* Internship Duration * */}
                  <div>
                    <CustomSelect
                      label="Internship Duration"
                      value={formData.duration}
                      onChange={(val) => handleInputChange('duration', val)}
                      placeholder="Select duration"
                      icon={Clock}
                      options={DURATION_OPTIONS}
                      required={true}
                    />
                  </div>

                  {/* Location * */}
                  <div>
                    <label htmlFor="location" className="block text-sm font-bold text-gray-800 mb-1.5">
                      Location <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <MapPin size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                      <input
                        id="location"
                        type="text"
                        placeholder="e.g. Bhopal, Madhya Pradesh"
                        value={formData.location}
                        maxLength={100}
                        onChange={(e) => handleInputChange('location', e.target.value)}
                        className="w-full min-h-[48px] bg-[#F8FAFE] border border-[#D7DFEA] rounded-[14px] pl-10 pr-4 py-2.5 text-sm text-gray-700 focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none transition-all shadow-sm"
                        required
                      />
                    </div>
                  </div>
                </div>

                {/* Work Mode & Number of Openings Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5">
                  {/* Work Mode * */}
                  <fieldset className="border-none p-0 m-0">
                    <legend className="block text-sm font-bold text-gray-800 mb-1.5">
                      Work Mode <span className="text-red-500">*</span>
                    </legend>
                    <div className="flex flex-wrap gap-2.5">
                      {WORK_MODE_OPTIONS.map((mode) => (
                        <button
                          key={mode.id}
                          type="button"
                          onClick={() => setWorkMode(mode.id)}
                          className={`flex-1 sm:flex-none flex items-center justify-center gap-1.5 px-12 min-h-[48px] rounded-[8px] text-xs sm:text-sm font-bold transition-all border-2 ${workMode === mode.id
                            ? 'bg-[#F3F6FB] text-blue-600 border-blue-500 shadow-2xs'
                            : 'bg-white text-gray-600 border-gray-200 hover:border-gray-300 hover:bg-slate-50'
                            }`}
                        >
                          <span className="font-mono text-base opacity-90">{mode.symbol}</span>
                          <span>{mode.label}</span>
                        </button>
                      ))}
                    </div>
                  </fieldset>

                  {/* Number of Openings * */}
                  <div>
                    <label htmlFor="openings" className="block text-sm font-bold text-gray-800 mb-1.5">
                      Number of Openings <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <Users size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                      <input
                        id="openings"
                        type="text"
                        inputMode="numeric"
                        placeholder="e.g. 5"
                        value={formData.openings}
                        onChange={(e) => {
                          const sanitized = e.target.value.replace(/\D/g, '').replace(/^0+/, '');
                          handleInputChange('openings', sanitized);
                        }}
                        className="w-full min-h-[48px] bg-[#F8FAFE] border border-[#D7DFEA] rounded-[14px] pl-10 pr-4 py-2.5 text-sm text-gray-700 focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none transition-all shadow-sm"
                        required
                      />
                    </div>
                  </div>
                </div>

                {/* Stipend & Application Closing Date Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5 items-start">
                  {/* Stipend * */}
                  <div className="p-4 rounded-2xl border border-slate-200/90 bg-[#F8FAFE] space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <label className="block text-sm font-bold text-gray-800">
                        Stipend <span className="text-red-500">*</span>
                      </label>
                      <div className="flex items-center gap-1.5">
                        {['Paid', 'Unpaid'].map((type) => (
                          <button
                            key={type}
                            type="button"
                            onClick={() => handleInternshipTypeChange(type)}
                            className={`px-3 py-1 rounded-lg text-xs font-bold transition-all border ${formData.internshipType === type
                              ? 'bg-[#F3F6FB] text-blue-600 border-blue-500 shadow-2xs'
                              : 'bg-white text-gray-600 border-gray-200 hover:border-gray-300 hover:bg-slate-50'
                              }`}
                          >
                            {type}
                          </button>
                        ))}
                      </div>
                    </div>

                    {formData.internshipType === 'Paid' ? (
                      <div className="pt-1 space-y-2">
                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <span className="block text-[11px] font-semibold text-slate-600 mb-1">Min (₹)</span>
                            <div className="relative">
                              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 font-medium">₹</span>
                              <input
                                id="stipendMin"
                                type="text"
                                inputMode="numeric"
                                placeholder="0"
                                value={formData.stipendMin}
                                onChange={(e) => handleNumericInputChange('stipendMin', e.target.value, 8)}
                                className="w-full min-h-[42px] bg-white border border-[#D7DFEA] rounded-[12px] pl-8 pr-3 py-1.5 text-xs text-gray-700 outline-none focus:ring-2 focus:ring-blue-500 transition-all shadow-xs"
                              />
                            </div>
                          </div>

                          <div>
                            <span className="block text-[11px] font-semibold text-slate-600 mb-1">Max (₹)</span>
                            <div className="relative">
                              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 font-medium">₹</span>
                              <input
                                id="stipendMax"
                                type="text"
                                inputMode="numeric"
                                placeholder="e.g. 15000"
                                value={formData.stipendMax}
                                onChange={(e) => handleNumericInputChange('stipendMax', e.target.value, 8)}
                                className={`w-full min-h-[42px] bg-white border ${stipendError ? 'border-red-500' : 'border-[#D7DFEA]'
                                  } rounded-[12px] pl-8 pr-3 py-1.5 text-xs text-gray-700 outline-none focus:ring-2 focus:ring-blue-500 transition-all shadow-xs`}
                              />
                            </div>
                          </div>
                        </div>
                        {stipendError && <p className="text-red-500 text-xs font-semibold">{stipendError}</p>}
                      </div>
                    ) : (
                      <div className="flex items-center gap-2 p-2.5 bg-amber-50 border border-amber-200/80 rounded-xl text-amber-900 text-xs font-medium">
                        <AlertCircle size={15} className="text-amber-600 shrink-0" />
                        <span>This internship is unpaid.</span>
                      </div>
                    )}
                  </div>

                  {/* Application Closing Date * */}
                  <div>
                    <label htmlFor="deadline" className="block text-sm font-bold text-gray-800 mb-1.5">
                      Application Closing Date <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <Calendar
                        size={18}
                        className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
                      />
                      <input
                        id="deadline"
                        type="date"
                        min={new Date().toISOString().split('T')[0]}
                        value={formData.deadline}
                        onChange={(e) => handleInputChange('deadline', e.target.value)}
                        onClick={(e) => e.currentTarget.showPicker?.()}
                        className="w-full min-h-[48px] bg-[#F8FAFE] border border-[#D7DFEA] rounded-[14px] pl-10 pr-4 py-2.5 text-sm text-gray-700 focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none transition-all shadow-sm [&::-webkit-calendar-picker-indicator]:cursor-pointer [&::-webkit-calendar-picker-indicator]:opacity-100"
                        required
                      />
                    </div>
                    <span className="text-[11px] text-gray-400 mt-1 block">
                      Applications close on the selected date.
                    </span>
                  </div>
                </div>
              </div>
            </section>

            {/* ================= SECTION 02: INTERNSHIP DESCRIPTION ================= */}
            <section>
              <div className="flex items-start gap-3 pb-4 mb-6 border-b border-slate-100">
                <span className="w-8 h-8 rounded-lg bg-[#EFF4FF] text-[#155EEF] font-bold text-sm flex items-center justify-center shrink-0 shadow-2xs">
                  02
                </span>
                <div>
                  <h3 className="text-base font-bold text-slate-900">Internship Description</h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Explain the opportunity and the work candidates will perform.
                  </p>
                </div>
              </div>

              <div className="space-y-6">
                {/* About the Internship * */}
                <div>
                  <RichTextArea
                    label="About the Internship"
                    value={formData.aboutRole}
                    onChange={(val) => handleInputChange('aboutRole', val)}
                    placeholder="Describe the internship, the team, what candidates will learn, and the projects they will work on..."
                    maxLength={2000}
                  />
                </div>

                {/* Roles & Responsibilities * */}
                <div>
                  <RichTextArea
                    label="Roles & Responsibilities"
                    value={formData.rolesResp}
                    onChange={(val) => handleInputChange('rolesResp', val)}
                    placeholder="List key responsibilities, daily tasks, project deliverables, and expectations..."
                    maxLength={2000}
                  />
                </div>
              </div>
            </section>

            {/* ================= SECTION 03: SKILLS & ELIGIBILITY ================= */}
            <section>
              <div className="flex items-start gap-3 pb-4 mb-6 border-b border-slate-100">
                <span className="w-8 h-8 rounded-lg bg-[#EFF4FF] text-[#155EEF] font-bold text-sm flex items-center justify-center shrink-0 shadow-2xs">
                  03
                </span>
                <div>
                  <h3 className="text-base font-bold text-slate-900">Skills & Eligibility</h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Specify the skills and requirements for applicants.
                  </p>
                </div>
              </div>

              <div className="space-y-6">
                {/* Required Skills * */}
                <div>
                  <SkillsSection
                    skills={skills}
                    skillInput={skillInput}
                    setSkillInput={setSkillInput}
                    addSkill={addSkill}
                    removeSkill={removeSkill}
                    clearSkills={() => setSkills([])}
                    recommendedSkills={RECOMMENDED_SKILLS}
                    pillBorderColor="border-blue-200"
                  />
                  <span className="text-[11px] text-gray-400 mt-1.5 block">
                    Add relevant technical skills, tools, or soft skills.
                  </span>
                </div>

                {/* Who Can Apply? * */}
                <div>
                  <label htmlFor="eligibility" className="block text-sm font-bold text-gray-800 mb-1.5">
                    Who Can Apply? <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    id="eligibility"
                    rows={4}
                    value={formData.eligibility}
                    maxLength={1000}
                    onChange={(e) => handleInputChange('eligibility', e.target.value)}
                    placeholder="e.g. Final-year students, recent graduates, students pursuing B.Tech/BCA, eligible graduation years, or other requirements..."
                    className="w-full bg-[#F8FAFE] border border-[#D7DFEA] rounded-[14px] p-3.5 text-sm text-gray-700 focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none transition-all shadow-sm"
                    required
                  />
                  <div className="flex justify-between items-center text-[11px] text-gray-400 mt-1">
                    <span>Clearly explain who is eligible to apply.</span>
                    <span>{formData.eligibility.length}/1000 characters</span>
                  </div>
                </div>
              </div>
            </section>

            {/* ================= SECTION 04: PERKS & ADDITIONAL INFORMATION ================= */}
            <section>
              <div className="flex items-start gap-3 pb-4 mb-6 border-b border-slate-100">
                <span className="w-8 h-8 rounded-lg bg-[#EFF4FF] text-[#155EEF] font-bold text-sm flex items-center justify-center shrink-0 shadow-2xs">
                  04
                </span>
                <div>
                  <h3 className="text-base font-bold text-slate-900">Perks & Additional Information</h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Highlight the benefits and any other important instructions.
                  </p>
                </div>
              </div>

              <div className="space-y-6">
                {/* Perks & Benefits Checkboxes */}
                <div>
                  <label className="block text-sm font-bold text-gray-800 mb-3">Perks & Benefits</label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                    {INTERNSHIP_PERKS.map((item) => {
                      const IconComp = item.icon;
                      const isSelected = perks[item.key];
                      return (
                        <button
                          key={item.key}
                          type="button"
                          onClick={() => togglePerk(item.key)}
                          className={`flex items-center gap-3 p-3.5 rounded-xl border text-left transition-all ${isSelected
                            ? 'bg-blue-50/70 border-blue-500 text-blue-700 shadow-2xs'
                            : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300 hover:bg-slate-50/50'
                            }`}
                        >
                          <div
                            className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${isSelected ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-500'
                              }`}
                          >
                            <IconComp size={15} />
                          </div>
                          <span className="text-xs font-semibold leading-snug">{item.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Additional Information */}
                <div>
                  <label htmlFor="additionalInfo" className="block text-sm font-bold text-gray-800 mb-1.5">
                    Additional Information
                  </label>
                  <textarea
                    id="additionalInfo"
                    rows={4}
                    value={formData.additionalInfo}
                    maxLength={1500}
                    onChange={(e) => handleInputChange('additionalInfo', e.target.value)}
                    placeholder="Mention selection rounds, documents required, equipment provided, or other relevant details..."
                    className="w-full bg-[#F8FAFE] border border-[#D7DFEA] rounded-[14px] p-3.5 text-sm text-gray-700 focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none transition-all shadow-sm"
                  />
                  <div className="flex justify-between items-center text-[11px] text-gray-400 mt-1">
                    <span>Any extra guidance for candidates</span>
                    <span>{formData.additionalInfo.length}/1500 characters</span>
                  </div>
                </div>

                {/* Application Contact Email & Instructions */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5">
                  {/* Application Contact Email */}
                  <div>
                    <label htmlFor="contactEmail" className="block text-sm font-bold text-gray-800 mb-1.5">
                      Application Contact Email
                    </label>
                    <div className="relative">
                      <Mail size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                      <input
                        id="contactEmail"
                        type="email"
                        placeholder="hr@company.com"
                        value={formData.contactEmail}
                        maxLength={80}
                        onChange={(e) => handleInputChange('contactEmail', e.target.value)}
                        className="w-full min-h-[48px] bg-[#F8FAFE] border border-[#D7DFEA] rounded-[14px] pl-10 pr-4 py-2.5 text-sm text-gray-700 focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none transition-all shadow-sm"
                      />
                    </div>
                  </div>

                  {/* Application Instructions */}
                  <div>
                    <label htmlFor="applicationInstructions" className="block text-sm font-bold text-gray-800 mb-1.5">
                      Application Instructions
                    </label>
                    <div className="relative">
                      <FileText size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                      <input
                        id="applicationInstructions"
                        type="text"
                        placeholder="e.g. Apply with an updated resume"
                        value={formData.applicationInstructions}
                        maxLength={120}
                        onChange={(e) => handleInputChange('applicationInstructions', e.target.value)}
                        className="w-full min-h-[48px] bg-[#F8FAFE] border border-[#D7DFEA] rounded-[14px] pl-10 pr-4 py-2.5 text-sm text-gray-700 focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none transition-all shadow-sm"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* ================= SECTION 05: FINAL REVIEW ================= */}
            <section className="space-y-4">
              <div className="flex items-start gap-3 pb-4 border-b border-slate-100">
                <span className="w-8 h-8 rounded-lg bg-[#EFF4FF] text-[#155EEF] font-bold text-sm flex items-center justify-center shrink-0 shadow-2xs">
                  05
                </span>
                <div>
                  <h3 className="text-base font-bold text-slate-900">Final Review</h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Confirm that your internship details are accurate.
                  </p>
                </div>
              </div>

              {/* Review Card */}
              <div className="bg-[#F8FAFC] rounded-2xl border border-slate-200/90 p-5 sm:p-6 space-y-4">
                <div>
                  <h4 className="text-base font-bold text-slate-900 flex items-center gap-2">
                    <ShieldCheck size={20} className="text-[#003996] shrink-0" />
                    <span>Ready to submit your opportunity?</span>
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                    Check the role, stipend, work mode, responsibilities, eligibility and closing date. Your listing may be reviewed by HireShala before publication.
                  </p>
                </div>

                {/* Checkbox Card */}
                <label
                  htmlFor="confirmAccuracy"
                  className={`flex items-start sm:items-center gap-3 p-3.5 sm:p-4 rounded-xl border transition-all cursor-pointer select-none ${confirmAccuracy
                    ? 'bg-blue-50/80 border-[#003996] text-[#003996] shadow-2xs ring-2 ring-blue-500/15'
                    : 'bg-white border-slate-200 hover:border-slate-300 text-slate-800'
                    }`}
                >
                  <input
                    id="confirmAccuracy"
                    type="checkbox"
                    checked={confirmAccuracy}
                    onChange={(e) => setConfirmAccuracy(e.target.checked)}
                    className="w-4 h-4 rounded border-slate-300 text-[#003996] focus:ring-blue-500 cursor-pointer shrink-0 mt-0.5 sm:mt-0"
                    required
                  />
                  <span className="text-xs sm:text-sm font-semibold leading-snug">
                    I confirm that the information is accurate and the opportunity is genuine.
                  </span>
                </label>
              </div>
            </section>

            {/* ---------------- FOOTER ACTIONS ---------------- */}
            <FormFooter
              opportunityType="Internship"
              postingPlan={postingPlan}
              onSaveDraft={handleSaveDraft}
              onCancel={() => navigate('/recruiter/internships')}
              isSavingDraft={isSavingDraft}
              isSubmitting={submitting}
              showSummary={false}
            />
          </form>
        </main>
      </div>

      <UnderReviewModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={formData.title}
        type="Internship"
      />
    </div>
  );
}