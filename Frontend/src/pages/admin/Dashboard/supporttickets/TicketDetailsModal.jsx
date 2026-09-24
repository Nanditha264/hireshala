import { X } from "lucide-react";


const statusStyles = {
  Pending: {
    wrapper: "border-[#FFE3C2] bg-[#FFF8EF] text-[#E76A00]",
    dot: "bg-[#FF8500]",
  },

  Resolved: {
    wrapper: "border-[#C9F1D8] bg-[#F0FFF5] text-[#008A3E]",
    dot: "bg-[#16C35B]",
  },

  

  Hold: {
    wrapper: "border-[#FFD5D5] bg-[#FFF5F5] text-[#E52D2D]",
    dot: "bg-[#FF4040]",
  },
};


const statusActions = [
  {
    label: "Hold",
    value: "Hold",
    color: "bg-[#FFF1E8] border-[#FFB98A] text-[#F06418]",
  },
  {
    label: "Resolved",
    value: "Resolved",
    color: "bg-[#E9FFF1] border-[#8BE0AD] text-[#00A63C]",
  },
  {
    label: "Rejected",
    value: "Rejected",
    color: "bg-[#FFF0F0] border-[#FF9B9B] text-[#EF1B23]",
  },
];

const TicketDetailsModal = ({
  ticket,
  onClose,
  onStatusChange,
}) => {
  if (!ticket) return null;

  const statusStyle =
    statusStyles[ticket.status] || statusStyles.Pending;

  const handleStatusChange = (newStatus) => {
    onStatusChange?.(ticket.id, newStatus);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#101828]/50 p-4 backdrop-blur-[2px]">
      <div className="relative w-full max-w-[540px] overflow-hidden rounded-[12px] bg-white shadow-[0_20px_60px_0px_#0F172A33]">
        
        {/* Header */}
        <div className="flex h-[70px] items-center justify-between bg-[#1554D1] px-10">
          <h2 className="text-[22px] font-bold text-white">
            Ticket Details
          </h2>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="flex h-[32px] w-[32px] items-center cursor-pointer justify-center rounded-[12px] bg-white/10 text-white transition hover:bg-white/20"
          >
            <X size={18} strokeWidth={2.5} />
          </button>
        </div>

        {/* Content */}
        <div className="px-10 pb-10 pt-5">
          
          {/* Ticket ID */}
          <div>
            <p className="text-[13px] font-semibold text-[#475569]">
              Ticket ID
            </p>

            <p className="mt-1 text-[24px] font-bold text-[#2563EB]">
              {ticket.id}
            </p>
          </div>

          {/* Subject */}
          <div className="mt-4">
            <p className="text-[14px] font-semibold text-[#475569]">
              Subject
            </p>

            <p className="mt-1 text-[18px] font-semibold text-[#17233D]">
              {ticket.subject || "N/A"}
            </p>
          </div>

          {/* Description */}
          <div className="mt-4">
            <p className="text-[14px] font-semibold text-[#475569]">
              Description
            </p>

            <div className="mt-2 rounded-[15px] border border-[#E5EAF2] bg-[#F4F7FC] px-4 py-3">
              <p className="text-[14px] leading-[1.6] text-[#334155]">
                {ticket.description || "No description available."}
              </p>
            </div>
          </div>

          {/* Current Status */}
          <div className="mt-4">
            <p className="text-[14px] font-semibold text-[#475569]">
              Current Status
            </p>

            <div
                              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[12px] font-medium ${statusStyle.wrapper}`}
                              >
              <span
                                className={`h-[6px] w-[6px] rounded-full ${statusStyle.dot}`}
                                />
              {ticket.status}
            </div>
          </div>
          

          {/* Status Actions */}
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
  {statusActions.map((action) => {
    const isActive = ticket.status === action.value;

    return (
      <button
        key={action.value}
        type="button"
        onClick={() => handleStatusChange(action.value)}
        className={`h-[46px] rounded-[8px] border text-[14px] font-semibold cursor-pointer transition ${
          isActive
            ? action.color
            : "border-[#DCE3ED] bg-white text-[#101828] hover:bg-[#F8FAFF]"
        }`}
      >
        {action.label}
      </button>
    );
  })}
</div>
        </div>
      </div>
    </div>
  );
};

export default TicketDetailsModal;