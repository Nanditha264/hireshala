import React, { useState } from "react";
import RaiseNewTicket from "./RaiseNewTicket";
import LoggedTickets from "./LoggedTickets";

const SecurityTicket = () => {
  const [ticketRefresh, setTicketRefresh] = useState(0);
  return (
    
    <section className="min-h-screen bg-[#F0F3F6] mt-8 ">
      {/* Header */}
      <div className="mb-2">
        <h1 className="text-sm  font-bold  font-inter tracking-tight text-[#001D54] sm:text-2xl">
          Security &amp; Ticket Desk
        </h1>

        <p className="mt-1 text-sm text-[#414755] sm:text-base">
          Raise a ticket to audit job postings, screening, or profile
          verification logs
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