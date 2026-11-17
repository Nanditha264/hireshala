import { CheckCircle2, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
const CareerProgram = () => {
  const navigate = useNavigate();
  return (
    <div className=" bg-slate-50 px-4  mt-12 font-inter sm:px-6 lg:px-8">
      <section className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="mb-8">
          <span className="text-sm sm:text-base font-bold uppercase tracking-wider text-blue-600 font-inter">
            Career Programs
          </span>

          <h2 className="mt-1 text-xl md:text-3xl font-extrabold text-slate-900  font-inter">
            Build Your Career.
          </h2>

          <p className="mt-1 text-sm text-slate-600 font-inter">
            Structured programs to help you gain skills, experience & opportunities.
            Gain real-world experience and become industry-ready.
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
                Get internship opportunities with our partner companies.
              </p>

              <ul className="mt-6 space-y-3 text-sm text-slate-700">
                <li className="flex items-center">
                  <CheckCircle2 className="mr-2.5 h-4 w-4 flex-shrink-0 text-emerald-500" />
                  30-Day Selection Guarantee

                </li>

                <li className="flex items-center">
                  <CheckCircle2 className="mr-2.5 h-4 w-4 flex-shrink-0 text-emerald-500" />
                  100% Refund if Not Selected Within 30 Days
                </li>

                <li className="flex items-center">
                  <CheckCircle2 className="mr-2.5 h-4 w-4 flex-shrink-0 text-emerald-500" />
                  Direct Internship Opportunities with Companies
                </li>

                <li className="flex items-center">
                  <CheckCircle2 className="mr-2.5 h-4 w-4 flex-shrink-0 text-emerald-500" />
                  Personalized Support Throughout the Selection Process

                </li>

                <li className="flex items-center">
                  <CheckCircle2 className="mr-2.5 h-4 w-4 flex-shrink-0 text-emerald-500" />
                  One-on-One Mentorship and Career Guidance
                </li>
              </ul>
            </div>

            <div className="mt-8">
              <button
                onClick={() => navigate("/candidate-login")}
                type="button"
                className="flex cursor-pointer items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-medium text-white transition duration-200 hover:bg-blue-700"
              >
                <span>Get Started</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Corporate Launchpad */}
          <div className="flex flex-col justify-between rounded-2xl bg-[#00143D] p-8 text-white shadow-md transition duration-200 hover:-translate-y-1">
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
                A structured fresher program to learn, train, and work with partner companies on real-world projects.
              </p>

              <ul className="mt-6 space-y-3 text-sm text-slate-200">
                <li className="flex items-center">
                  <CheckCircle2 className="mr-2.5 h-4 w-4 flex-shrink-0 text-emerald-400" />
                  Work on Live Projects
                </li>

                <li className="flex items-center">
                  <CheckCircle2 className="mr-2.5 h-4 w-4 flex-shrink-0 text-emerald-400" />
                  Gain Hands-On Industry Experience

                </li>

                <li className="flex items-center">
                  <CheckCircle2 className="mr-2.5 h-4 w-4 flex-shrink-0 text-emerald-400" />
                  Learn Through Industry-Focused Training

                </li>

                <li className="flex items-center">
                  <CheckCircle2 className="mr-2.5 h-4 w-4 flex-shrink-0 text-emerald-400" />
                  Work with Partner Companies

                </li>

                <li className="flex items-center">
                  <CheckCircle2 className="mr-2.5 h-4 w-4 flex-shrink-0 text-emerald-400" />
                  Build Skills and Professional Confidence
                  </li>
                <li className="flex items-center">
                  <CheckCircle2 className="mr-2.5 h-4 w-4 flex-shrink-0 text-emerald-400" />
                  Get Career Support Throughout the Program
                </li>
              </ul>
            </div>

            <div className="mt-8">
              <button
                onClick={() => navigate("/candidate-login")}
                type="button"
                className="flex items-center cursor-pointer gap-2 rounded-xl bg-amber-400 px-6 py-3 font-medium text-slate-900 transition duration-200 hover:bg-amber-500"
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