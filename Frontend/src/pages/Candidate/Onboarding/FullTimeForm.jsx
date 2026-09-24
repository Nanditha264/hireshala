import React from "react";
import BaseExperienceForm from "./Components/BaseExperienceForm";

/**
 * FullTimeForm Component
 * Renders full-time work experience input fields matching exact Figma dimensions and styling.
 * Delegates form state and UI rendering to BaseExperienceForm to maintain zero code duplication.
 */
const FullTimeForm = ({ experiences = [], setExperiences }) => {
  return (
    <BaseExperienceForm
      title="Full-Time Work Experience"
      items={experiences}
      setItems={setExperiences}
      isInternship={false}
      idPrefix="fulltime"
      updateButtonText="+ Update Experience"
      addButtonText="+ Add Experience"
    />
  );
};

export default FullTimeForm;