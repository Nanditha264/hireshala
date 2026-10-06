import  { useState } from "react";
import RaiseNewTicket from "./RaiseNewTicket";
import LoggedTickets from "./LoggedTickets";

const SecurityTicket = () => {
  const [ticketRefresh, setTicketRefresh] = useState(0);
  return (
    
    <section className="bg-transparent mt-8">
      {/* Header */}
      <div className="mb-5 sm:mb-6">
        <h2 className="text-xl sm:text-2xl font-semibold text-slate-900 tracking-tight">
          Security &amp; Ticket Desk
        </h2>

        <p className="mt-1 text-xs sm:text-sm text-slate-500 font-normal">
          Raise a ticket to audit job postings, screening, or profile verification logs
        </p>
      </div>

      {/* Raise New Ticket */}
      <div className="flex flex-col lg:flex-row items-start gap-8">
        <div className="w-full lg:w-[420px] xl:w-[460px] shrink-0">
          <RaiseNewTicket
            onTicketCreated={() => setTicketRefresh((prev) => prev + 1)}
          />
        </div>

        <div className="w-full min-w-0 flex-1">
          <LoggedTickets refreshTrigger={ticketRefresh} />
        </div>
      </div>
    </section>
  );
};

export default SecurityTicket;