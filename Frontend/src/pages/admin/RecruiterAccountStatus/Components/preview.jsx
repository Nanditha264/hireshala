import React, { useState, useMemo } from 'react';
import { Users, Hourglass, Ban, CheckCircle2, Search, ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react';

const recruiters = [
  { id: 1, name: 'Aarav Sharma', company: 'Razorpay', dateOfJoining: '2026-07-04', companyEmail: 'aarav.sharma@google.com', personalEmail: 'aarav.sharma@gmail.com', contact: '+91 9876543210', lastLogin: '2026-07-10 2:28 PM', status: 'Approved' },
  { id: 2, name: 'Sneha Patel', company: 'Flipkart', dateOfJoining: '2026-07-02', companyEmail: 'sneha.patel11@techjobs.com', personalEmail: 'sneha.patel11@gmail.com', contact: '+91 9123456789', lastLogin: '2026-07-10 10:08 AM', status: 'Approved' },
  { id: 3, name: 'Rohan Verma', company: 'Swiggy', dateOfJoining: '2026-07-02', companyEmail: 'rohan.verma011@careerhub.com', personalEmail: 'rohan.verma011@gmail.com', contact: '+91 9345678123', lastLogin: '2026-07-10 9:45 AM', status: 'Rejected' },
  { id: 4, name: 'Aarav Sharma', company: 'CRED', dateOfJoining: '2026-06-21', companyEmail: 'aarav.sharma@talentex.com', personalEmail: 'aarav.sharma@gmail.com', contact: '+91 9856471235', lastLogin: '2026-07-09 4:45 PM', status: 'On Hold' },
  { id: 5, name: 'Sneha Patel', company: 'Meesho', dateOfJoining: '2026-05-03', companyEmail: 'sneha.patel11@tcs.com', personalEmail: 'sneha.patel11@gmail.com', contact: '+91 7456985122', lastLogin: '2026-07-09 8:55 AM', status: 'Under Review' },
  { id: 6, name: 'Rohan Verma', company: 'Zerodha', dateOfJoining: '2026-06-10', companyEmail: 'rohan.verma01@workplace.com', personalEmail: 'rohan.verma01@gmail.com', contact: '+91 6541230257', lastLogin: '2026-07-08 2:45 PM', status: 'Approved' },
  { id: 7, name: 'Aarav Sharma', company: 'Zomato', dateOfJoining: '2026-05-28', companyEmail: 'aarav.sharma@google.com', personalEmail: 'aarav.sharma@gmail.com', contact: '+91 9456781234', lastLogin: '2026-07-08 11:25 AM', status: 'Approved' },
  { id: 8, name: 'Sneha Patel', company: 'PhonePe', dateOfJoining: '2026-06-17', companyEmail: 'sneha.patel11@tcs.com', personalEmail: 'sneha.patel11@gmail.com', contact: '+91 9345678123', lastLogin: '2026-07-08 10:37 AM', status: 'Under Review' },
  { id: 9, name: 'Rohan Verma', company: 'PhonePe', dateOfJoining: '2026-05-07', companyEmail: 'rohan.verma011@techjobs.com', personalEmail: 'rohan.verma011@gmail.com', contact: '+91 7896541258', lastLogin: '2026-07-07 12:45 PM', status: 'Rejected' },
  { id: 10, name: 'Aarav Sharma', company: 'PhonePe', dateOfJoining: '2026-04-26', companyEmail: 'aarav.sharma@microsoft.com', personalEmail: 'aarav.sharma@gmail.com', contact: '+91 9267813450', lastLogin: '2026-07-06 10:22 AM', status: 'On Hold' },
  { id: 11, name: 'Sneha Patel', company: 'Razorpay', dateOfJoining: '2026-04-22', companyEmail: 'sneha.patel11@tcs.com', personalEmail: 'sneha.patel11@gmail.com', contact: '+91 9456781234', lastLogin: '2026-07-05 12:22 PM', status: 'Rejected' },
  { id: 12, name: 'Rohan Verma', company: 'CRED', dateOfJoining: '2026-04-13', companyEmail: 'rohan.verma011@careerhub.com', personalEmail: 'rohan.verma011@gmail.com', contact: '+91 9345678123', lastLogin: '2026-07-05 10:22 AM', status: 'On Hold' },
  { id: 13, name: 'Aarav Sharma', company: 'Swiggy', dateOfJoining: '2026-03-26', companyEmail: 'aarav.sharma@tcx.com', personalEmail: 'aarav.sharma@gmail.com', contact: '+91 9856471235', lastLogin: '2026-07-05 10:02 AM', status: 'Approved' },
  { id: 14, name: 'Priya Nair', company: 'Ola', dateOfJoining: '2026-03-18', companyEmail: 'priya.nair@olacabs.com', personalEmail: 'priya.nair88@gmail.com', contact: '+91 9012345678', lastLogin: '2026-07-04 3:12 PM', status: 'Approved' },
  { id: 15, name: 'Karan Mehta', company: "Byju's", dateOfJoining: '2026-03-11', companyEmail: 'karan.mehta@byjus.com', personalEmail: 'karan.mehta21@gmail.com', contact: '+91 8123456790', lastLogin: '2026-07-04 11:40 AM', status: 'Under Review' },
  { id: 16, name: 'Ananya Iyer', company: 'Nykaa', dateOfJoining: '2026-03-05', companyEmail: 'ananya.iyer@nykaa.com', personalEmail: 'ananya.iyer@gmail.com', contact: '+91 9345120987', lastLogin: '2026-07-04 9:05 AM', status: 'Approved' },
  { id: 17, name: 'Vikram Singh', company: 'Paytm', dateOfJoining: '2026-02-26', companyEmail: 'vikram.singh@paytm.com', personalEmail: 'vikram.singh76@gmail.com', contact: '+91 9812345067', lastLogin: '2026-07-03 5:30 PM', status: 'Rejected' },
  { id: 18, name: 'Neha Gupta', company: 'Urban Company', dateOfJoining: '2026-02-20', companyEmail: 'neha.gupta@urbancompany.com', personalEmail: 'neha.gupta20@gmail.com', contact: '+91 9098765432', lastLogin: '2026-07-03 1:15 PM', status: 'On Hold' },
  { id: 19, name: 'Arjun Reddy', company: 'Swiggy', dateOfJoining: '2026-02-14', companyEmail: 'arjun.reddy@swiggy.in', personalEmail: 'arjun.reddy14@gmail.com', contact: '+91 8765432190', lastLogin: '2026-07-03 10:48 AM', status: 'Approved' },
  { id: 20, name: 'Ishita Kapoor', company: 'Dream11', dateOfJoining: '2026-02-08', companyEmail: 'ishita.kapoor@dream11.com', personalEmail: 'ishita.kapoor@gmail.com', contact: '+91 9234567810', lastLogin: '2026-07-02 4:22 PM', status: 'Under Review' },
  { id: 21, name: 'Siddharth Rao', company: 'Zerodha', dateOfJoining: '2026-02-01', companyEmail: 'siddharth.rao@zerodha.com', personalEmail: 'siddharth.rao01@gmail.com', contact: '+91 8901234567', lastLogin: '2026-07-02 12:05 PM', status: 'Approved' },
  { id: 22, name: 'Pooja Desai', company: 'Meesho', dateOfJoining: '2026-01-26', companyEmail: 'pooja.desai@meesho.com', personalEmail: 'pooja.desai26@gmail.com', contact: '+91 9345670128', lastLogin: '2026-07-02 9:37 AM', status: 'On Hold' },
  { id: 23, name: 'Rahul Malhotra', company: 'CRED', dateOfJoining: '2026-01-19', companyEmail: 'rahul.malhotra@cred.club', personalEmail: 'rahul.malhotra19@gmail.com', contact: '+91 9876123450', lastLogin: '2026-07-01 6:18 PM', status: 'Rejected' },
  { id: 24, name: 'Divya Menon', company: 'Flipkart', dateOfJoining: '2026-01-13', companyEmail: 'divya.menon@flipkart.com', personalEmail: 'divya.menon13@gmail.com', contact: '+91 8123409765', lastLogin: '2026-07-01 2:50 PM', status: 'Approved' },
  { id: 25, name: 'Aditya Joshi', company: 'PhonePe', dateOfJoining: '2026-01-07', companyEmail: 'aditya.joshi@phonepe.com', personalEmail: 'aditya.joshi07@gmail.com', contact: '+91 9012378456', lastLogin: '2026-07-01 10:30 AM', status: 'Under Review' },
  { id: 26, name: 'Kavya Pillai', company: 'Razorpay', dateOfJoining: '2025-12-30', companyEmail: 'kavya.pillai@razorpay.com', personalEmail: 'kavya.pillai30@gmail.com', contact: '+91 9756123480', lastLogin: '2026-06-30 3:44 PM', status: 'Approved' },
  { id: 27, name: 'Manish Chawla', company: 'Zomato', dateOfJoining: '2025-12-22', companyEmail: 'manish.chawla@zomato.com', personalEmail: 'manish.chawla22@gmail.com', contact: '+91 8934567012', lastLogin: '2026-06-30 11:05 AM', status: 'On Hold' },
  { id: 28, name: 'Ritika Bhatia', company: 'Ola', dateOfJoining: '2025-12-15', companyEmail: 'ritika.bhatia@olacabs.com', personalEmail: 'ritika.bhatia15@gmail.com', contact: '+91 9187654320', lastLogin: '2026-06-29 5:12 PM', status: 'Rejected' },
  { id: 29, name: "Varun Kulkarni", company: "Byju's", dateOfJoining: '2025-12-09', companyEmail: 'varun.kulkarni@byjus.com', personalEmail: 'varun.kulkarni09@gmail.com', contact: '+91 9023456781', lastLogin: '2026-06-29 1:27 PM', status: 'Approved' },
  { id: 30, name: 'Shreya Bansal', company: 'Nykaa', dateOfJoining: '2025-12-02', companyEmail: 'shreya.bansal@nykaa.com', personalEmail: 'shreya.bansal02@gmail.com', contact: '+91 9345678902', lastLogin: '2026-06-28 9:50 AM', status: 'Under Review' },
  { id: 31, name: 'Nikhil Saxena', company: 'Paytm', dateOfJoining: '2025-11-25', companyEmail: 'nikhil.saxena@paytm.com', personalEmail: 'nikhil.saxena25@gmail.com', contact: '+91 8765098234', lastLogin: '2026-06-27 4:38 PM', status: 'Approved' },
  { id: 32, name: 'Tanvi Shah', company: 'Urban Company', dateOfJoining: '2025-11-18', companyEmail: 'tanvi.shah@urbancompany.com', personalEmail: 'tanvi.shah18@gmail.com', contact: '+91 9012765430', lastLogin: '2026-06-27 12:14 PM', status: 'On Hold' },
  { id: 33, name: 'Devansh Trivedi', company: 'Dream11', dateOfJoining: '2025-11-11', companyEmail: 'devansh.trivedi@dream11.com', personalEmail: 'devansh.trivedi11@gmail.com', contact: '+91 9823456701', lastLogin: '2026-06-26 10:02 AM', status: 'Approved' },
];

const STATUS_STYLE = { Approved: '#059669', Rejected: '#DC2626', 'On Hold': '#D97706', 'Under Review': '#4F46E5', };
function StatCard({ icon, iconBg, label, value }) {
  return (
    <div className="flex items-center gap-4 bg-white border border-gray-200 rounded-2xl px-6 py-5 shadow-sm">
      <div className="flex items-center justify-center w-12 h-12 rounded-full shrink-0" style={{ backgroundColor: iconBg }}>
        {icon}
      </div>
      <div> <p className="text-sm text-gray-500">{label}</p> <p className="text-2xl font-bold mt-0.5" style={{ color: '#0F172A' }}>{value}</p> </div>
    </div>
  );
}

// function PlaceholderSidebar() {
//   const items = [
//     { icon: LayoutGrid, label: 'Dashboard' },
//     { icon: Building2, label: 'Industry Partners' },
//     { icon: FileText, label: 'Content Managment' },
//     { icon: GraduationCap, label: 'Career Guidance' },
//     { icon: Users2, label: 'Recruiter Account Status', active: true },
//     { icon: FolderCog, label: 'Settings' },
//   ];
//   return (
//     <aside style={{ width: 260, backgroundColor: '#0B1E3D' }} className="hidden lg:flex flex-col text-white shrink-0">
//       {/* <div className="px-6 py-6 border-b border-white/10">
//         <p className="text-xl font-bold tracking-wide">HIRESHALA</p>
//         <p className="text-[10px] tracking-widest text-blue-200 mt-1">RECRUIT . CONNECT . GROW.</p>
//       </div> */}
//       {/* <nav className="flex-1 py-4 overflow-y-auto">
//         {items.map(({ icon: Icon, label, active }) => (
//           <div
//             key={label}
//             className="flex items-center gap-3 px-6 py-3 text-sm cursor-pointer"
//             style={active ? { backgroundColor: '#12294F', color: '#60A5FA', borderRight: '3px solid #60A5FA' } : { color: '#B9C4D8' }}
//           >
//             <Icon size={18} />
//             {label}
//           </div>
//         ))}
//       </nav> */}
//     </aside>
//   );
// }

// function PlaceholderHeader() {
//   return (
//     // <header className="flex items-center justify-between bg-white border-b border-gray-200 px-6 py-4">
//     //   <div className="flex items-center gap-3">
//     //     <Menu size={20} className="text-gray-400 lg:hidden" />
//     //     <h1 className="text-xl font-bold" style={{ color: '#0B1E3D' }}>Recruiter Account Status</h1>
//     //   </div>
//     //   <div className="flex items-center gap-4">
//     //     <Bell size={20} className="text-gray-400" />
//     //     <div className="flex items-center gap-2 bg-gray-100 rounded-full pl-1 pr-3 py-1">
//     //       <div className="w-7 h-7 rounded-full bg-blue-200 flex items-center justify-center text-xs font-semibold text-blue-700">A</div>
//     //       <span className="text-sm text-gray-700 font-medium">Admin</span>
//     //       <ChevronDown size={14} className="text-gray-400" />
//     //     </div>
//     //   </div>
//     // </header>
//   );
// }

export default function RecruiterDashboardPreview() {
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(13);

  const filtered = useMemo(() => {
    if (!search.trim()) return recruiters;
    const q = search.toLowerCase();
    return recruiters.filter(
      (r) => r.company.toLowerCase().includes(q) || r.name.toLowerCase().includes(q) || r.status.toLowerCase().includes(q)
    );
  }, [search]);
  const pageCount = Math.max(1, Math.ceil(filtered.length / rowsPerPage));
  const start = (page - 1) * rowsPerPage;
  const pageRows = filtered.slice(start, start + rowsPerPage);
  const stats = {
    total: recruiters.length,
    underReview: recruiters.filter((r) => r.status === 'Under Review').length,
    rejected: recruiters.filter((r) => r.status === 'Rejected').length,
    approved: recruiters.filter((r) => r.status === 'Approved').length,
  };
  const columns = ['S.NO', 'RECRUITER NAME', 'COMPANY', 'DATE OF JOINING', 'COMPANY EMAIL', 'PERSONAL EMAIL', 'CONTACT', 'LAST LOGIN', 'STATUS'];
  return (
    <div className="flex min-h-screen" style={{ backgroundColor: '#F5F7FB' }}>
      <PlaceholderSidebar />

      <div className="flex-1 flex flex-col min-w-0">
        <PlaceholderHeader />

        <main className="flex-1 min-w-0 p-6 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <StatCard label="Total Recruiters" value={stats.total} icon={<Users size={22} color="#2563EB" />} iconBg="#DBEAFE" />
            <StatCard label="Under Review" value={stats.underReview} icon={<Hourglass size={22} color="#D97706" />} iconBg="#FEF3C7" />
            <StatCard label="Rejected" value={stats.rejected} icon={<Ban size={22} color="#DC2626" />} iconBg="#FEE2E2" />
            <StatCard label="Approved" value={stats.approved} icon={<CheckCircle2 size={22} color="#059669" />} iconBg="#D1FAE5" />
          </div>
          <div className="bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden">
            <div className="p-5 border-b border-gray-100 flex items-center gap-3">
              <div className="relative flex-1">
                <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => { setSearch(e.target.value); setPage(1); }}
                  placeholder="Search by company name,job title,status....."
                  className="w-full pl-11 pr-4 py-2.5 rounded-lg border border-gray-200 bg-white text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-100"
                />
              </div>
              <button className="flex items-center gap-2 px-4 py-2.5 rounded-lg border border-gray-200 bg-white text-sm text-gray-600 shrink-0">            
                Filter
                <ChevronDown size={16} />
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse" style={{ minWidth: 1100 }}>
                <thead>
                  <tr className="border-b border-gray-100" style={{ backgroundColor: '#F9FAFB' }}>
                    {columns.map((col) => (
                      <th key={col} className="px-4 py-3 text-xs font-medium text-gray-400 tracking-wide whitespace-nowrap">
                        {col}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {pageRows.map((r) => (
                    <tr key={r.id} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="px-4 py-3 text-sm text-gray-500">{r.id}</td>
                      <td className="px-4 py-3 text-sm font-semibold text-gray-900 whitespace-nowrap">{r.name}</td>
                      <td className="px-4 py-3 text-sm text-gray-600 whitespace-nowrap">{r.company}</td>
                      <td className="px-4 py-3 text-sm text-gray-600 whitespace-nowrap">{r.dateOfJoining}</td>
                      <td className="px-4 py-3 text-sm text-gray-600 whitespace-nowrap">{r.companyEmail}</td>
                      <td className="px-4 py-3 text-sm text-gray-600 whitespace-nowrap">{r.personalEmail}</td>
                      <td className="px-4 py-3 text-sm text-gray-600 whitespace-nowrap">{r.contact}</td>
                      <td className="px-4 py-3 text-sm text-gray-600 whitespace-nowrap">{r.lastLogin}</td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <span className="text-sm font-semibold" style={{ color: STATUS_STYLE[r.status] }}>{r.status}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 px-5 py-4 border-t border-gray-100">
              <p className="text-sm text-gray-500">
                Showing {filtered.length === 0 ? 0 : start + 1} to {Math.min(start + rowsPerPage, filtered.length)} of {filtered.length} recruiters.
              </p>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                    disabled={page === 1}
                    className="w-8 h-8 flex items-center justify-center rounded-md border border-gray-200 text-gray-400 disabled:opacity-50"
                  >
                    <ChevronLeft size={16} />
                  </button>
                  {Array.from({ length: pageCount }, (_, i) => i + 1).map((p) => (
                    <button
                      key={p}
                      onClick={() => setPage(p)}
                      className="w-8 h-8 flex items-center justify-center rounded-md text-sm font-medium"
                      style={p === page ? { backgroundColor: '#2563EB', color: '#fff' } : { color: '#4B5563' }}
                    >
                      {p}
                    </button>
                  ))}
                  <button
                    onClick={() => setPage((p) => Math.min(pageCount, p + 1))}
                    disabled={page === pageCount}
                    className="w-8 h-8 flex items-center justify-center rounded-md border border-gray-200 text-gray-400 disabled:opacity-50"
                  >
                    <ChevronRight size={16} />
                  </button>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  Rows per page:
                  <div className="relative">
                    <select
                      value={rowsPerPage}
                      onChange={(e) => { setRowsPerPage(Number(e.target.value)); setPage(1); }}
                      className="appearance-none border border-gray-200 rounded-md pl-2 pr-6 py-1 text-sm text-gray-700 bg-white focus:outline-none"
                    >
                      {[10, 13, 25, 50].map((n) => <option key={n} value={n}>{n}</option>)}
                    </select>
                    <ChevronDown size={14} className="absolute right-1.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                  </div> </div> </div> </div> </div> </main> </div> </div> ); }