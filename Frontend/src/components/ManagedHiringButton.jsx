import { useState } from "react";
import ManagedHiringModal from "./ManagedHiringModal";

/**
 * Example component showing how to use the Managed Hiring Modal
 * You can place this button anywhere in your application
 */
export default function ManagedHiringButton() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setIsModalOpen(true)}
        className="px-6 py-3 bg-[#012C95] text-white font-semibold rounded-lg hover:bg-[#0142C8] transition-all duration-200 shadow-md hover:shadow-lg"
      >
        Enquire about Managed Hiring
      </button>

      <ManagedHiringModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </>
  );
}
