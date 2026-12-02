export default function PrivacyPolicy() {
  return (
    <main className="min-h-screen bg-gray-50 py-16 px-4">
      <div className="mx-auto max-w-3xl">
        <h1 className="mb-2 text-3xl font-bold text-[#004AC6]">
          Privacy Policy
        </h1>
        <p className="mb-6 text-sm text-gray-500">Last updated: November 2026</p>

        <p className="mb-6 text-gray-700 leading-7">
          Hireshala (&quot;we&quot;, &quot;our&quot;, or &quot;us&quot;) is committed to protecting your
          privacy. This Privacy Policy explains how we collect, use, disclose,
          and safeguard your information when you use our platform.
        </p>

        <section className="mb-8">
          <h2 className="mb-3 text-xl font-semibold text-gray-800">
            1. Information We Collect
          </h2>
          <ul className="list-disc pl-5 space-y-2 text-gray-700 leading-7">
            <li>
              <strong>Personal Information:</strong> Name, email address, phone
              number, resume, and profile details you provide during
              registration.
            </li>
            <li>
              <strong>Usage Data:</strong> Pages visited, features used, and
              time spent on the platform.
            </li>
            <li>
              <strong>Device Information:</strong> IP address, browser type,
              and operating system.
            </li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="mb-3 text-xl font-semibold text-gray-800">
            2. How We Use Your Information
          </h2>
          <ul className="list-disc pl-5 space-y-2 text-gray-700 leading-7">
            <li>To provide and improve our job and internship matching services.</li>
            <li>To communicate with you about relevant opportunities and updates.</li>
            <li>To ensure platform security and prevent fraudulent activity.</li>
            <li>To comply with legal obligations.</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="mb-3 text-xl font-semibold text-gray-800">
            3. Data Sharing
          </h2>
          <p className="text-gray-700 leading-7">
            We do not sell your personal information. We may share your data
            with verified employers or recruiters only when you apply for a job
            or internship through our platform. Third-party service providers
            who assist us in operating the platform are bound by confidentiality
            agreements.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="mb-3 text-xl font-semibold text-gray-800">
            4. Data Security
          </h2>
          <p className="text-gray-700 leading-7">
            We implement industry-standard security measures to protect your
            personal data. However, no method of transmission over the internet
            is 100% secure, and we cannot guarantee absolute security.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="mb-3 text-xl font-semibold text-gray-800">
            5. Your Rights
          </h2>
          <p className="text-gray-700 leading-7">
            You have the right to access, update, or delete your personal
            information at any time. To exercise these rights, contact us at{" "}
            <a
              href="mailto:privacy@hireshala.com"
              className="text-[#004AC6] underline hover:opacity-80"
            >
              privacy@hireshala.com
            </a>
            .
          </p>
        </section>

        <section>
          <h2 className="mb-3 text-xl font-semibold text-gray-800">
            6. Contact Us
          </h2>
          <p className="text-gray-700 leading-7">
            For any privacy-related queries, reach us at{" "}
            <a
              href="mailto:privacy@hireshala.com"
              className="text-[#004AC6] underline hover:opacity-80"
            >
              privacy@hireshala.com
            </a>
            .
          </p>
        </section>
      </div>
    </main>
  );
}
