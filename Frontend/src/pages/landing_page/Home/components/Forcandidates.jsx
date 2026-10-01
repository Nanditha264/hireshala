import {
    Search,
    User,
    Rocket,
    CheckCircle2,
    ArrowRight,
  } from "lucide-react";
  import { useNavigate } from "react-router-dom";
  const ForCandidates = () => {
    const navigate = useNavigate();
    return (
      <div className=" bg-slate-50 px-4  py-12 font-inter sm:px-6 lg:px-8">
        <section className="mx-auto max-w-7xl">
          {/* Section Header */}
          <div className="mb-8">
            <span className="text-sm sm:text-base font-bold uppercase tracking-wider text-blue-600 font-inter">
              For Candidates
            </span>
  
            <h2 className="mt-1 text-3xl font-extrabold text-slate-900 font-inter">
              Choose the support you need.
            </h2>
  
            <p className="mt-1 text-sm text-slate-600 font-inter">
              Get the right support at every step — from finding jobs to building
              your career.
            </p>
          </div>
  
          {/* Candidate Support Cards */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {/* Card 1 — Job Marketplace */}
            <div className="flex flex-col justify-between rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-md">
              <div>
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                    <Search className="h-5 w-5" />
                  </div>
  
                  <span className="rounded-md bg-emerald-100 px-2.5 py-1 text-xs font-semibold text-emerald-800">
                    FREE
                  </span>
                </div>
  
                <h3 className="text-lg font-bold text-slate-900">
                Job & Internship Marketplace
                </h3>
  
                <p className="mt-1 text-xs text-slate-500">
                Find jobs and internships and apply directly — completely free for candidates.
                </p>
  
                <ul className="mt-4 space-y-2.5 text-xs text-slate-700">
                  <li className="flex items-center">
                    <CheckCircle2 className="mr-2 h-3.5 w-3.5 flex-shrink-0 text-emerald-500" />
                    Search jobs & internships
                  </li>
  
                  <li className="flex items-center">
                    <CheckCircle2 className="mr-2 h-3.5 w-3.5 flex-shrink-0 text-emerald-500" />
                    Create your free account
                  </li>
  
                  <li className="flex items-center">
                    <CheckCircle2 className="mr-2 h-3.5 w-3.5 flex-shrink-0 text-emerald-500" />
                    Apply directly to companies
                  </li>
  
                  <li className="flex items-center">
                    <CheckCircle2 className="mr-2 h-3.5 w-3.5 flex-shrink-0 text-emerald-500" />
                    Track your applications
                  </li>
                  <li className="flex items-center">
                    <CheckCircle2 className="mr-2 h-3.5 w-3.5 flex-shrink-0 text-emerald-500" />
                    No application fee
                  </li>
                </ul>
              </div>
  
              <div className="mt-6">
                <a
                  href="/jobs"
                  className="inline-flex items-center justify-center gap-2 w-full py-3 px-5 rounded-xl bg-[#1D68F3] hover:bg-[#1554C8] text-white text-xs sm:text-sm font-bold transition duration-200 shadow-md hover:shadow-lg cursor-pointer"
                >
                  <span>Explore Jobs & Internships</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>
  
            {/* Card 2 — Managed Hiring */}
            <div className="flex flex-col justify-between rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-md">
              <div>
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                    <User className="h-5 w-5" />
                  </div>
  
                  <span className="rounded-md bg-blue-100 px-2.5 py-1 text-xs font-semibold text-blue-800">
                    ₹200
                  </span>
                </div>
  
                <h3 className="text-lg font-bold text-slate-900">
                Managed Hiring
                </h3>
  
                <p className="mt-1 text-xs text-slate-500">
                Get end-to-end hiring support from application to joining.
                </p>
  
                <ul className="mt-4 space-y-2.5 text-xs text-slate-700">
                  <li className="flex items-center">
                    <CheckCircle2 className="mr-2 h-3.5 w-3.5 flex-shrink-0 text-emerald-500" />
                    100% interview process support
                  </li>
  
                  <li className="flex items-center">
                    <CheckCircle2 className="mr-2 h-3.5 w-3.5 flex-shrink-0 text-emerald-500" />
                    Fast interview coordination
                  </li>
  
                  <li className="flex items-center">
                    <CheckCircle2 className="mr-2 h-3.5 w-3.5 flex-shrink-0 text-emerald-500" />
                    Regular selection & rejection updates
                  </li>
  
                  <li className="flex items-center">
                    <CheckCircle2 className="mr-2 h-3.5 w-3.5 flex-shrink-0 text-emerald-500" />
                    Clear communication throughout
                  </li>
                  <li className="flex items-center">
                    <CheckCircle2 className="mr-2 h-3.5 w-3.5 flex-shrink-0 text-emerald-500" />
                    Joining support
                  </li>
                  <li className="flex items-center">
                    <CheckCircle2 className="mr-2 h-3.5 w-3.5 flex-shrink-0 text-emerald-500" />
                    HireShala-managed hiring for client companies
                  </li>
                  
                </ul>
              </div>
  
              <div className="mt-6">
                <a
                  href="/candidate-login"
                  className="inline-flex items-center justify-center gap-2 w-full py-3 px-5 rounded-xl bg-[#1D68F3] hover:bg-[#1554C8] text-white text-xs sm:text-sm font-bold transition duration-200 shadow-md hover:shadow-lg cursor-pointer"
                >
                  <span>Get Support</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>
  
            {/* Card 3 — Career Guidance */}
            <div className="flex flex-col justify-between rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-md">
              <div>
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-50 text-purple-600">
                    <Rocket className="h-5 w-5" />
                  </div>
  
                  <span className="rounded-md bg-purple-100 px-2.5 py-1 text-xs font-semibold text-purple-800">
                  ₹999 / YEAR
                  </span>
                </div>
  
                <h3 className="text-lg font-bold text-slate-900">
                Career Support
                </h3>
  
                <p className="mt-1 text-xs text-slate-500">
                Get 1-year personalized support for your job & internship journey.
                </p>
  
                <ul className="mt-4 space-y-2.5 text-xs text-slate-700">
                  <li className="flex items-center">
                    <CheckCircle2 className="mr-2 h-3.5 w-3.5 flex-shrink-0 text-emerald-500" />
                    Resume & profile support
                  </li>
  
                  <li className="flex items-center">
                    <CheckCircle2 className="mr-2 h-3.5 w-3.5 flex-shrink-0 text-emerald-500" />
                    Job & internship guidance
                  </li>
  
                  <li className="flex items-center">
                    <CheckCircle2 className="mr-2 h-3.5 w-3.5 flex-shrink-0 text-emerald-500" />
                    Updates on relevant opportunities
                  </li>
  
                  <li className="flex items-center">
                    <CheckCircle2 className="mr-2 h-3.5 w-3.5 flex-shrink-0 text-emerald-500" />
                    Get updates via Call, Email & WhatsApp
                  </li>
                  <li className="flex items-center">
                    <CheckCircle2 className="mr-2 h-3.5 w-3.5 flex-shrink-0 text-emerald-500" />
                    Ongoing career guidance & support
                  </li>
                </ul>
              </div>
  
              <div className="mt-6">
                <a
                  href="/candidate-login"
                  className="inline-flex items-center justify-center gap-2 w-full py-3 px-5 rounded-xl bg-[#1D68F3] hover:bg-[#1554C8] text-white text-xs sm:text-sm font-bold transition duration-200 shadow-md hover:shadow-lg cursor-pointer"
                >
                  <span>Get Career Support</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </section>
      </div>
    );
  };
  
  export default ForCandidates;
