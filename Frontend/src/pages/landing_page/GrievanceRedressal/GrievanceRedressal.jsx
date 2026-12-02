export default function GrievanceRedressal() {
  return (
    <main className="min-h-screen bg-gray-50 py-16 px-4">
      <div className="mx-auto max-w-3xl">
        <h1 className="mb-6 text-3xl font-bold text-[#004AC6]">
          Grievance Redressal
        </h1>
        <p className="mb-4 text-gray-700 leading-7">
          At Hireshala, we are committed to addressing any grievances raised by
          our users in a fair, timely, and transparent manner. If you have a
          concern or complaint, please follow the process outlined below.
        </p>

        <section className="mb-8">
          <h2 className="mb-3 text-xl font-semibold text-gray-800">
            How to Raise a Grievance
          </h2>
          <ol className="list-decimal pl-5 space-y-2 text-gray-700 leading-7">
            <li>
              Email us at{" "}
              <a
                href="mailto:grievance@hireshala.com"
                className="text-[#004AC6] underline hover:opacity-80"
              >
                grievance@hireshala.com
              </a>{" "}
              with the subject line <strong>"Grievance – [Your Name]"</strong>.
            </li>
            <li>
              Provide a clear description of the issue, including relevant
              dates, account details, and any supporting documents.
            </li>
            <li>
              Our Grievance Officer will acknowledge your complaint within{" "}
              <strong>48 hours</strong> of receipt.
            </li>
            <li>
              Resolution will be communicated within <strong>14 working days</strong>.
            </li>
          </ol>
        </section>

        <section className="mb-8">
          <h2 className="mb-3 text-xl font-semibold text-gray-800">
            Grievance Officer
          </h2>
          <p className="text-gray-700 leading-7">
            <strong>Name:</strong> Grievance Officer, Hireshala
            <br />
            <strong>Email:</strong>{" "}
            <a
              href="mailto:grievance@hireshala.com"
              className="text-[#004AC6] underline hover:opacity-80"
            >
              grievance@hireshala.com
            </a>
            <br />
            <strong>Address:</strong> Hireshala Technologies, India
          </p>
        </section>

        <section>
          <h2 className="mb-3 text-xl font-semibold text-gray-800">
            Escalation
          </h2>
          <p className="text-gray-700 leading-7">
            If your grievance is not resolved within the stipulated time, you
            may escalate it to our senior management at{" "}
            <a
              href="mailto:hello@hireshala.com"
              className="text-[#004AC6] underline hover:opacity-80"
            >
              hello@hireshala.com
            </a>
            .
          </p>
        </section>
      </div>
    </main>
  );
}
