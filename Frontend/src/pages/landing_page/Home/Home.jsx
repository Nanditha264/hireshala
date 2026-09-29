import React, { useState, lazy, Suspense, memo } from 'react';
import HeroSection from './components/HeroSection';
import CompanyLogo from './components/CompanyLogo';
import InternshipSection from './components/InternshipSection';
import JobSection from './components/JobSection';
import ManagedHiringSection from './components/ManagedHiringSection';
import GuidanceSection from './components/GuidanceSection';
import AboveFooterSection from './components/AboveFooterSection';

import { useJobs } from '../../../features/jobs/hooks/useJobs';
import { useInternships } from '../../../features/internships/hooks/useInternships';
import { isDeadlineExpired, isManagedOpportunity } from '../../../utils/helper/opportunityFormatter';
import ForCompanies from './components/ForCompanies';
import CareerProgram from './components/CareerProgram';
import Forcandidates from './components/Forcandidates';

const OpportunityModal = lazy(
  () => import('./components/OpportunityModal')
);

const OpportunityDetailModal = lazy(
  () => import('./components/OpportunityDetailModal')
);

const Home = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedOpportunity, setSelectedOpportunity] = useState(null);
  const { allJobs } = useJobs({ excludeManaged: false });
  const { allInternships } = useInternships({ excludeManaged: false });

  const activeInternships = Array.isArray(allInternships) ? allInternships : [];
  const activeJobs = Array.isArray(allJobs) ? allJobs : [];

  const filteredInternships = activeInternships.filter((item) => !isManagedOpportunity(item) && !isDeadlineExpired(item));
  const filteredJobs = activeJobs.filter((item) => !isManagedOpportunity(item) && !isDeadlineExpired(item));
  const filteredManaged = [...activeInternships, ...activeJobs].filter((item) => isManagedOpportunity(item) && !isDeadlineExpired(item));

  return (
    <div
      className="w-full overflow-x-hidden"
      style={{ zoom: '0.9' }}
    >
      <HeroSection />

      <CompanyLogo />

      {/* 1. Internships Section */}
      <div id="internships-section">
        <InternshipSection
          internships={filteredInternships}
          onCardClick={setSelectedOpportunity}
        />
      </div>

      {/* 2. Jobs Section */}
      <JobSection
        jobs={filteredJobs}
        onCardClick={setSelectedOpportunity}
      />

      {/* 3. Managed Hiring Section */}
      <ManagedHiringSection
        opportunities={filteredManaged}
        onCardClick={setSelectedOpportunity}
      />

      {/* <GuidanceSection /> */}

      {/* <AboveFooterSection /> */}
      <ForCompanies />
      <CareerProgram />
      <Forcandidates />

      <Suspense fallback={null}>

        {/* Browse All Opportunities Modal */}
        {isModalOpen && (
          <OpportunityModal
            isOpen={isModalOpen}
            onClose={() => setIsModalOpen(false)}
          />
        )}

        {/* Opportunity Detail Popup Modal */}
        {selectedOpportunity && (
          <OpportunityDetailModal
            isOpen={!!selectedOpportunity}
            onClose={() => setSelectedOpportunity(null)}
            opportunity={selectedOpportunity}
            type={selectedOpportunity.stipend || selectedOpportunity.internshipDuration || selectedOpportunity.internshipType ? "internship" : "job"}
          />
        )}

      </Suspense>
    </div>
  );
};

export default memo(Home);