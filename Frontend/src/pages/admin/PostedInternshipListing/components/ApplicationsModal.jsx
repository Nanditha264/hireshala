import { useState, useMemo } from 'react';
import { X, ChevronsUpDown } from 'lucide-react';
import toast from 'react-hot-toast';
import CommonPagination from '../../../../components/admin/common/CommonPagination';
import CandidateViewModal from '../../../../components/admin/common/CandidateViewModal';
import ViewButton from '../../../../components/admin/common/ViewButton';

export default function ApplicationsModal({ isOpen, onClose, internship }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [selectedCandidate, setSelectedCandidate] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  // Standard applicant records with Unique IDs
  const defaultApplicants = useMemo(() => {
    if (!internship) return [];
    if (internship.applicants && internship.applicants.length > 0) {
      return internship.applicants.map((a, i) => ({
        id: a.id || i + 1,
        uniqueId: a.uniqueId || a.applicantId || `HS${String(i + 1).padStart(2, '0')}`,
        name: a.name || 'Candidate',
        email: a.email || 'candidate@example.com',
        education: a.education || 'Graduate',
        appStatus: a.appStatus || 'Pending',
        interviewStatus: a.interviewStatus || 'Pending',
        phone: a.phone || '+91 98765 00000',
        mobileNo: a.mobileNo || a.phone || '9876543210',
        appliedDate: a.appliedDate || '28 Oct 2026',
        gender: a.gender || (i % 2 === 0 ? 'Female' : 'Male'),
        currentCity: a.currentCity || 'Mumbai',
        currentState: a.currentState || 'Maharashtra',
        birthplaceState: a.birthplaceState || 'Maharashtra',
        collegeName: a.collegeName || 'IIT Bombay',
        collegeState: a.collegeState || 'Maharashtra',
        degree: a.degree || a.education || 'B.Tech',
        passingYear: a.passingYear || '2024',
        tenthPercentage: a.tenthPercentage || 'Above 60%',
        twelfthPercentage: a.twelfthPercentage || 'Above 60%',
        whichRoleLookingFor: a.whichRoleLookingFor || a.role || internship?.title || 'Software Developer',
        internshipExp: a.internshipExp || 'Yes',
        fullTimeExp: a.fullTimeExp || 'No',
        totalExp: a.totalExp || 'Fresher',
        status: 'Complete Profile',
        profilePercentage: 100,
        skills: a.skills || 'JavaScript, React, Tailwind CSS',
      }));
    }

    return [
      {
        id: 1,
        uniqueId: 'HS01',
        name: 'Aditi Sharma',
        email: 'aditi@example.com',
        education: 'B.Tech',
        appStatus: 'Pending',
        interviewStatus: 'Pending',
        phone: '9876543210',
        mobileNo: '9876543210',
        appliedDate: '28 Oct 2026',
        gender: 'Female',
        currentCity: 'Mumbai',
        currentState: 'Maharashtra',
        birthplaceState: 'Maharashtra',
        collegeName: 'IIT Bombay',
        collegeState: 'Maharashtra',
        degree: 'B.Tech',
        passingYear: '2024',
        tenthPercentage: 'Above 60%',
        twelfthPercentage: 'Above 60%',
        whichRoleLookingFor: 'Software Developer',
        internshipExp: 'Yes',
        fullTimeExp: 'No',
        totalExp: 'Fresher',
        status: 'Complete Profile',
        profilePercentage: 100,
        skills: 'React, JavaScript, HTML, CSS',
      },
      {
        id: 2,
        uniqueId: 'HS02',
        name: 'Ananya Patel',
        email: 'ananya.patel@example.com',
        education: 'B.Tech CSE',
        appStatus: 'Selected',
        interviewStatus: 'Completed',
        phone: '9811122334',
        mobileNo: '9811122334',
        appliedDate: '27 Oct 2026',
        gender: 'Female',
        currentCity: 'Bengaluru',
        currentState: 'Karnataka',
        birthplaceState: 'Gujarat',
        collegeName: 'IISc Bangalore',
        collegeState: 'Karnataka',
        degree: 'B.Tech CSE',
        passingYear: '2024',
        tenthPercentage: 'Above 60%',
        twelfthPercentage: 'Above 60%',
        whichRoleLookingFor: 'Frontend Developer',
        internshipExp: 'Yes',
        fullTimeExp: 'No',
        totalExp: 'Fresher',
        status: 'Complete Profile',
        profilePercentage: 100,
        skills: 'Frontend Development, TypeScript, Next.js',
      },
      {
        id: 3,
        uniqueId: 'HS03',
        name: 'Kabir Singh',
        email: 'kabir.singh@example.com',
        education: 'MCA',
        appStatus: 'Pending',
        interviewStatus: 'Pending',
        phone: '9822233445',
        mobileNo: '9822233445',
        appliedDate: '26 Oct 2026',
        gender: 'Male',
        currentCity: 'Delhi',
        currentState: 'Delhi',
        birthplaceState: 'Punjab',
        collegeName: 'DTU Delhi',
        collegeState: 'Delhi',
        degree: 'MCA',
        passingYear: '2023',
        tenthPercentage: 'Above 60%',
        twelfthPercentage: 'Above 60%',
        whichRoleLookingFor: 'Full Stack Developer',
        internshipExp: 'Yes',
        fullTimeExp: 'No',
        totalExp: 'Fresher',
        status: 'Complete Profile',
        profilePercentage: 100,
        skills: 'Full Stack, React, Node.js, MongoDB',
      },
      {
        id: 4,
        uniqueId: 'HS04',
        name: 'Isha Verma',
        email: 'isha.verma@example.com',
        education: 'B.Tech IT',
        appStatus: 'Rejected',
        interviewStatus: 'Completed',
        phone: '9833344556',
        mobileNo: '9833344556',
        appliedDate: '25 Oct 2026',
        gender: 'Female',
        currentCity: 'Pune',
        currentState: 'Maharashtra',
        birthplaceState: 'Maharashtra',
        collegeName: 'COEP Pune',
        collegeState: 'Maharashtra',
        degree: 'B.Tech IT',
        passingYear: '2024',
        tenthPercentage: 'Above 60%',
        twelfthPercentage: 'Above 60%',
        whichRoleLookingFor: 'UI/UX Designer',
        internshipExp: 'Yes',
        fullTimeExp: 'No',
        totalExp: 'Fresher',
        status: 'Complete Profile',
        profilePercentage: 100,
        skills: 'Web Design, Figma, CSS, Bootstrap',
      },
      {
        id: 5,
        uniqueId: 'HS05',
        name: 'Rohan Sharma',
        email: 'rohan.sharma@example.com',
        education: 'B.Sc CS',
        appStatus: 'Pending',
        interviewStatus: 'Pending',
        phone: '9844455667',
        mobileNo: '9844455667',
        appliedDate: '25 Oct 2026',
        gender: 'Male',
        currentCity: 'Hyderabad',
        currentState: 'Telangana',
        birthplaceState: 'Telangana',
        collegeName: 'Osmania University',
        collegeState: 'Telangana',
        degree: 'B.Sc CS',
        passingYear: '2024',
        tenthPercentage: 'Above 60%',
        twelfthPercentage: 'Above 60%',
        whichRoleLookingFor: 'Web Developer',
        internshipExp: 'Yes',
        fullTimeExp: 'No',
        totalExp: 'Fresher',
        status: 'Complete Profile',
        profilePercentage: 100,
        skills: 'JavaScript, Tailwind CSS, Git',
      },
      {
        id: 6,
        uniqueId: 'HS06',
        name: 'Sneha Kulkarni',
        email: 'sneha.k@example.com',
        education: 'B.Tech ECE',
        appStatus: 'Selected',
        interviewStatus: 'Completed',
        phone: '9855566778',
        mobileNo: '9855566778',
        appliedDate: '24 Oct 2026',
        gender: 'Female',
        currentCity: 'Mumbai',
        currentState: 'Maharashtra',
        birthplaceState: 'Maharashtra',
        collegeName: 'VJTI Mumbai',
        collegeState: 'Maharashtra',
        degree: 'B.Tech ECE',
        passingYear: '2024',
        tenthPercentage: 'Above 60%',
        twelfthPercentage: 'Above 60%',
        whichRoleLookingFor: 'Frontend Engineer',
        internshipExp: 'Yes',
        fullTimeExp: 'No',
        totalExp: 'Fresher',
        status: 'Complete Profile',
        profilePercentage: 100,
        skills: 'React, Redux, UI/UX Design',
      },
      {
        id: 7,
        uniqueId: 'HS07',
        name: 'Vikram Malhotra',
        email: 'vikram.m@example.com',
        education: 'BCA',
        appStatus: 'Rejected',
        interviewStatus: 'Completed',
        phone: '9866677889',
        mobileNo: '9866677889',
        appliedDate: '23 Oct 2026',
        gender: 'Male',
        currentCity: 'Jaipur',
        currentState: 'Rajasthan',
        birthplaceState: 'Rajasthan',
        collegeName: 'Rajasthan University',
        collegeState: 'Rajasthan',
        degree: 'BCA',
        passingYear: '2024',
        tenthPercentage: 'Above 60%',
        twelfthPercentage: 'Above 60%',
        whichRoleLookingFor: 'Web Designer',
        internshipExp: 'No',
        fullTimeExp: 'No',
        totalExp: 'Fresher',
        status: 'Complete Profile',
        profilePercentage: 100,
        skills: 'HTML5, CSS3, JavaScript',
      },
      {
        id: 8,
        uniqueId: 'HS08',
        name: 'Pooja Deshmukh',
        email: 'pooja.d@example.com',
        education: 'MCA',
        appStatus: 'Pending',
        interviewStatus: 'Pending',
        phone: '9877788990',
        mobileNo: '9877788990',
        appliedDate: '22 Oct 2026',
        gender: 'Female',
        currentCity: 'Nagpur',
        currentState: 'Maharashtra',
        birthplaceState: 'Maharashtra',
        collegeName: 'VNIT Nagpur',
        collegeState: 'Maharashtra',
        degree: 'MCA',
        passingYear: '2023',
        tenthPercentage: 'Above 60%',
        twelfthPercentage: 'Above 60%',
        whichRoleLookingFor: 'MERN Developer',
        internshipExp: 'Yes',
        fullTimeExp: 'No',
        totalExp: 'Fresher',
        status: 'Complete Profile',
        profilePercentage: 100,
        skills: 'React, Node.js, Express',
      },
      {
        id: 9,
        uniqueId: 'HS09',
        name: 'Aryan Gupta',
        email: 'aryan.g@example.com',
        education: 'B.Tech CSE',
        appStatus: 'Pending',
        interviewStatus: 'Pending',
        phone: '9888899001',
        mobileNo: '9888899001',
        appliedDate: '21 Oct 2026',
        gender: 'Male',
        currentCity: 'Noida',
        currentState: 'Uttar Pradesh',
        birthplaceState: 'Uttar Pradesh',
        collegeName: 'Jaypee Institute',
        collegeState: 'Uttar Pradesh',
        degree: 'B.Tech CSE',
        passingYear: '2024',
        tenthPercentage: 'Above 60%',
        twelfthPercentage: 'Above 60%',
        whichRoleLookingFor: 'Full Stack Intern',
        internshipExp: 'Yes',
        fullTimeExp: 'No',
        totalExp: 'Fresher',
        status: 'Complete Profile',
        profilePercentage: 100,
        skills: 'Next.js, Tailwind, TypeScript',
      },
      {
        id: 10,
        uniqueId: 'HS10',
        name: 'Tanvi Joshi',
        email: 'tanvi.j@example.com',
        education: 'B.Sc IT',
        appStatus: 'Selected',
        interviewStatus: 'Completed',
        phone: '9899900112',
        mobileNo: '9899900112',
        appliedDate: '20 Oct 2026',
        gender: 'Female',
        currentCity: 'Ahmedabad',
        currentState: 'Gujarat',
        birthplaceState: 'Gujarat',
        collegeName: 'Gujarat University',
        collegeState: 'Gujarat',
        degree: 'B.Sc IT',
        passingYear: '2024',
        tenthPercentage: 'Above 60%',
        twelfthPercentage: 'Above 60%',
        whichRoleLookingFor: 'Frontend Intern',
        internshipExp: 'Yes',
        fullTimeExp: 'No',
        totalExp: 'Fresher',
        status: 'Complete Profile',
        profilePercentage: 100,
        skills: 'Frontend Development, Vue.js, CSS',
      },
    ];
  }, [internship]);

  const filteredApplicants = useMemo(() => {
    return defaultApplicants.filter((app) => {
      const q = searchTerm.trim().toLowerCase();
      const matchesSearch =
        !q ||
        app.uniqueId?.toLowerCase().includes(q) ||
        app.name.toLowerCase().includes(q) ||
        app.email.toLowerCase().includes(q) ||
        app.education.toLowerCase().includes(q);

      const matchesStatus =
        statusFilter === 'All' ||
        app.appStatus.toLowerCase() === statusFilter.toLowerCase();

      return matchesSearch && matchesStatus;
    });
  }, [defaultApplicants, searchTerm, statusFilter]);

  const [prevApplicantFilterKey, setPrevApplicantFilterKey] = useState(`${searchTerm}|${statusFilter}`);
  const applicantFilterKey = `${searchTerm}|${statusFilter}`;
  if (applicantFilterKey !== prevApplicantFilterKey) {
    setPrevApplicantFilterKey(applicantFilterKey);
    setCurrentPage(1);
  }

  // Pagination calculations
  const totalPages = Math.ceil(filteredApplicants.length / rowsPerPage) || 1;
  const paginatedApplicants = useMemo(() => {
    const startIndex = (currentPage - 1) * rowsPerPage;
    return filteredApplicants.slice(startIndex, startIndex + rowsPerPage);
  }, [filteredApplicants, currentPage, rowsPerPage]);

  if (!isOpen || !internship) return null;

  const title = internship.title || 'Frontend Developer Intern';
  const company = internship.company || 'PixelCraft Technologies';
  const totalCount = internship.activity?.totalApplications ?? defaultApplicants.length;
  const selectedCount = internship.activity?.selected ?? defaultApplicants.filter(a => a.appStatus === 'Selected').length;
  const rejectedCount = internship.activity?.rejected ?? defaultApplicants.filter(a => a.appStatus === 'Rejected').length;
  const pendingCount = internship.activity?.pendingInterview ?? defaultApplicants.filter(a => a.appStatus === 'Pending').length;

  const handleExportCSV = () => {
    if (filteredApplicants.length === 0) {
      toast.error('No candidate applications to export');
      return;
    }

    const headers = [
      'S.No',
      'Unique ID',
      'Candidate Name',
      'Email ID',
      'Education',
      'Application Status',
      'Interview Status',
    ];

    const rows = filteredApplicants.map((a, i) => [
      i + 1,
      `"${a.uniqueId || ''}"`,
      `"${a.name}"`,
      a.email,
      `"${a.education}"`,
      a.appStatus,
      a.interviewStatus,
    ]);

    const csvContent = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `${title.replace(/\s+/g, '_')}_applications.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    toast.success('Applications exported successfully');
  };

  const getAppStatusBadge = (status) => {
    switch (status?.toLowerCase()) {
      case 'selected':
        return (
          <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-normal bg-emerald-50 text-emerald-700 border border-emerald-200/60">
            Selected
          </span>
        );
      case 'rejected':
        return (
          <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-normal bg-rose-50 text-rose-700 border border-rose-200/60">
            Rejected
          </span>
        );
      case 'pending':
      default:
        return (
          <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-normal bg-amber-50 text-amber-700 border border-amber-200/60">
            Pending
          </span>
        );
    }
  };

  const getInterviewStatusCell = (status) => {
    if (status?.toLowerCase() === 'completed') {
      return (
        <span className="text-xs font-normal text-slate-600">
          Completed
        </span>
      );
    }
    return (
      <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-normal bg-amber-50 text-amber-700 border border-amber-200/60">
        Pending
      </span>
    );
  };

  return (
    <div className="fixed inset-0 z-60 flex items-center justify-center p-3 sm:p-5 bg-slate-900/60 backdrop-blur-xs font-['Inter',sans-serif] animate-in fade-in duration-150">
      <div className="bg-white w-full max-w-5xl rounded-2xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[92vh] animate-in zoom-in-95 duration-150">
        {/* Modal Header */}
        <div className="p-4 sm:p-5 border-b border-slate-100 flex items-start justify-between gap-3 bg-white shrink-0">
          <div>
            <h3 className="text-lg font-medium text-slate-800 tracking-tight">
              Applications · {title}
            </h3>
            <p className="text-xs text-slate-400 font-normal mt-0.5">
              {company} · {totalCount} applications
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center transition-colors cursor-pointer"
            title="Close"
          >
            <X size={18} strokeWidth={2} />
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-4 flex-1">
          {/* 4 Application Metric Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
            <div className="bg-white border border-slate-200/80 rounded-xl p-3.5 sm:p-4 shadow-2xs">
              <span className="text-[11px] font-normal text-slate-400 block mb-1">
                Total applications
              </span>
              <div className="text-xl sm:text-2xl font-medium text-slate-800">
                {totalCount}
              </div>
            </div>
            <div className="bg-white border border-slate-200/80 rounded-xl p-3.5 sm:p-4 shadow-2xs">
              <span className="text-[11px] font-normal text-slate-400 block mb-1">
                Selected
              </span>
              <div className="text-xl sm:text-2xl font-medium text-slate-800">
                {selectedCount}
              </div>
            </div>
            <div className="bg-white border border-slate-200/80 rounded-xl p-3.5 sm:p-4 shadow-2xs">
              <span className="text-[11px] font-normal text-slate-400 block mb-1">
                Rejected
              </span>
              <div className="text-xl sm:text-2xl font-medium text-slate-800">
                {rejectedCount}
              </div>
            </div>
            <div className="bg-white border border-slate-200/80 rounded-xl p-3.5 sm:p-4 shadow-2xs">
              <span className="text-[11px] font-normal text-slate-400 block mb-1">
                Pending interview
              </span>
              <div className="text-xl sm:text-2xl font-medium text-slate-800">
                {pendingCount}
              </div>
            </div>
          </div>

          {/* Search candidate or email & Status Filter Bar */}
          <div className="flex flex-col sm:flex-row items-center gap-3">
            <div className="flex-1 w-full">
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search candidate, unique ID or email"
                className="w-full h-9.5 px-3.5 text-xs bg-white border border-slate-200 rounded-lg text-slate-700 placeholder-slate-400 focus:outline-none focus:border-blue-500 transition-all font-normal"
              />
            </div>

            <div className="relative w-full sm:w-auto min-w-[140px]">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full appearance-none h-9.5 pl-3.5 pr-8 text-xs bg-white border border-slate-200 rounded-lg text-slate-600 hover:border-slate-300 focus:outline-none focus:border-blue-500 transition-all cursor-pointer font-normal"
              >
                <option value="All">All statuses</option>
                <option value="Pending">Pending</option>
                <option value="Selected">Selected</option>
                <option value="Rejected">Rejected</option>
              </select>
              <ChevronsUpDown
                size={14}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
              />
            </div>
          </div>

          {/* Applications Table with Proper Alignment and Light Typography */}
          <div className="overflow-x-auto border border-slate-200/70 rounded-xl bg-white shadow-2xs">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#FAFBFD] border-b border-slate-200/70 text-[11px] font-medium text-slate-400 select-none">
                  <th className="py-3 px-3 text-center w-14">S.No</th>
                  <th className="py-3 px-3 text-center w-28">Unique ID</th>
                  <th className="py-3 px-3 text-left">Candidate</th>
                  <th className="py-3 px-3 text-left">Email</th>
                  <th className="py-3 px-3 text-left">Education</th>
                  <th className="py-3 px-3 text-center w-36">Application Status</th>
                  <th className="py-3 px-3 text-center w-36">Interview Status</th>
                  <th className="py-3 px-3 text-center w-28 sticky right-0 bg-[#FAFBFD] z-10">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 bg-white text-[11px] text-slate-600">
                {paginatedApplicants.length === 0 ? (
                  <tr>
                    <td
                      colSpan={8}
                      className="px-4 py-8 text-center text-slate-400 text-xs font-normal"
                    >
                      No candidate applications found matching your criteria.
                    </td>
                  </tr>
                ) : (
                  paginatedApplicants.map((app, idx) => {
                    const serialNumber = (currentPage - 1) * rowsPerPage + idx + 1;
                    return (
                      <tr
                        key={app.id || idx}
                        className="group hover:bg-blue-50/30 transition-colors border-b border-slate-100 text-[11px] font-normal text-slate-600"
                      >
                        {/* 1. S.NO. -> text-center */}
                        <td className="px-3 py-2.5 text-center text-slate-400 font-normal whitespace-nowrap">
                          {serialNumber}
                        </td>

                        {/* 2. UNIQUE ID -> text-center */}
                        <td className="px-3 py-2.5 text-center font-normal text-blue-600 whitespace-nowrap">
                          {app.uniqueId}
                        </td>

                        {/* 3. CANDIDATE -> text-left */}
                        <td className="px-3 py-2.5 text-left font-normal text-slate-700 whitespace-nowrap">
                          {app.name}
                        </td>

                        {/* 4. EMAIL -> text-left */}
                        <td className="px-3 py-2.5 text-left text-slate-500 font-normal whitespace-nowrap">
                          {app.email}
                        </td>

                        {/* 5. EDUCATION -> text-left */}
                        <td className="px-3 py-2.5 text-left text-slate-500 font-normal whitespace-nowrap">
                          {app.education}
                        </td>

                        {/* 6. APPLICATION STATUS -> text-center */}
                        <td className="px-3 py-2.5 text-center whitespace-nowrap">
                          {getAppStatusBadge(app.appStatus)}
                        </td>

                        {/* 7. INTERVIEW STATUS -> text-center */}
                        <td className="px-3 py-2.5 text-center whitespace-nowrap">
                          {getInterviewStatusCell(app.interviewStatus)}
                        </td>

                        {/* 8. ACTION -> text-center */}
                        <td className="px-3 py-2 text-center whitespace-nowrap sticky right-0 bg-white group-hover:bg-[#F6F9FE] border-l border-slate-100/90 shadow-[-4px_0_8px_-2px_rgba(0,0,0,0.04)] z-10 transition-colors">
                          <ViewButton
                            onClick={() => setSelectedCandidate(app)}
                            label="View"
                          />
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>

            {/* Pagination Controls */}
            {filteredApplicants.length > 0 && (
              <CommonPagination
                currentPage={currentPage}
                totalPages={totalPages}
                totalItems={filteredApplicants.length}
                rowsPerPage={rowsPerPage}
                pageSizeOptions={[10, 25, 50, 100, 500, 1000]}
                onPageChange={setCurrentPage}
                onRowsPerPageChange={(size) => {
                  setRowsPerPage(size);
                  setCurrentPage(1);
                }}
              />
            )}
          </div>

          {/* Sample records note */}
          <p className="text-[11px] text-slate-400 font-normal pt-1">
            Sample candidate records only. Connect backend to show real applicants.
          </p>
        </div>

        {/* Modal Footer */}
        <div className="p-4 sm:p-5 border-t border-slate-100 bg-white flex items-center justify-between gap-3 shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs font-normal transition-colors cursor-pointer border border-slate-200/60"
          >
            Close
          </button>
          <button
            type="button"
            onClick={handleExportCSV}
            className="px-4 py-2 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-medium shadow-2xs transition-colors cursor-pointer"
          >
            Export applications
          </button>
        </div>
      </div>

      {/* 5-Section Candidate Profile View Modal matching User Management screenshot */}
      {selectedCandidate && (
        <CandidateViewModal
          user={selectedCandidate}
          onClose={() => setSelectedCandidate(null)}
        />
      )}
    </div>
  );
}
