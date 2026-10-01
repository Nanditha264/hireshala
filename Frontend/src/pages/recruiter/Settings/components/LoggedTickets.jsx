import { useEffect, useState } from "react";
import { getTickets } from "../../../../services/candidate/recruiter-support-tickets";
import { GoArrowRight } from "react-icons/go";
import { useNavigate } from "react-router-dom";
import Loader from "../../../../components/Common_ui/Loader/Loader";

const STATUS_STYLES = {
  OPEN: "bg-[#DCE6FF] text-[#006EDC]",
  PENDING: "bg-[#FFF2CC] text-[#B77900]",
  RESOLVED: "bg-[#D9F8E7] text-[#287B4B]",
};

const TicketStatus = ({ status }) => {
  const statusClass =
    STATUS_STYLES[status] ?? "bg-gray-100   text-gray-600";

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-bold sm:px-5 sm:py-3 lg:text-[12px] ${statusClass}`}
    >
      <span
        aria-hidden="true"
        className="h-2.5 w-2.5 text-sm rounded-full bg-current"
      />

      {status}
    </span>
  );
};



const TicketCard = ({ ticket }) => {

  const navigate = useNavigate()
  return (
    <article className="w-full rounded-xl border border-[#E5E7EB] bg-white p-5 shadow-[0_4px_4px_0px_#00000040] sm:p-6 lg:p-7 min-w-0 overflow-hidden">
      {/* Header */}
      <header className="mb-4 flex items-center justify-between gap-4">
        <h3 className="font-inter bg-[#F0F3FF] rounded-lg py-1 px-3 text-sm font-bold text-[#111C2D] sm:text-base lg:text-sm break-all">
          {ticket.ticketId}
        </h3>

        <TicketStatus
          status={ticket.status}
          className="lg:px-4 lg:py-2 lg:text-sm shrink-0"
        />
      </header>

      {/* Ticket Information */}
      <div className="min-w-0 w-full">
        <h2 className="mb-2 font-inter text-sm font-semibold leading-tight text-[#111C2D] lg:text-lg break-words [overflow-wrap:anywhere]">
          {ticket.subject}
        </h2>

        <p className="mb-3 font-inter text-sm font-bold text-[#717786] lg:mb-4 lg:text-[15px] break-words [overflow-wrap:anywhere]">
          {ticket.category}
        </p>

        <p className="rounded-xl bg-[#F0F3FF] p-5 font-inter text-sm font-normal leading-relaxed text-[#414755] sm:p-4 lg:rounded-[12px] lg:text-[16px] break-words [overflow-wrap:anywhere]">
          {ticket.description}
        </p>
      </div>

      {/* Footer */}
      <footer className="mt-5 flex flex-col gap-4 border-t-2 border-[#C1C6D7] pt-3 sm:flex-row sm:items-center sm:justify-between lg:mt-4 lg:pt-4">
        <time className="font-inter text-sm font-medium text-[#717786] lg:text-[16px]">
          Raised on {ticket.submittedOn}
        </time>

        <button
          type="button"
          onClick={() => {
            navigate('/recruiter/communication-logs');
          }}
          className="group inline-flex cursor-pointer items-center gap-1 text-left font-inter text-sm font-bold text-[#0058BC] transition-colors hover:text-[#004F9E] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0065C8] focus-visible:ring-offset-2 sm:text-right lg:text-[16px]"
        >
          <span>View communication logs</span>

          <GoArrowRight
            size={20}
            strokeWidth={1.25}
            className="transition-transform duration-200 group-hover:translate-x-1"
            aria-hidden="true"
          />
        </button>
      </footer>
    </article>
  );
};

const LoggedTickets = ({ refreshTrigger }) => {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchTickets = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getTickets();

      if (!response.success) {
        throw new Error(
          response.message || "Failed to fetch tickets"
        );
      }

      console.log("Recruiter tickets:", response);

      setTickets(response.data?.data?.tickets || []);
    } catch (error) {
      console.error("Failed to fetch tickets:", error);
      setError(error.message || "Failed to load tickets.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTickets();
  }, [refreshTrigger]);

  if (loading) {
    return (
      <section className="w-full mt-3">
        <h1 className="font-inter text-lg font-bold text-[#111C2D] sm:text-xl lg:text-2xl">
          Logged Tickets &amp; Telemetry Status
        </h1>

        <div className="py-12 flex justify-center items-center">
          <Loader size="large" text="Loading support tickets..." />
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="w-full mt-3">
        <h1 className="font-inter text-lg font-bold text-[#111C2D] sm:text-xl lg:text-2xl">
          Logged Tickets &amp; Telemetry Status
        </h1>

        <p className="mt-6 text-sm text-red-600">
          {error}
        </p>
      </section>
    );
  }

  return (
    <section className="w-full mt-3">
      <h1 className="font-inter text-lg font-bold text-[#111C2D] sm:text-xl lg:text-2xl">
        Logged Tickets &amp; Telemetry Status
      </h1>

      <div className="mt-6 flex flex-col gap-6 lg:gap-8">
        {tickets.length > 0 ? (
          tickets.map((ticket) => (
            <TicketCard
              key={ticket._id}
              ticket={{
                ticketId: ticket.ticketNumber,
                status: ticket.status,
                subject: ticket.subject,
                category: ticket.category,
                description: ticket.description,
                submittedOn: new Date(
                  ticket.createdAt
                ).toLocaleDateString("en-US", {
                  month: "long",
                  day: "numeric",
                  year: "numeric",
                }),
              }}
            />
          ))
        ) : (
          <p className="text-sm text-[#717786]">
            No support tickets found.
          </p>
        )}
      </div>
    </section>
  );
};

export default LoggedTickets;
