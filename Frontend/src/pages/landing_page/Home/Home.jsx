import React, { useState, lazy, Suspense, memo } from 'react';
import HeroSection from './components/HeroSection';
import CompanyLogo from './components/CompanyLogo';
import InternshipSection from './components/InternshipSection';
import JobSection from './components/JobSection';
import GuidanceSection from './components/GuidanceSection';
import AboveFooterSection from './components/AboveFooterSection';

import { mockInternships } from '../../../features/internships/mock/internships';
import { mockJobs } from '../../../features/jobs/mock/jobs';
import { useJobs } from '../../../features/jobs/hooks/useJobs';
import { useInternships } from '../../../features/internships/hooks/useInternships';
import { isDeadlineExpired } from '../../../utils/helper/opportunityFormatter';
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
  const { allJobs } = useJobs();
  const { allInternships } = useInternships();

  const filteredInternships = (Array.isArray(allInternships) && allInternships.length > 0 ? allInternships : mockInternships).filter((item) => !isDeadlineExpired(item));
  const filteredJobs = (Array.isArray(allJobs) && allJobs.length > 0 ? allJobs : mockJobs).filter((item) => !isDeadlineExpired(item));

  return (
    <div
      className="w-full overflow-x-hidden"
      style={{ zoom: '0.9' }}
    >
      <HeroSection />

      <CompanyLogo />

      <div id="internships-section">
        <InternshipSection
          internships={filteredInternships}
          onCardClick={setSelectedOpportunity}
        />
      </div>

      <JobSection
        jobs={filteredJobs}
        onCardClick={setSelectedOpportunity}
      />

      {/* <GuidanceSection /> */}

      {/* <AboveFooterSection /> */}
      <ForCompanies/>
      <CareerProgram/>
      <Forcandidates/>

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