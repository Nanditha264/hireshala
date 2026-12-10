
import BaseExperienceForm from "./Components/BaseExperienceForm";

/**
 * InternshipForm Component
 * Renders internship experience input fields matching exact Figma dimensions and styling.
 * Delegates form state and UI rendering to BaseExperienceForm to maintain zero code duplication.
 */
const InternshipForm = ({ internships = [], setInternships, commitPendingRef }) => {
  return (
    <BaseExperienceForm
      title="Internship Experience"
      items={internships}
      setItems={setInternships}
      idPrefix="internship"
      updateButtonText="Update Internship Experience"
      addButtonText="Add Internship Experience +"
      commitPendingRef={commitPendingRef}
    />
  );
};

export default InternshipForm;