import { useState } from "react";
import ManagedHiringModal from "./ManagedHiringModal";


export default function ManagedHiringButton() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setIsModalOpen(true)}
        className="px-6 py-3 bg-[#012C95] text-white font-semibold rounded-lg hover:bg-[#0142C8] transition-all duration-200 shadow-md hover:shadow-lg"
      >
        Enquire about Premium Opportunities
      </button>

      <ManagedHiringModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </>
  );
}
