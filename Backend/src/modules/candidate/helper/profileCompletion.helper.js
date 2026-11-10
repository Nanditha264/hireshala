const isPersonalComplete = (profile) => {
  const personal = profile.personal;

  const currentAddressComplete = Boolean(
    personal?.currentAddress?.addressLine1 &&
      personal?.currentAddress?.city &&
      personal?.currentAddress?.state &&
      personal?.currentAddress?.pincode
  );

  let permanentAddressComplete = true;

  if (!personal?.permanentAddress?.sameAsCurrent) {
    permanentAddressComplete = Boolean(
      personal?.permanentAddress?.address
        ?.addressLine1 &&
        personal?.permanentAddress?.address?.city &&
        personal?.permanentAddress?.address?.state &&
        personal?.permanentAddress?.address?.pincode
    );
  }

  return Boolean(
    profile.firstName &&
      profile.lastName &&
      personal?.gender &&
      personal?.contactNumber &&
      personal?.whatsappNumber &&
      currentAddressComplete &&
      permanentAddressComplete
  );
};

const isAcademicsComplete = (academics) => {
  const school = academics?.schoolEducation;
  const higher = academics?.higherEducation;

  const schoolComplete =
    school?.tenth?.percentageRange &&
    school?.twelfthOrDiploma?.type &&
    school?.twelfthOrDiploma?.percentageRange;

  const higherEducationComplete =
    higher?.collegeName &&
    higher?.collegeLocation &&
    higher?.degree &&
    higher?.branch &&
    higher?.passingYear;

  const languagesComplete =
    Array.isArray(academics?.languages) &&
    academics.languages.length > 0 &&
    academics.languages.every(
      ({ language, proficiency }) =>
        language && proficiency
    );

  return Boolean(
    schoolComplete &&
      higherEducationComplete &&
      languagesComplete
  );
};

const isExperienceComplete = (experience) => {
  if (!experience) return false;

  // Handle new format (multiple experience types)
  if (experience.hasInternshipExperience !== undefined || experience.hasFullTimeExperience !== undefined) {
    // Both false flags represent a completed section for candidates with no experience.
    if (
      experience.hasInternshipExperience === false &&
      experience.hasFullTimeExperience === false
    ) {
      return true;
    }

    const hasInternship = experience.hasInternshipExperience === true && 
      Array.isArray(experience.internshipExperiences) && 
      experience.internshipExperiences.length > 0;
    
    const hasFullTime = experience.hasFullTimeExperience === true && 
      Array.isArray(experience.fullTimeExperiences) && 
      experience.fullTimeExperiences.length > 0;

    // Complete if at least one type is filled (or both are marked as false/no experience)
    return (
      (experience.hasInternshipExperience === false || hasInternship) &&
      (experience.hasFullTimeExperience === false || hasFullTime) &&
      (experience.hasInternshipExperience === true || experience.hasFullTimeExperience === true)
    );
  }

  // Handle old format (for backward compatibility)
  if (experience.hasExperience === false) {
    return true;
  }

  return (
    experience.hasExperience === true &&
    Array.isArray(experience.experiences) &&
    experience.experiences.length > 0
  );
};

const isPreferencesComplete = (preferences) => {
  if (!preferences) return false;

  // Check if at least some preference data is filled
  const hasJobTypes = Array.isArray(preferences.preferredJobTypes) && preferences.preferredJobTypes.length > 0;
  const hasLocations = Array.isArray(preferences.preferredLocations) && preferences.preferredLocations.length > 0;
  const hasRoles =
    (Array.isArray(preferences.preferredRoles) && preferences.preferredRoles.length > 0) ||
    (Array.isArray(preferences.preferredDomains) && preferences.preferredDomains.length > 0);
  const hasWorkMode = preferences.workMode && preferences.workMode.length > 0;
  const hasRelocate = preferences.willingToRelocate !== undefined && preferences.willingToRelocate !== null;
  const hasSkills = Array.isArray(preferences.skills) && preferences.skills.length > 0;

  // Complete if user filled in at least 3 fields (flexibility for user preferences)
  const filledFields = [hasJobTypes, hasLocations, hasRoles, hasWorkMode, hasRelocate, hasSkills].filter(Boolean).length;

  return filledFields >= 3 || (hasJobTypes && (hasLocations || hasRoles || hasWorkMode));
};

const getSectionStatus = (profile) => ({
  personal: isPersonalComplete(profile),

  academics: isAcademicsComplete(
    profile.academics
  ),

  experience: isExperienceComplete(
    profile.experience
  ),

  preferences: isPreferencesComplete(
    profile.preferences
  ),
  resume: Boolean(profile.resume?.url && profile.resume.url.trim()),
});

const calculateProfileCompletion = (profile) => {
  const status = getSectionStatus(profile);
  
  const sections = Object.entries(status);

  const completed = sections
    .filter(([, isComplete]) => isComplete)
    .map(([section]) => section);

  const incomplete = sections
    .filter(([, isComplete]) => !isComplete)
    .map(([section]) => section);

  const percentage = Math.round(
    (completed.length / sections.length) * 100
  );

  return {
    percentage,
    completed,
    incomplete,
    status,
  };
};

export {
  getSectionStatus,
  calculateProfileCompletion,
};
