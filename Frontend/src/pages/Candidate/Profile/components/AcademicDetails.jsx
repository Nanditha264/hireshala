import { GraduationCap, Landmark, Languages } from "lucide-react";
import CandidateProfileSection from "./CandidateProfileSection";
import ProfileFieldIcon from "./ProfileFieldIcon";

const AcademicDetails = ({ profileData }) => {
  const academicDetails = profileData?.academics || {};

  // Extract higher education & school education from backend schema with fallbacks
  const higherEdu = academicDetails.higherEducation || academicDetails.graduation || {};
  const schoolEdu = academicDetails.schoolEducation || {};
  const tenthScore = schoolEdu.tenth?.percentageRange || academicDetails.school?.score || "NA";
  const twelfthOrDiplomaScore = schoolEdu.twelfthOrDiploma?.percentageRange || academicDetails.diploma?.score || "NA";
  const diplomaType = schoolEdu.twelfthOrDiploma?.type || "12th / Diploma";

  const hasPostGraduation = Boolean(
    academicDetails.postGraduation &&
    (academicDetails.postGraduation.college || academicDetails.postGraduation.degree || academicDetails.postGraduation.collegeName)
  );

  return (
    <CandidateProfileSection
      title="Academic Details"
      icon={GraduationCap}
      iconMobileSize={19}
      iconDesktopSize={23}
      editPath="/academic-credentials"
    >
      {/* 10th & 12th/Diploma */}
      <div className="grid grid-cols-2 border-b border-[#E2E8F0] divide-x divide-[#E2E8F0]">
        <div className="flex items-start gap-2 sm:gap-3 px-3 sm:px-6 py-2.5 sm:py-3">
          <ProfileFieldIcon icon={Landmark} mobileSize={17} desktopSize={19} marginTop="mt-0.5 sm:mt-1" />
          <div className="flex-1 min-w-0">
            <p className="text-[11px] sm:text-[12px] text-[#94A3B8]">10th Standard</p>
            <p className="mt-0.5 text-[12px] sm:text-[14px] font-semibold text-[#334155]">
              {tenthScore}
            </p>
          </div>
        </div>

        <div className="flex items-start gap-2 sm:gap-3 px-3 sm:px-6 py-2.5 sm:py-3">
          <ProfileFieldIcon icon={Landmark} mobileSize={17} desktopSize={19} marginTop="mt-0.5 sm:mt-1" />
          <div className="flex-1 min-w-0">
            <p className="text-[11px] sm:text-[12px] text-[#94A3B8]">{diplomaType}</p>
            <p className="mt-0.5 text-[12px] sm:text-[14px] font-semibold text-[#334155]">
              {twelfthOrDiplomaScore}
            </p>
          </div>
        </div>
      </div>

      {/* Higher Education / Graduation */}
      <div className={`px-3 sm:px-6 py-3 sm:py-4 ${hasPostGraduation ? "border-b border-[#E2E8F0]" : ""}`}>
        <div className="flex items-start gap-2 sm:gap-3">
          <ProfileFieldIcon icon={Landmark} mobileSize={18} desktopSize={21} marginTop="mt-0.5 sm:mt-1" />

          <div className="flex-1 min-w-0">
            <h3 className="text-[13.5px] sm:text-[15px] font-semibold text-[#334155] break-words">
              {higherEdu.collegeName || higherEdu.college || "NA"}
            </h3>

            {higherEdu.collegeLocation || higherEdu.collegeState || higherEdu.state || higherEdu.location ? (
              <p className="text-[11px] sm:text-[12px] text-[#64748B] mt-0.5">
                {higherEdu.collegeLocation || higherEdu.collegeState || higherEdu.state || higherEdu.location}
              </p>
            ) : null}

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 sm:gap-4 mt-2.5">
              <div className="col-span-1 sm:order-1">
                <p className="text-[11px] sm:text-[12px] text-[#94A3B8]">Degree</p>
                <p className="mt-0.5 text-[12px] sm:text-[14px] font-semibold text-[#334155] break-words">
                  {higherEdu.degree || "NA"}
                </p>
              </div>

              <div className="col-span-1 sm:order-3 ml-2 sm:ml-6">
                <p className="text-[11px] sm:text-[12px] text-[#94A3B8]">Year Of Passing</p>
                <p className="mt-0.5 text-[12px] sm:text-[14px] font-semibold text-[#334155]">
                  {higherEdu.passingYear || higherEdu.year || "NA"}
                </p>
              </div>

              <div className="col-span-2 sm:col-span-1 sm:order-2 sm:-ml-6">
                <p className="text-[11px] sm:text-[12px] text-[#94A3B8]">Branch / Specialization</p>
                <p className="mt-0.5 text-[12px] sm:text-[14px] font-semibold text-[#334155] break-words">
                  {higherEdu.branch || "NA"}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Post Graduation (Only if explicitly filled) */}
      {hasPostGraduation && (
        <div className="px-3 sm:px-6 py-3 sm:py-4">
          <div className="flex items-start gap-2 sm:gap-3">
            <ProfileFieldIcon icon={Landmark} mobileSize={18} desktopSize={21} marginTop="mt-0.5 sm:mt-1" />

            <div className="flex-1 min-w-0">
              <h3 className="text-[13.5px] sm:text-[15px] font-semibold text-[#334155] break-words">
                {academicDetails.postGraduation?.college || "NA"}
              </h3>

              <p className="text-[11px] sm:text-[12px] text-[#64748B] mt-0.5">
                {academicDetails.postGraduation?.location || ""}
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 sm:gap-4 mt-2.5">
                <div className="col-span-1 sm:order-1">
                  <p className="text-[11px] sm:text-[12px] text-[#94A3B8]">Degree</p>
                  <p className="mt-0.5 text-[12px] sm:text-[14px] font-semibold text-[#334155] break-words">
                    {academicDetails.postGraduation?.degree || "NA"}
                  </p>
                </div>

                <div className="col-span-1 sm:order-3 ml-2 sm:ml-6">
                  <p className="text-[11px] sm:text-[12px] text-[#94A3B8]">Year Of Passing</p>
                  <p className="mt-0.5 text-[12px] sm:text-[14px] font-semibold text-[#334155]">
                    {academicDetails.postGraduation?.year || "NA"}
                  </p>
                </div>

                <div className="col-span-2 sm:col-span-1 sm:order-2 sm:-ml-6">
                  <p className="text-[11px] sm:text-[12px] text-[#94A3B8]">Branch / Specialization</p>
                  <p className="mt-0.5 text-[12px] sm:text-[14px] font-semibold text-[#334155] break-words">
                    {academicDetails.postGraduation?.branch || "NA"}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      
    </CandidateProfileSection>
  );
};

export default AcademicDetails;