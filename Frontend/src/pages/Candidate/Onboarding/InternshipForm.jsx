import React from "react";
import BaseExperienceForm from "./Components/BaseExperienceForm";

/**
 * InternshipForm Component
 * Renders internship experience input fields matching exact Figma dimensions and styling.
 * Delegates form state and UI rendering to BaseExperienceForm to maintain zero code duplication.
 */
const InternshipForm = ({ internships = [], setInternships }) => {
  return (
    <BaseExperienceForm
      title="Internship Experience"
      items={internships}
      setItems={setInternships}
      isInternship={true}
      idPrefix="internship"
      updateButtonText="Update Internship Experience"
      addButtonText="Add Internship Experience +"
    />
  );
};

export default InternshipForm;