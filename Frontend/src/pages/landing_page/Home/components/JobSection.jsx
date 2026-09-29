import React, { useRef, useState, useEffect, memo } from 'react';
import { Link } from 'react-router-dom';
import OpportunityCard from '../../../../components/cards/OpportunityCard/OpportunityCard';

const JobSection = ({ jobs, onCardClick }) => {
  const scrollContainerRef = useRef(null);
  const [hasScrolledLeft, setHasScrolledLeft] = useState(false);

  const checkScroll = () => {
    if (scrollContainerRef.current) {
      setHasScrolledLeft(scrollContainerRef.current.scrollLeft > 10);
    }
  };

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (container) {
      container.addEventListener('scroll', checkScroll);
      checkScroll();
      return () => container.removeEventListener('scroll', checkScroll);
    }
  }, []);

  const scroll = (direction) => {
    const container = scrollContainerRef.current;
    if (container) {
      const cardElement = container.firstElementChild;
      const cardWidth = cardElement ? cardElement.offsetWidth : 280;
      const computedGap = parseFloat(window.getComputedStyle(container).gap) || 24;
      const scrollAmount = cardWidth + computedGap;

      if (direction === 'left') {
        container.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
      } else {
        container.scrollBy({ left: scrollAmount, behavior: 'smooth' });
      }
    }
  };


  // Extended list of jobs with rich details for the modal popup
  const featuredJobs = [
    {
      id: 1,
      title: "Software Development Engineer",
      company: "HireShala",
      location: "Bengaluru, Karnataka",
      experience: "0-1 Year",
      package: "₹ 6.0 - 9.0 LPA",
      workMode: "Hybrid",
      badge: "Managed by HireShala",
      numberOfOpenings: 21,
      datePosted: "01-07-2026",
      applicationEnd: "30-07-2026",
      aboutRole: "We are looking for a passionate and motivated Software Engineering trainee to join our dynamic team. You will work on real-world projects, contribute to product development, and learn from experienced engineers.",
      responsibilities: [
        "Collaborate with developers and product teams to build impactful solutions.",
        "Write clean, efficient, and maintainable code under senior guidance.",
        "Assist in designing, developing, testing, and deploying software applications.",
        "Document code, technical specifications, and processes followed.",
        "Continuously learn new technologies and improve development skills."
      ],
      requirements: [
        "Basics of Data Structures & Algorithms",
        "Proficiency in any one: Python / Java / C++ / JavaScript",
        "Web Development fundamental knowledge"
      ]
    },
    {
      id: 2,
      title: "Associate Product Manager",
      company: "Swiggy",
      location: "Gurugram, Haryana",
      experience: "4-5 Year",
      package: "₹ 7.0 - 10.0 LPA",
      workMode: "Hybrid",
      badge: "Posted Directly by Company",
      numberOfOpenings: 5,
      datePosted: "05-07-2026",
      applicationEnd: "25-07-2026",
      aboutRole: "Drive product strategy and execution for core logistics and customer growth modules at Swiggy.",
      responsibilities: [
        "Analyze customer feedback and market trends to define product roadmap.",
        "Work closely with engineering and design teams to deliver high quality features.",
        "Track product metrics and optimize user conversion funnels."
      ],
      requirements: [
        "Strong Analytical & Problem Solving Skills",
        "Product Lifecycle Understanding",
        "SQL & Data Analytics basics"
      ]
    },
    {
      id: 3,
      title: "Assistant System Engineer",
      company: "Tata Consultancy Services",
      location: "Bhopal, Madhya Pradesh",
      experience: "2-3 Year",
      package: "₹ 3.2 - 6.7 LPA",
      workMode: "On-site",
      badge: "Posted Directly by Company",
      numberOfOpenings: 15,
      datePosted: "10-07-2026",
      applicationEnd: "15-08-2026",
      aboutRole: "Engage in enterprise IT infrastructure management, software testing, and application maintenance.",
      responsibilities: [
        "Provide L2/L3 support for enterprise cloud platforms.",
        "Automate deployment pipelines and monitor system health.",
        "Coordinate with global stakeholders on system updates."
      ],
      requirements: [
        "Operating System & Networking Fundamentals",
        "Basic Linux / Shell Scripting",
        "Good communication skills"
      ]
    },
    {
      id: 4,
      title: "Software Engineering Trainee",
      company: "Microsoft",
      location: "Bengaluru, Karnataka",
      experience: "0-1 Year",
      package: "₹ 7.0 - 10.0 LPA",
      workMode: "Onsite",
      badge: "Posted Directly by Company",
      numberOfOpenings: 10,
      datePosted: "12-07-2026",
      applicationEnd: "05-08-2026",
      aboutRole: "Join Azure core engineering to build next-generation distributed systems and cloud services.",
      responsibilities: [
        "Build scalable microservices handling high throughput workloads.",
        "Implement unit and integration test suites for core modules.",
        "Participate in code reviews and architectural discussions."
      ],
      requirements: [
        "Strong Object Oriented Programming",
        "C# / C++ / Java proficiency",
        "System Design fundamentals"
      ]
    },
    {
      id: 5,
      title: "Cloud Architect SDE-II",
      company: "Amazon",
      location: "Hyderabad, Telangana",
      experience: "2-4 Year",
      package: "₹ 16.0 - 24.0 LPA",
      workMode: "Hybrid",
      badge: "Posted Directly by Company",
      numberOfOpenings: 8,
      datePosted: "14-07-2026",
      applicationEnd: "10-08-2026",
      aboutRole: "Architect resilient AWS cloud infrastructure and microservice APIs for Amazon Global Freight.",
      responsibilities: [
        "Design cloud-native serverless architectures using AWS Lambda and DynamoDB.",
        "Implement automated CI/CD infrastructure pipelines.",
        "Optimize cloud compute spending and system security posture."
      ],
      requirements: [
        "AWS Certified Solutions Architect",
        "Proficiency in Java / Go",
        "Terraform & Docker expertise"
      ]
    },
    {
      id: 6,
      title: "Frontend Developer SDE-I",
      company: "Flipkart",
      location: "Bengaluru, Karnataka",
      experience: "1-3 Year",
      package: "₹ 12.0 - 18.0 LPA",
      workMode: "Onsite",
      badge: "Managed by HireShala",
      numberOfOpenings: 12,
      datePosted: "15-07-2026",
      applicationEnd: "12-08-2026",
      aboutRole: "Build lightning-fast e-commerce checkout and discovery experiences serving millions of daily active users.",
      responsibilities: [
        "Optimize web performance metrics (LCP, CLS, FID).",
        "Develop high-fidelity UI components in React and Next.js.",
        "Collaborate with UX researchers to refine user conversion funnels."
      ],
      requirements: [
        "Expertise in JavaScript / TypeScript",
        "Deep understanding of browser rendering pipelines",
        "State management with Redux Toolkit"
      ]
    },
    {
      id: 7,
      title: "Backend Systems Engineer",
      company: "Paytm",
      location: "Noida, Uttar Pradesh",
      experience: "2-5 Year",
      package: "₹ 14.0 - 20.0 LPA",
      workMode: "Hybrid",
      badge: "Posted Directly by Company",
      numberOfOpenings: 6,
      datePosted: "16-07-2026",
      applicationEnd: "15-08-2026",
      aboutRole: "Power real-time payment gateway transactions and fraud detection systems at Paytm.",
      responsibilities: [
        "Develop high-concurrency payment APIs with sub-millisecond latency.",
        "Build Kafka event streams for payment audit trails.",
        "Maintain zero-downtime database migrations."
      ],
      requirements: [
        "Core Java / Spring Boot mastery",
        "Kafka & Redis caching experience",
        "Distributed systems fundamentals"
      ]
    },
    {
      id: 8,
      title: "Data Engineer",
      company: "Infosys",
      location: "Pune, Maharashtra",
      experience: "1-4 Year",
      package: "₹ 8.0 - 14.0 LPA",
      workMode: "Onsite",
      badge: "Posted Directly by Company",
      numberOfOpenings: 18,
      datePosted: "18-07-2026",
      applicationEnd: "20-08-2026",
      aboutRole: "Build enterprise data pipelines and analytics warehouses powering global Fortune 500 decision systems.",
      responsibilities: [
        "Construct ETL data pipelines using PySpark and Apache Airflow.",
        "Manage Snowflake data warehouse schemas.",
        "Ensure data governance and compliance auditability."
      ],
      requirements: [
        "Advanced SQL & PySpark knowledge",
        "Experience with Snowflake or BigQuery",
        "Data Warehousing concepts"
      ]
    }
  ];

  return (
    <section
      className="w-full py-12 md:py-16"
      style={{
        background: 'linear-gradient(2.82deg, #C5DEFE 2.35%, #FFFFFF 95.42%)'
      }}
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        {/* Header Section */}
        <div className="mb-6 sm:mb-8">
          {/* Top Row on Mobile: Heading + Button side by side / Desktop: Flex layout */}
          <div className="flex items-center justify-between gap-2 sm:gap-4">
            {/* Heading with Underline Accent */}
            <div className="inline-block">
              <h2 className="font-inter text-[18px] min-[400px]:text-[20px] sm:text-[36px] font-bold text-[#0049C5] tracking-tight leading-none">
                Job Opportunities
              </h2>
              <div className="w-full h-[2.5px] sm:h-[3.5px] bg-[#005FF9] rounded-full mt-1.5 sm:mt-2.5"></div>
            </div>

            {/* View All Jobs Button */}
            <Link
              to="/jobs"
              className="group inline-flex h-[36px] sm:h-[48px] w-auto sm:w-[180px] cursor-pointer items-center justify-center gap-1.5 sm:gap-2.5 rounded-lg sm:rounded-xl border border-white/20 sm:border-2 px-3.5 sm:px-4 font-inter text-[12px] min-[400px]:text-[13px] sm:text-[16px] font-semibold text-white shadow-md transition-all duration-200 hover:border-white hover:bg-[#013895] hover:text-white hover:shadow-[0px_3px_6px_0px_#2664EB] hover:scale-[1.02] active:scale-[0.98] shrink-0"
              style={{
                background:
                  "linear-gradient(270.23deg, #005FF9 0.01%, #003893 99.82%)",
              }}
            >
              <span className="whitespace-nowrap">View All Jobs</span>

              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="h-3.5 w-3.5 sm:h-[22px] sm:w-[22px] shrink-0 stroke-[2]"
              >
                <path
                  d="M5 12h14M12 5l7 7-7 7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>
          </div>

          {/* Subtitle */}
          <p className="font-inter mt-3 text-[13px] min-[400px]:text-[14px] sm:text-[18px] text-[#6B7280] font-normal max-w-xl leading-relaxed sm:leading-normal">
            Pathway to Top Opportunities.
          </p>
        </div>

        {/* Carousel Wrapper - Responsive container guarantees 4 cards fit cleanly without right-edge cut-off */}
        <div className="relative group w-full">
          {/* Left Arrow Button */}
          <button
            onClick={() => scroll('left')}
            aria-label="Previous jobs"
            className={`absolute -left-3 sm:-left-5 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white hover:bg-slate-50 text-slate-700 shadow-md border border-slate-200 flex items-center justify-center transition-all duration-300 hover:scale-110 active:scale-95 cursor-pointer ${hasScrolledLeft ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
              }`}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-5 h-5">
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>

          {/* Inner overflow container */}
          <div className="w-full overflow-hidden py-1 px-1">
            <div
              ref={scrollContainerRef}
              className="flex gap-4 sm:gap-5 lg:gap-6 overflow-x-auto scrollbar-hide py-5 px-0.5 scroll-smooth w-full snap-x snap-mandatory sm:snap-none"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              {jobs.length > 0 ? (
                jobs.map((job) => (
                  <div
                    key={job.id || job._id}
                    className="w-full sm:w-[calc((100%-1.25rem)/2)]  lg:w-[calc((100%-3*1.5rem)/4)] flex-shrink-0 flex justify-center snap-center sm:snap-align-none"
                  >
                    <div className="w-[280px] sm:w-full max-w-full [&>*]:min-w-0 [&>*]:max-w-full [&>*]:w-full">

                      <OpportunityCard
                        opportunity={job}
                        type="job"
                        onClick={() => onCardClick?.(job)}
                      />
                    </div>
                  </div>
                ))
              ) : (
                <div className="flex min-h-[260px] w-full items-center justify-center rounded-[16px] border border-dashed border-[#93C5FD] bg-white/80 p-8 text-center text-sm font-medium text-slate-600">
                  No active jobs available at the moment.
                </div>
              )}
            </div>
          </div>

          {/* Right Arrow Button */}
          <button
            onClick={() => scroll('right')}
            aria-label="Next jobs"
            className="absolute -right-3 sm:-right-5 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white hover:bg-slate-50 text-slate-700 shadow-md border border-slate-200 flex items-center justify-center transition-all duration-200 hover:scale-110 active:scale-95 cursor-pointer"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-5 h-5">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
        </div>

      </div>
    </section>
  );
};

export default memo(JobSection);