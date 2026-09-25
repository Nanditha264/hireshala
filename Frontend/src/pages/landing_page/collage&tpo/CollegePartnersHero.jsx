
import React from "react";
import {
  ArrowRight,
  Briefcase,
  Users,
  GraduationCap,
  TrendingUp,
} from "lucide-react";

export default function CollegePartnersHero() {
  return (
    <div className="min-h-screen bg-[#F8F9FF] px-4 py-16 font-sans text-[#002068] sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-7xl">

        {/* Hero Content */}
        <div className="mx-auto max-w-4xl text-center">

          {/* Badge */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#D8E2F5] bg-white px-4 py-2 text-xs font-semibold text-[#003399] shadow-sm">
            <span className="h-2 w-2 rounded-full bg-[#005DF6]" />
            <span>For Colleges & TPOs</span>
          </div>

          {/* Heading */}
          <h1 className="text-xl font-extrabold leading-tight tracking-tight text-[#002068] sm:text-5xl lg:text-5xl">
            Build Stronger Career Opportunities for Your Students
          </h1>

          {/* Description */}
          <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
            Connect your students with jobs, internships, campus placements
            and industry programs through HireShala.
          </p>

          {/* Buttons */}
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <button
              className="
                flex w-full items-center justify-center gap-2
                rounded-lg bg-[#003399] px-7 py-3.5
                text-sm font-semibold text-white
                shadow-sm transition-all duration-200
                hover:bg-[#002776]
                sm:w-auto
              "
            >
              <span>Partner With HireShala</span>
              <ArrowRight className="h-4 w-4" />
            </button>

            <button
              className="
                w-full rounded-lg border border-[#C9D5EA]
                bg-white px-7 py-3.5
                text-sm font-semibold text-[#003399]
                transition-all duration-200
                hover:border-[#003399]
                hover:bg-[#F3F6FF]
                sm:w-auto
              "
            >
              Explore Programs
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="mx-auto mt-16 max-w-5xl border-y border-[#DCE5F2] bg-white">
          <div className="grid grid-cols-2 md:grid-cols-4">

            <div className="border-b border-[#DCE5F2] px-6 py-7 text-center md:border-b-0 md:border-r">
              <div className="text-3xl font-extrabold text-[#002068] sm:text-4xl">
                500+
              </div>
              <div className="mt-1 text-xs text-slate-500 sm:text-sm">
                Colleges Partnered
              </div>
            </div>

            <div className="border-b border-[#DCE5F2] px-6 py-7 text-center md:border-b-0 md:border-r">
              <div className="text-3xl font-extrabold text-[#002068] sm:text-4xl">
                50K+
              </div>
              <div className="mt-1 text-xs text-slate-500 sm:text-sm">
                Students Placed
              </div>
            </div>

            <div className="border-b border-[#DCE5F2] px-6 py-7 text-center md:border-b-0 md:border-r">
              <div className="text-3xl font-extrabold text-[#002068] sm:text-4xl">
                1,200+
              </div>
              <div className="mt-1 text-xs text-slate-500 sm:text-sm">
                Hiring Companies
              </div>
            </div>

            <div className="px-6 py-7 text-center">
              <div className="text-3xl font-extrabold text-[#002068] sm:text-4xl">
                98%
              </div>
              <div className="mt-1 text-xs text-slate-500 sm:text-sm">
                Placement Success
              </div>
            </div>

          </div>
        </div>

        {/* Feature Cards */}
        <div className="mt-12 grid grid-cols-1 gap-5 text-left sm:grid-cols-2 lg:grid-cols-4">

          {/* Card 1 */}
          <div className="rounded-xl border border-[#DCE5F2] bg-white p-6 transition-all duration-200 hover:-translate-y-1 hover:border-[#B9C9E5] hover:shadow-[0_8px_25px_rgba(0,32,104,0.08)]">
            <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-lg bg-[#EEF3FF] text-[#003399]">
              <Briefcase className="h-5 w-5" />
            </div>

            <h3 className="text-lg font-bold text-[#002068]">
              Campus Placements
            </h3>

            <p className="mt-2 text-sm leading-6 text-slate-500">
              Connect your students with top recruiters for on-campus and
              virtual placement drives.
            </p>
          </div>

          {/* Card 2 */}
          <div className="rounded-xl border border-[#DCE5F2] bg-white p-6 transition-all duration-200 hover:-translate-y-1 hover:border-[#B9C9E5] hover:shadow-[0_8px_25px_rgba(0,32,104,0.08)]">
            <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-lg bg-[#EEF3FF] text-[#003399]">
              <Users className="h-5 w-5" />
            </div>

            <h3 className="text-lg font-bold text-[#002068]">
              Internship Programs
            </h3>

            <p className="mt-2 text-sm leading-6 text-slate-500">
              Help students gain real-world experience through curated
              internship opportunities.
            </p>
          </div>

          {/* Card 3 */}
          <div className="rounded-xl border border-[#DCE5F2] bg-white p-6 transition-all duration-200 hover:-translate-y-1 hover:border-[#B9C9E5] hover:shadow-[0_8px_25px_rgba(0,32,104,0.08)]">
            <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-lg bg-[#EEF3FF] text-[#003399]">
              <GraduationCap className="h-5 w-5" />
            </div>

            <h3 className="text-lg font-bold text-[#002068]">
              Industry Workshops
            </h3>

            <p className="mt-2 text-sm leading-6 text-slate-500">
              Bring industry experts to your campus for skill-building
              workshops and seminars.
            </p>
          </div>

          {/* Card 4 */}
          <div className="rounded-xl border border-[#DCE5F2] bg-white p-6 transition-all duration-200 hover:-translate-y-1 hover:border-[#B9C9E5] hover:shadow-[0_8px_25px_rgba(0,32,104,0.08)]">
            <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-lg bg-[#EEF3FF] text-[#003399]">
              <TrendingUp className="h-5 w-5" />
            </div>

            <h3 className="text-lg font-bold text-[#002068]">
              Career Programs
            </h3>

            <p className="mt-2 text-sm leading-6 text-slate-500">
              Structured career development programs designed for student
              success.
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}

