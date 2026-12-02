export default function TermsAndServices() {
  return (
    <main className="min-h-screen bg-gray-50 py-16 px-4">
      <div className="mx-auto max-w-3xl">
        <h1 className="mb-2 text-3xl font-bold text-[#004AC6]">
          Terms of Services
        </h1>
        <p className="mb-6 text-sm text-gray-500">Last updated: November 2026</p>

        <p className="mb-6 text-gray-700 leading-7">
          By accessing or using the Hireshala platform, you agree to be bound
          by these Terms of Services. Please read them carefully before using
          our services.
        </p>

        <section className="mb-8">
          <h2 className="mb-3 text-xl font-semibold text-gray-800">
            1. Acceptance of Terms
          </h2>
          <p className="text-gray-700 leading-7">
            By creating an account or using Hireshala, you agree to these
            Terms. If you do not agree, please discontinue use of our platform.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="mb-3 text-xl font-semibold text-gray-800">
            2. Use of the Platform
          </h2>
          <ul className="list-disc pl-5 space-y-2 text-gray-700 leading-7">
            <li>You must be at least 18 years old to use Hireshala.</li>
            <li>
              You are responsible for maintaining the confidentiality of your
              account credentials.
            </li>
            <li>
              You agree not to use the platform for any unlawful or fraudulent
              activities.
            </li>
            <li>
              Posting misleading job listings or misrepresenting your
              qualifications is strictly prohibited.
            </li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="mb-3 text-xl font-semibold text-gray-800">
            3. Intellectual Property
          </h2>
          <p className="text-gray-700 leading-7">
            All content, trademarks, and technology on the Hireshala platform
            are the intellectual property of Hireshala Technologies. You may not
            reproduce, distribute, or create derivative works without our
            explicit written consent.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="mb-3 text-xl font-semibold text-gray-800">
            4. Limitation of Liability
          </h2>
          <p className="text-gray-700 leading-7">
            Hireshala is a platform connecting job seekers and employers. We do
            not guarantee employment or the accuracy of listings posted by
            third parties. We are not liable for any losses arising from the
            use of information on our platform.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="mb-3 text-xl font-semibold text-gray-800">
            5. Termination
          </h2>
          <p className="text-gray-700 leading-7">
            We reserve the right to suspend or terminate your account if you
            violate these Terms. You may also delete your account at any time
            by contacting our support team.
          </p>
        </section>

        <section>
          <h2 className="mb-3 text-xl font-semibold text-gray-800">
            6. Contact Us
          </h2>
          <p className="text-gray-700 leading-7">
            For any questions about these Terms, contact us at{" "}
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
