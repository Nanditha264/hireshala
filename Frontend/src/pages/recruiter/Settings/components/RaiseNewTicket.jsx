import React, { useState } from "react";
import { Send } from "lucide-react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { createTicket } from "../../../../services/candidate/recruiter-support-tickets";

import SupportRequestSuccess from "./SupportRequestSuccess";

const ticketSchema = z.object({
  category: z.string().min(1, "Please select a category"),

  subject: z
    .string()
    .trim()
    .min(5, "Subject must be at least 5 characters")
    .max(150, "Subject must not exceed 150 characters"),

 description: z
  .string()
  .trim()
  .min(10, "Description must be at least 10 characters")
  .max(2000, "Description must not exceed 2000 characters"),
});

const CATEGORIES = [
  {
    label: "Job Posting Issue",
    value: "JOB_POSTING",
  },
  {
    label: "Candidate Screening Issue",
    value: "CANDIDATE_SCREENING",
  },
  {
    label: "Profile Verification Issue",
    value: "PROFILE_VERIFICATION",
  },
  {
    label: "Other",
    value: "OTHER",
  },
];

const RaiseNewTicket = ({ onTicketCreated }) => {
  const [openSuccess, setOpenSuccess] = useState(false);
  const [submittedTicket, setSubmittedTicket] = useState(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(ticketSchema),
    mode: "onBlur",
    defaultValues: {
      category: "",
      subject: "",
      description: "",
    },
  });

  const onSubmit = async (data) => {
  try {
    const payload = {
      category: data.category,
      subject: data.subject,
      description: data.description,
    };

    const response = await createTicket(payload);

    if (!response.success) {
      throw new Error(
        response.message || "Failed to create support ticket"
      );
    }

    console.log("Support ticket created:", response);

    const ticket = response.data.data;

    const ticketData = {
      ticketId:
        ticket?.ticketNumber ||
        ticket?.ticketId ||
        "N/A",

      category: ticket?.category || data.category,

      subject: ticket?.subject || data.subject,

      submittedOn: ticket?.createdAt
        ? new Date(ticket.createdAt).toLocaleString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
            hour12: true,
          })
        : new Date().toLocaleString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
            hour12: true,
          }),

      email: ticket?.email || "",
      
    };
   
setSubmittedTicket(ticketData);
reset();
setOpenSuccess(true);
onTicketCreated?.();
  } catch (error) {
    console.error(
      "Failed to create support ticket:",
      error
    );
  }
};

  return (
    <>
      <section className="w-full mt-4">
      <div className="w-full max-w-[600px]     rounded-2xl border border-[#F0F3FF] bg-white px-6 py-9 shadow-[0_5px_15px_rgba(0,0,0,0.08)] sm:px-8 sm:py-8 lg:px-8 lg:py-8">
        <h2 className="mb-6 font-inter text-2xl font-bold text-[#000000]">
          Raise New Ticket
        </h2>

        <form
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          className="w-full space-y-10"
        >
          {/* Category */}
          <div className="w-full">
            <label
              htmlFor="category"
              className="mb-2 block text-sm font-semibold text-[#414755]"
            >
              Category Issue
            </label>

            <div className="relative w-full">
              <select
                id="category"
                {...register("category")}
                aria-invalid={Boolean(errors.category)}
                aria-describedby={
                  errors.category ? "category-error" : undefined
                }
                className={`h-[60px] w-full appearance-none rounded-lg border bg-[#F8FAFC] px-4 pr-10 text-sm outline-none transition focus:ring-2 ${
                  errors.category
                    ? "border-red-500 focus:border-red-500 focus:ring-red-100"
                    : "border-transparent text-[#6B7280] focus:border-[#0069DC] focus:ring-blue-100"
                }`}
              >
                <option value="">Select a category</option>

               {CATEGORIES.map((category) => (
  <option key={category.value} value={category.value}>
    {category.label}
  </option>
))}
              </select>

              <span
                className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[#6B7280]"
                aria-hidden="true"
              >
                ▾
              </span>
            </div>

            {errors.category && (
              <p
                id="category-error"
                role="alert"
                className="mt-1.5 text-xs font-medium text-red-600"
              >
                {errors.category.message}
              </p>
            )}
          </div>

          {/* Subject */}
          <div className="w-full">
            <label
              htmlFor="subject"
              className="mb-2 block text-sm font-semibold text-[#414755]"
            >
              Subject Summary
            </label>

            <input
              id="subject"
              type="text"
              placeholder="e.g. Screening filter bug on CGPA inputs"
              {...register("subject", {
                onChange: (e) => {
                  e.target.value = e.target.value.replace(
                    /[^A-Za-z\s]/g,
                    ""
                  );
                },
              })}
              aria-invalid={Boolean(errors.subject)}
              aria-describedby={
                errors.subject ? "subject-error" : undefined
              }
              className={`h-[60px] w-full rounded-lg border bg-[#F8FAFC] px-4 text-sm outline-none transition placeholder:text-[#7B8494] focus:ring-2 ${
                errors.subject
                  ? "border-red-500 focus:border-red-500 focus:ring-red-100"
                  : "border-transparent text-[#374151] focus:border-[#0069DC] focus:ring-blue-100"
              }`}
            />

            {errors.subject && (
              <p
                id="subject-error"
                role="alert"
                className="mt-1.5 text-xs font-medium text-red-600"
              >
                {errors.subject.message}
              </p>
            )}
          </div>

          {/* Description */}
          <div className="w-full">
            <label
              htmlFor="description"
              className="mb-2 block text-sm font-semibold text-[#414755]"
            >
              Detailed Issue Description
            </label>

            <textarea
  id="description"
  rows={5}
  placeholder={"Describe logs or candidate IDs\naffected..."}
  {...register("description", {
    onChange: (e) => {
      e.target.value = e.target.value.replace(/[^A-Za-z0-9\s]/g, "");
    },
  })}
  aria-invalid={Boolean(errors.description)}
  aria-describedby={
    errors.description ? "description-error" : undefined
  }
  className={`min-h-[140px] w-full resize-y rounded-lg border bg-[#F8FAFC] px-4 py-4 text-sm leading-6 outline-none transition placeholder:text-[#7B8494] focus:ring-2 ${
    errors.description
      ? "border-red-500 focus:border-red-500 focus:ring-red-100"
      : "border-transparent text-[#374151] focus:border-[#0069DC] focus:ring-blue-100"
  }`}
></textarea>

{errors.description && (
  <p
    id="description-error"
    role="alert"
    className="mt-1.5 text-xs font-medium text-red-600"
  >
    {errors.description.message}
  </p>
)}

          </div>

          {/* Submit */}
          <div className="mt-8 flex justify-center sm:mb-12">
            <button
              type="submit"
              disabled={isSubmitting}
              className="group inline-flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-xl border-2 border-transparent px-10 py-3.5 font-inter text-[16px] font-semibold text-white shadow-md transition-all duration-200 hover:scale-[1.02] hover:border-white hover:shadow-[0px_3px_6px_0px_#2664EB] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto md:text-lg whitespace-nowrap"
              style={{
                background:
                  "linear-gradient(270.23deg, #005FF9 0.01%, #003893 99.82%)",
              }}
            >
              <Send size={17} aria-hidden="true" />

              {isSubmitting
                ? "Submitting..."
                : "Submit Support Request"}
            </button>
          </div>
        </form>
      </div>
      
      </section>

      {/* Success Modal */}
      {openSuccess && (
        <SupportRequestSuccess
          ticket={submittedTicket}
          onClose={() => setOpenSuccess(false)}
        />
      )}
    </>
  );
};

export default RaiseNewTicket;