import { CheckCircle2, ArrowRight } from "lucide-react";

const CareerProgram = () => {
  return (
    <div className=" bg-slate-50 px-4  mt-12 font-sans sm:px-6 lg:px-8">
      <section className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="mb-8">
          <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
            Career Programs
          </span>

          <h2 className="mt-1 text-3xl font-extrabold text-slate-900">
            Build your career.
          </h2>

          <p className="mt-1 text-sm text-slate-600">
            Structured programs designed to help you gain skills, experience,
            and career confidence.
          </p>
        </div>

        {/* Career Programs */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {/* Internship Program */}
          <div className="flex flex-col justify-between rounded-2xl border border-slate-100 bg-white p-8 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-md">
            <div>
              <div className="text-2xl font-extrabold text-blue-600">
                ₹10,000
              </div>

              <h3 className="mt-2 text-xl font-bold text-slate-900">
                Internship Program
              </h3>

              <p className="mt-1 text-sm text-slate-500">
                Build practical skills and gain experience through a structured
                internship program.
              </p>

              <ul className="mt-6 space-y-3 text-sm text-slate-700">
                <li className="flex items-center">
                  <CheckCircle2 className="mr-2.5 h-4 w-4 flex-shrink-0 text-emerald-500" />
                  Gain practical experience
                </li>

                <li className="flex items-center">
                  <CheckCircle2 className="mr-2.5 h-4 w-4 flex-shrink-0 text-emerald-500" />
                  Professional resume building
                </li>

                <li className="flex items-center">
                  <CheckCircle2 className="mr-2.5 h-4 w-4 flex-shrink-0 text-emerald-500" />
                  Interview preparation
                </li>

                <li className="flex items-center">
                  <CheckCircle2 className="mr-2.5 h-4 w-4 flex-shrink-0 text-emerald-500" />
                  Job-ready skill development
                </li>

                <li className="flex items-center">
                  <CheckCircle2 className="mr-2.5 h-4 w-4 flex-shrink-0 text-emerald-500" />
                  Job placement support
                </li>
              </ul>
            </div>

            <div className="mt-8">
              <button
                type="button"
                className="flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-medium text-white transition duration-200 hover:bg-blue-700"
              >
                <span>Learn More</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Corporate Launchpad */}
          <div className="flex flex-col justify-between rounded-2xl bg-[#0b1329] p-8 text-white shadow-md transition duration-200 hover:-translate-y-1">
            <div>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-extrabold text-blue-400">
                  ₹1,20,000
                </span>

                <span className="text-xs text-slate-400">
                  / 12 months
                </span>
              </div>

              <h3 className="mt-2 text-xl font-bold text-white">
                Corporate Launchpad
              </h3>

              <p className="mt-1 text-sm text-slate-300">
                Gain real-world exposure and build the experience needed to
                transition into professional roles.
              </p>

              <ul className="mt-6 space-y-3 text-sm text-slate-200">
                <li className="flex items-center">
                  <CheckCircle2 className="mr-2.5 h-4 w-4 flex-shrink-0 text-emerald-400" />
                  Work on real projects
                </li>

                <li className="flex items-center">
                  <CheckCircle2 className="mr-2.5 h-4 w-4 flex-shrink-0 text-emerald-400" />
                  Gain workplace experience
                </li>

                <li className="flex items-center">
                  <CheckCircle2 className="mr-2.5 h-4 w-4 flex-shrink-0 text-emerald-400" />
                  Get guidance from mentors
                </li>

                <li className="flex items-center">
                  <CheckCircle2 className="mr-2.5 h-4 w-4 flex-shrink-0 text-emerald-400" />
                  Build your professional portfolio
                </li>

                <li className="flex items-center">
                  <CheckCircle2 className="mr-2.5 h-4 w-4 flex-shrink-0 text-emerald-400" />
                  Get career support
                </li>
              </ul>
            </div>

            <div className="mt-8">
              <button
                type="button"
                className="flex items-center gap-2 rounded-xl bg-amber-400 px-6 py-3 font-medium text-slate-900 transition duration-200 hover:bg-amber-500"
              >
                <span>Explore Program</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CareerProgram;