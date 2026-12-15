export default function PrivacyPage() {
  const sections = [
    {
      number: "01",
      title: "Introduction",
      text: "This Privacy Policy explains how DigitalStore collects, uses, protects, and handles information when you use our website, create an account, place an order, or contact our support team.",
    },
    {
      number: "02",
      title: "Information We Collect",
      text: "Depending on how you use our website, we may collect information such as your name, email address, account information, order details, and information you provide when contacting us.",
      items: [
        "Account and contact information",
        "Order and transaction information",
        "Messages sent to our support team",
      ],
    },
    {
      number: "03",
      title: "How We Use Your Information",
      text: "We use collected information to provide and improve our services, process orders, manage accounts, communicate with customers, and provide customer support.",
    },
    {
      number: "04",
      title: "Data Security",
      text: "We take reasonable measures to protect your information from unauthorized access, loss, misuse, or disclosure. However, no online service can guarantee complete security.",
    },
    {
      number: "05",
      title: "Cookies",
      text: "Our website may use cookies or similar technologies to maintain sessions, remember preferences, improve functionality, and understand how visitors use the website.",
    },
    {
      number: "06",
      title: "Third-Party Services",
      text: "We may use trusted third-party services to help operate our website, process payments, deliver orders, or provide other essential services. These services may process information according to their own privacy policies.",
    },
    {
      number: "07",
      title: "Your Rights",
      text: "Depending on applicable laws, you may have rights regarding your personal information, including requesting access, correction, or deletion of certain information.",
    },
    {
      number: "08",
      title: "Policy Updates",
      text: "We may update this Privacy Policy from time to time. Any changes will be reflected on this page with the updated policy.",
    },
  ];

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Hero */}
      <section className="relative overflow-hidden border-b bg-white">
        <div className="absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-gray-100 blur-3xl" />

        <div className="relative mx-auto max-w-5xl px-6 py-24 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gray-950 text-2xl text-white shadow-lg">
            🔒
          </div>

          <span className="mt-6 inline-flex rounded-full border border-gray-200 bg-gray-50 px-4 py-2 text-sm font-medium text-gray-600">
            Your Privacy Matters
          </span>

          <h1 className="mt-6 text-4xl font-bold tracking-tight text-gray-950 md:text-6xl">
            Privacy Policy
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-gray-500">
            We believe your personal information deserves to be treated with
            care, transparency, and respect.
          </p>

          <div className="mt-8 flex items-center justify-center gap-2 text-sm text-gray-400">
            <span>DigitalStore</span>
            <span>•</span>
            <span>Last updated: 2026</span>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="mx-auto max-w-4xl px-6 py-16">
        <div className="space-y-5">
          {sections.map((section) => (
            <section
              key={section.number}
              className="group rounded-3xl border border-gray-200 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-0.5 hover:border-gray-300 hover:shadow-md md:p-9"
            >
              <div className="flex gap-5">
                <div className="hidden shrink-0 text-sm font-bold tracking-widest text-gray-300 sm:block">
                  {section.number}
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-3">
                    <span className="h-2 w-2 rounded-full bg-gray-950" />

                    <h2 className="text-xl font-semibold text-gray-950 md:text-2xl">
                      {section.title}
                    </h2>
                  </div>

                  <p className="mt-4 leading-8 text-gray-600">
                    {section.text}
                  </p>

                  {section.items && (
                    <ul className="mt-5 space-y-3">
                      {section.items.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-3 rounded-xl bg-gray-50 px-4 py-3 text-sm text-gray-600"
                        >
                          <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gray-950 text-xs text-white">
                            ✓
                          </span>

                          {item}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </section>
          ))}
        </div>

        {/* Trust Banner */}
        <div className="mt-10 rounded-3xl border border-gray-200 bg-white p-7 shadow-sm md:p-9">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gray-100 text-xl">
              🛡️
            </div>

            <div>
              <h2 className="text-lg font-semibold text-gray-950">
                Your information stays protected
              </h2>

              <p className="mt-1 text-sm leading-6 text-gray-500">
                We only use information that is necessary to provide you with
                a better and safer shopping experience.
              </p>
            </div>
          </div>
        </div>

        {/* Contact CTA */}
        <div className="relative mt-16 overflow-hidden rounded-3xl bg-gray-950 px-8 py-14 text-center text-white shadow-xl md:px-12">
          <div className="absolute -right-20 -top-20 h-48 w-48 rounded-full bg-white/10 blur-3xl" />
          <div className="absolute -bottom-20 -left-20 h-48 w-48 rounded-full bg-white/10 blur-3xl" />

          <div className="relative">
            <span className="text-3xl">💬</span>

            <h2 className="mt-5 text-3xl font-bold">
              Have Questions About Your Privacy?
            </h2>

            <p className="mx-auto mt-4 max-w-xl leading-7 text-gray-300">
              If you have any questions about how we handle your information,
              our support team is here to help.
            </p>

            <a
              href="/contact"
              className="mt-8 inline-flex items-center rounded-xl bg-white px-7 py-3.5 text-sm font-semibold text-gray-900 transition hover:bg-gray-200"
            >
              Contact Us
              <span className="ml-2 transition-transform group-hover:translate-x-1">
                →
              </span>
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}