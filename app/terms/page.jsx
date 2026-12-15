export default function TermsPage() {
  const sections = [
    {
      number: "01",
      title: "Acceptance of Terms",
      text: "By accessing or using DigitalStore, you agree to be bound by these Terms & Conditions. If you do not agree with any part of these terms, please do not use our website.",
    },
    {
      number: "02",
      title: "Using Our Website",
      text: "You agree to use DigitalStore only for lawful purposes and in a way that does not interfere with the operation, security, or availability of our website.",
    },
    {
      number: "03",
      title: "Accounts",
      text: "When you create an account, you are responsible for providing accurate information and keeping your account credentials secure. You are responsible for activity that occurs through your account.",
    },
    {
      number: "04",
      title: "Products & Pricing",
      text: "We make every effort to keep product information, descriptions, images, availability, and prices accurate. However, occasional errors or changes may occur without prior notice.",
    },
    {
      number: "05",
      title: "Orders & Payments",
      text: "Placing an order does not necessarily guarantee acceptance. We reserve the right to cancel or refuse an order when necessary, including situations involving pricing errors, product availability, or suspected fraudulent activity.",
    },
    {
      number: "06",
      title: "Shipping & Delivery",
      text: "Delivery times are estimates and may vary depending on location, shipping method, carrier delays, weather, or other circumstances outside our control.",
    },
    {
      number: "07",
      title: "Returns & Refunds",
      text: "Returns and refunds are handled according to our Returns & Refunds policy. Products must meet the applicable return requirements before a refund or exchange can be approved.",
    },
    {
      number: "08",
      title: "Intellectual Property",
      text: "All website content, including text, graphics, logos, images, design, and other materials, belongs to DigitalStore or its respective owners and may not be used without appropriate permission.",
    },
    {
      number: "09",
      title: "Limitation of Liability",
      text: "DigitalStore is not responsible for indirect, incidental, or consequential losses arising from the use of our website or services to the extent permitted by applicable law.",
    },
    {
      number: "10",
      title: "Changes to These Terms",
      text: "We may update these Terms & Conditions from time to time. Updated terms will be published on this page and will become effective when posted.",
    },
  ];

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Hero */}
      <section className="relative overflow-hidden border-b bg-white">
        <div className="absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-gray-100 blur-3xl" />

        <div className="relative mx-auto max-w-5xl px-6 py-24 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gray-950 text-2xl text-white shadow-lg">
            📄
          </div>

          <span className="mt-6 inline-flex rounded-full border border-gray-200 bg-gray-50 px-4 py-2 text-sm font-medium text-gray-600">
            Store Policies
          </span>

          <h1 className="mt-6 text-4xl font-bold tracking-tight text-gray-950 md:text-6xl">
            Terms & Conditions
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-gray-500">
            Please take a moment to review the terms that apply when using
            DigitalStore and purchasing our products.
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
                </div>
              </div>
            </section>
          ))}
        </div>

        {/* Agreement Banner */}
        <div className="mt-10 rounded-3xl border border-gray-200 bg-white p-7 shadow-sm md:p-9">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gray-100 text-xl">
              ✓
            </div>

            <div>
              <h2 className="text-lg font-semibold text-gray-950">
                Shopping with confidence
              </h2>

              <p className="mt-1 text-sm leading-6 text-gray-500">
                By using DigitalStore, you agree to follow these terms and
                enjoy a safe and respectful shopping experience.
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
              Have Questions About Our Terms?
            </h2>

            <p className="mx-auto mt-4 max-w-xl leading-7 text-gray-300">
              If anything is unclear or you need more information, our support
              team is happy to help.
            </p>

            <a
              href="/contact"
              className="mt-8 inline-flex items-center rounded-xl bg-white px-7 py-3.5 text-sm font-semibold text-gray-900 transition hover:bg-gray-200"
            >
              Contact Us
              <span className="ml-2">→</span>
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}