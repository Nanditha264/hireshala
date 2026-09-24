import { X, Check } from "lucide-react";
import OfferSuccessPopup from "./OfferSuccessPopup";
import { useState } from "react";
import { sendRecruiterOffer } from "../../../../services/recuriter/recuriter-offer";

const SendOfferModal = ({ candidate, onClose }) => {
  const [showSuccess, setShowSuccess] = useState(false);
  const [sendingOffer, setSendingOffer] = useState(false);
  const [sendEmail, setSendEmail] = useState(true);

  if (!candidate) return null;

  // ============================================================
  // GET CANDIDATE DATA
  // ============================================================

  const candidateId =
    candidate?.candidateId ??
    candidate?.candidate?.candidateId ??
    candidate?.candidate?.id ??
    candidate?.candidate?._id ??
    candidate?.id ??
    candidate?._id ??
    null;

  const offerType = String(
    candidate?.offerType ??
      candidate?.type ??
      "JOB"
  ).toUpperCase();

  const jobId =
    candidate?.jobId ??
    candidate?.job?.jobId ??
    candidate?.job?.id ??
    candidate?.job?._id ??
    null;

  const internshipId =
    candidate?.internshipId ??
    candidate?.internship?.internshipId ??
    candidate?.internship?.id ??
    candidate?.internship?._id ??
    null;

  const candidateName =
    candidate?.candidateName ??
    candidate?.name ??
    candidate?.candidate?.name ??
    candidate?.candidate?.fullName ??
    "";

  const candidateEmail =
    candidate?.candidateEmail ??
    candidate?.email ??
    candidate?.candidate?.email ??
    "";

  const role =
    candidate?.role ??
    candidate?.job?.role ??
    "";

  const department =
    candidate?.department ??
    candidate?.job?.department ??
    "";

  // ============================================================
  // COMPENSATION
  // IMPORTANT:
  // Use compensationAmount first because compensation can sometimes
  // be a display string such as "12 LPA".
  // ============================================================

  const rawCompensation =
    candidate?.compensationAmount ??
    candidate?.compensation ??
    candidate?.salary ??
    candidate?.ctc ??
    candidate?.stipend ??
    null;

  const compensation =
    rawCompensation === null ||
    rawCompensation === undefined ||
    rawCompensation === ""
      ? null
      : Number(
          String(rawCompensation)
            .replace(/,/g, "")
            .replace(/₹/g, "")
            .replace(/LPA/gi, "")
            .trim()
        );

  const compensationType =
    candidate?.compensationType ??
    "LPA";

  const targetDoj =
    candidate?.targetDoj ??
    candidate?.targetDOJ ??
    candidate?.doj ??
    "";

  const companyName =
    candidate?.companyName ??
    "HireShala Demo Company";

  const emailSubject =
    candidate?.emailSubject ??
    `Offer Letter – ${role}`;

  // ============================================================
  // DISPLAY VALUES
  // ============================================================

  const displayCandidateName =
    candidateName || "Candidate";

  const displayEmail =
    candidateEmail || "No email available";

  const displayRole =
    role || "Not specified";

  const displayDepartment =
    department || "Not specified";

  const displayCompensation =
    rawCompensation !== null &&
    rawCompensation !== undefined &&
    rawCompensation !== ""
      ? rawCompensation
      : "Not specified";

  const displayDoj =
    targetDoj || "Not specified";

  // ============================================================
  // SEND OFFER
  // POST /api/v1/offers/candidates/{candidateId}/send
  // ============================================================

  const handleSendOffer = async () => {
    console.log("========================================");
    console.log("SEND OFFER REQUEST");
    console.log("========================================");

    console.log("Full candidate object:", candidate);

    // ------------------------------------------------------------
    // VALIDATE CANDIDATE ID
    // ------------------------------------------------------------

    if (
      candidateId === null ||
      candidateId === undefined ||
      String(candidateId).trim() === ""
    ) {
      console.error(
        "SEND OFFER ERROR: Candidate ID is missing."
      );

      return;
    }

    // ------------------------------------------------------------
    // VALIDATE OFFER TYPE
    // ------------------------------------------------------------

    if (
      offerType !== "JOB" &&
      offerType !== "INTERNSHIP"
    ) {
      console.error(
        "SEND OFFER ERROR: Invalid offer type:",
        offerType
      );

      return;
    }

    // ------------------------------------------------------------
    // VALIDATE JOB / INTERNSHIP ID
    // ------------------------------------------------------------

    if (
      offerType === "JOB" &&
      (
        jobId === null ||
        jobId === undefined ||
        String(jobId).trim() === ""
      )
    ) {
      console.error(
        "SEND OFFER ERROR: Job ID is missing."
      );

      return;
    }

    if (
      offerType === "INTERNSHIP" &&
      (
        internshipId === null ||
        internshipId === undefined ||
        String(internshipId).trim() === ""
      )
    ) {
      console.error(
        "SEND OFFER ERROR: Internship ID is missing."
      );

      return;
    }

    // ------------------------------------------------------------
    // VALIDATE BASIC CANDIDATE INFORMATION
    // ------------------------------------------------------------

    if (!candidateName.trim()) {
      console.error(
        "SEND OFFER ERROR: Candidate name is missing."
      );

      return;
    }

    if (!candidateEmail.trim()) {
      console.error(
        "SEND OFFER ERROR: Candidate email is missing."
      );

      return;
    }

    // ------------------------------------------------------------
    // VALIDATE COMPENSATION
    // ------------------------------------------------------------

    if (
      compensation === null ||
      !Number.isFinite(compensation)
    ) {
      console.error(
        "SEND OFFER ERROR: Compensation is not a valid number."
      );

      console.error(
        "Raw compensation:",
        rawCompensation
      );

      console.error(
        "Converted compensation:",
        compensation
      );

      return;
    }

    // ------------------------------------------------------------
    // VALIDATE DATE
    // ------------------------------------------------------------

    if (!targetDoj) {
      console.error(
        "SEND OFFER ERROR: Target DOJ is missing."
      );

      return;
    }

    // ============================================================
    // API PAYLOAD
    // ============================================================

    const payload = {
      offerType,

      ...(offerType === "JOB" && {
        jobId: String(jobId),
      }),

      ...(offerType === "INTERNSHIP" && {
        internshipId: String(internshipId),
      }),

      candidateName: candidateName.trim(),

      candidateEmail: candidateEmail.trim(),

      role: role.trim(),

      department: department.trim(),

      // IMPORTANT:
      // Always send compensation as NUMBER.
      compensation,

      compensationType,

      targetDoj,

      companyName,

      sendEmail: Boolean(sendEmail),

      deliverEmail: Boolean(sendEmail),
    };

    // ============================================================
    // DEBUG
    // ============================================================

    console.log("========================================");
    console.log("SEND OFFER DETAILS");
    console.log("========================================");

    console.log(
      "Candidate ID:",
      candidateId
    );

    console.log(
      "Candidate ID type:",
      typeof candidateId
    );

    console.log(
      "Offer Type:",
      offerType
    );

    console.log(
      "Job ID:",
      jobId
    );

    console.log(
      "Job ID type:",
      typeof jobId
    );

    console.log(
      "Internship ID:",
      internshipId
    );

    console.log(
      "Raw Compensation:",
      rawCompensation
    );

    console.log(
      "Compensation:",
      compensation
    );

    console.log(
      "Compensation type:",
      typeof compensation
    );

    console.log(
      "Target DOJ:",
      targetDoj
    );

    console.log(
      "Endpoint:",
      `/offers/candidates/${candidateId}/send`
    );

    console.log("========================================");
    console.log("FINAL API PAYLOAD");
    console.log("========================================");

    console.log(
      JSON.stringify(
        payload,
        null,
        2
      )
    );

    // ============================================================
    // API CALL
    // ============================================================

    try {
      setSendingOffer(true);

      const response =
        await sendRecruiterOffer(
          candidateId,
          payload
        );

      console.log("========================================");
      console.log("SEND OFFER RESPONSE");
      console.log("========================================");

      console.log(
        "Full response:",
        response
      );

      // Handle different ApiResponseMessage wrappers
      const apiData =
        response?.data?.data ??
        response?.data ??
        response;

      console.log(
        "API data:",
        apiData
      );

      // ----------------------------------------------------------
      // EXTRACT BACKEND ERROR
      // ----------------------------------------------------------

      const backendCode =
        apiData?.code ??
        response?.code ??
        apiData?.data?.code ??
        null;

      const backendMessage =
        apiData?.message ??
        response?.message ??
        apiData?.data?.message ??
        null;

      console.log(
        "Backend code:",
        backendCode
      );

      console.log(
        "Backend message:",
        backendMessage
      );

      // ==========================================================
      // FAILURE
      // ==========================================================

      if (
        !response ||
        response?.success === false ||
        apiData?.success === false
      ) {
        console.error("========================================");
        console.error("SEND OFFER FAILED");
        console.error("========================================");

        console.error(
          "Response:",
          response
        );

        console.error(
          "API Data:",
          apiData
        );

        console.error(
          "Backend validation:",
          backendCode
        );

        return;
      }

      // ==========================================================
      // SUCCESS
      // ==========================================================

      console.log("========================================");
      console.log("OFFER SENT SUCCESSFULLY");
      console.log("========================================");

      setShowSuccess(true);

    } catch (error) {
      console.error("========================================");
      console.error("SEND OFFER ERROR");
      console.error("========================================");

      console.error(
        "Error:",
        error
      );

      console.error(
        "Error response:",
        error?.response?.data
      );

      console.error(
        "Error status:",
        error?.response?.status
      );

      console.error(
        "Error message:",
        error?.message
      );

    } finally {
      setSendingOffer(false);
    }
  };

  // ============================================================
  // SUCCESS POPUP
  // ============================================================

  return (
    <>
      {showSuccess ? (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/30 px-4">
          <div
            className="
              relative
              w-full
              max-w-[416px]
              rounded-[14px]
              bg-gradient-to-br
              from-[#0737A5]
              to-[#06308E]
              px-6
              py-5
              text-white
              shadow-2xl
            "
          >
            <button
              type="button"
              onClick={() => {
                setShowSuccess(false);
                onClose();
              }}
              className="
                absolute
                right-4
                top-4
                text-white/70
                transition
                hover:text-white
              "
            >
              <X size={21} />
            </button>

            <div className="flex items-start gap-4">

              <div
                className="
                  flex
                  h-10
                  w-10
                  shrink-0
                  items-center
                  justify-center
                  rounded-full
                  border
                  border-[#28E6A1]
                  bg-[#0872B8]
                "
              >
                <div
                  className="
                    flex
                    h-5
                    w-5
                    items-center
                    justify-center
                    rounded-full
                    bg-[#42E28D]
                  "
                >
                  <Check
                    size={13}
                    strokeWidth={3}
                    className="text-[#0737A5]"
                  />
                </div>
              </div>

              <div className="pr-5">
                <h3 className="text-[15px] font-semibold leading-5">
                  Offer Email Sent Successfully
                </h3>

                <p className="mt-4 text-[15px] leading-6 text-white/80">
                  The candidate has received the offer
                  <br />
                  details and onboarding instructions.
                </p>
              </div>

            </div>
          </div>
        </div>
      ) : (

        // ========================================================
        // OFFER MODAL
        // ========================================================

        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">

          <div className="relative flex max-h-[95vh] w-full max-w-[510px] flex-col overflow-hidden rounded-2xl bg-white shadow-2xl">

            {/* ==================================================
                HEADER
            ================================================== */}

            <div className="bg-[#15398F] px-7 py-4 text-white">

              <button
                type="button"
                onClick={onClose}
                className="
                  absolute
                  right-5
                  top-4
                  text-white/80
                  hover:text-white
                "
              >
                <X size={23} />
              </button>

              <h2 className="text-lg font-semibold">
                Make an offer
              </h2>

              <p className="mt-0.5 text-xs text-white/90">
                Review and send offer details to the candidate.
              </p>

            </div>

            {/* ==================================================
                CONTENT
            ================================================== */}

            <div className="overflow-y-auto px-7 py-4">

              {/* ==================================================
                  CANDIDATE SUMMARY
              ================================================== */}

              <div>

                <h3
                  className="
                    border-b
                    border-[#BCC5D6]
                    pb-1.5
                    text-xs
                    font-semibold
                    tracking-wide
                    text-[#4B5563]
                  "
                >
                  CANDIDATE SUMMARY
                </h3>

                <div className="mt-2 grid grid-cols-2 gap-x-8 gap-y-2">

                  {/* NAME */}

                  <div>
                    <p className="text-xs tracking-wide text-[#4B5563]">
                      CANDIDATE NAME
                    </p>

                    <p className="text-sm font-semibold text-[#20242A]">
                      {displayCandidateName}
                    </p>
                  </div>

                  {/* EMAIL */}

                  <div>
                    <p className="text-xs tracking-wide text-[#4B5563]">
                      EMAIL
                    </p>

                    <p className="break-all text-sm font-semibold text-[#20242A]">
                      {displayEmail}
                    </p>
                  </div>

                  {/* ROLE */}

                  <div>
                    <p className="text-xs tracking-wide text-[#4B5563]">
                      PROPOSED ROLE
                    </p>

                    <p className="text-sm font-semibold text-[#20242A]">
                      {displayRole}
                    </p>
                  </div>

                  {/* DEPARTMENT */}

                  <div>
                    <p className="text-xs tracking-wide text-[#4B5563]">
                      DEPARTMENT
                    </p>

                    <p className="text-sm font-semibold text-[#20242A]">
                      {displayDepartment}
                    </p>
                  </div>

                  {/* COMPENSATION */}

                  <div>
                    <p className="text-xs tracking-wide text-[#4B5563]">
                      COMPENSATION
                    </p>

                    <p className="text-sm font-semibold text-[#0055FF]">
                      {displayCompensation}
                    </p>
                  </div>

                  {/* DOJ */}

                  <div>
                    <p className="text-xs tracking-wide text-[#4B5563]">
                      TARGET DOJ
                    </p>

                    <p className="text-sm font-semibold text-[#20242A]">
                      {displayDoj}
                    </p>
                  </div>

                </div>
              </div>

              {/* ==================================================
                  SEND EMAIL CHECKBOX
              ================================================== */}

              <label className="mt-4 flex cursor-pointer items-center gap-2">

                <input
                  type="checkbox"
                  checked={sendEmail}
                  onChange={(e) =>
                    setSendEmail(
                      e.target.checked
                    )
                  }
                  className="h-5 w-5 accent-[#0055FF]"
                />

                <span className="text-sm font-semibold text-[#20242A]">
                  Send offer email to candidate
                </span>

              </label>

              {/* ==================================================
                  EMAIL ADDRESS
              ================================================== */}

              <div className="mt-4">

                <label className="mb-2 block text-xs font-semibold tracking-wide text-[#4B5563]">
                  CANDIDATE EMAIL ADDRESS
                </label>

                <input
                  type="email"
                  value={displayEmail}
                  readOnly
                  className="
                    w-full
                    rounded-lg
                    border
                    border-[#C8CEDA]
                    bg-[#F8F7FC]
                    px-4
                    py-2.5
                    text-sm
                    text-[#343A46]
                    outline-none
                  "
                />

              </div>

              {/* ==================================================
                  EMAIL PREVIEW
              ================================================== */}

              <div className="mt-4">

                <label className="mb-2 block text-xs font-semibold tracking-wide text-[#4B5563]">
                  EMAIL PREVIEW
                </label>

                <div className="overflow-hidden rounded-xl border border-[#C8CEDA]">

                  {/* SUBJECT */}

                  <div className="border-b border-[#C8CEDA] bg-[#F8F7FC] px-5 py-3">

                    <p className="text-sm font-semibold text-[#4B5563]">

                      Subject:

                      <span className="ml-2 text-[#20242A]">
                        {emailSubject}
                      </span>

                    </p>

                  </div>

                  {/* BODY */}

                  <div className="space-y-2 px-5 py-4 text-sm leading-6 text-[#343A46]">

                    <p>
                      Dear {displayCandidateName},
                    </p>

                    <p>
                      We are absolutely delighted to offer you
                      employment at{" "}
                      <strong>
                        {companyName}
                      </strong>{" "}
                      for the core role of{" "}
                      <strong>
                        {displayRole}
                      </strong>.
                    </p>

                    <p>
                      Your pre-screened assessment scores
                      (Top Tier Rank) reflect our team culture fits.
                    </p>

                    <p className="font-semibold text-[#20242A]">
                      Employment Package Structure:{" "}
                      {displayCompensation}
                    </p>

                    <p className="font-semibold text-[#20242A]">
                      Tentative Joining Date:{" "}
                      {displayDoj}
                    </p>

                    <p className="font-semibold text-[#20242A]">
                      Department:{" "}
                      {displayDepartment}
                    </p>

                  </div>

                </div>

              </div>

            </div>

            {/* ==================================================
                FOOTER
            ================================================== */}

            <div
              className="
                flex
                shrink-0
                gap-3
                border-t
                border-[#C8CEDA]
                bg-[#F8F9FC]
                px-3
                py-2
              "
            >

              <button
                type="button"
                onClick={onClose}
                disabled={sendingOffer}
                className="
                  flex-1
                  rounded-lg
                  border
                  border-[#C8CEDA]
                  bg-white
                  px-4
                  py-3
                  text-sm
                  font-semibold
                  text-[#20242A]
                  hover:bg-gray-50
                  disabled:cursor-not-allowed
                  disabled:opacity-60
                "
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleSendOffer}
                disabled={sendingOffer}
                className="
                  flex-1
                  rounded-lg
                  bg-gradient-to-r
                  from-[#0868ED]
                  to-[#0036A7]
                  px-4
                  py-3
                  text-sm
                  font-semibold
                  text-white
                  hover:opacity-90
                  disabled:cursor-not-allowed
                  disabled:opacity-70
                "
              >
                {sendingOffer
                  ? "Sending..."
                  : "Send Offer Email"}
              </button>

            </div>

          </div>

        </div>
      )}
    </>
  );
};

export default SendOfferModal;