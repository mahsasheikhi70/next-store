export default function ShippingPage() {
  return (
    <main className="min-h-screen bg-gray-50">
      {/* Hero */}
      <section className="border-b bg-white">
        <div className="mx-auto max-w-5xl px-6 py-20 text-center">
          <span className="inline-flex rounded-full bg-gray-100 px-4 py-2 text-sm font-medium text-gray-700">
            Delivery & Shipping
          </span>

          <h1 className="mt-6 text-4xl font-bold tracking-tight text-gray-900 md:text-5xl">
            Shipping Information
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-gray-600">
            Everything you need to know about order processing, delivery,
            tracking, and shipping with DigitalStore.
          </p>
        </div>
      </section>

      {/* Shipping Cards */}
      <section className="mx-auto max-w-5xl px-6 py-16">
        <div className="grid gap-6 md:grid-cols-2">
          {/* Processing */}
          <div className="rounded-2xl border border-gray-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gray-100 text-xl">
              📦
            </div>

            <h2 className="mt-5 text-xl font-semibold text-gray-900">
              Processing Time
            </h2>

            <p className="mt-3 leading-7 text-gray-600">
              Orders are usually processed within 1–2 business days. Orders
              placed on weekends or public holidays may be processed on the
              next business day.
            </p>
          </div>

          {/* Delivery */}
          <div className="rounded-2xl border border-gray-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gray-100 text-xl">
              🚚
            </div>

            <h2 className="mt-5 text-xl font-semibold text-gray-900">
              Delivery Time
            </h2>

            <p className="mt-3 leading-7 text-gray-600">
              Delivery times may vary depending on your location and the
              shipping method selected at checkout.
            </p>
          </div>

          {/* Shipping Costs */}
          <div className="rounded-2xl border border-gray-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gray-100 text-xl">
              💳
            </div>

            <h2 className="mt-5 text-xl font-semibold text-gray-900">
              Shipping Costs
            </h2>

            <p className="mt-3 leading-7 text-gray-600">
              Shipping costs are calculated based on your delivery location,
              order size, and available shipping options.
            </p>
          </div>

          {/* Tracking */}
          <div className="rounded-2xl border border-gray-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gray-100 text-xl">
              📍
            </div>

            <h2 className="mt-5 text-xl font-semibold text-gray-900">
              Order Tracking
            </h2>

            <p className="mt-3 leading-7 text-gray-600">
              Once your order has been shipped, you will receive tracking
              information so you can follow your package.
            </p>
          </div>

          {/* Delivery Issues */}
          <div className="rounded-2xl border border-gray-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gray-100 text-xl">
              🛠️
            </div>

            <h2 className="mt-5 text-xl font-semibold text-gray-900">
              Delivery Issues
            </h2>

            <p className="mt-3 leading-7 text-gray-600">
              If your order is delayed, damaged, or does not arrive as
              expected, please contact our support team.
            </p>
          </div>

          {/* International */}
          <div className="rounded-2xl border border-gray-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gray-100 text-xl">
              🌍
            </div>

            <h2 className="mt-5 text-xl font-semibold text-gray-900">
              International Shipping
            </h2>

            <p className="mt-3 leading-7 text-gray-600">
              International shipping availability may vary depending on the
              destination. Additional customs duties or taxes may apply.
            </p>
          </div>
        </div>

        {/* Contact CTA */}
        <div className="mt-16 overflow-hidden rounded-3xl bg-gray-950 px-8 py-12 text-center text-white shadow-xl md:px-12">
          <h2 className="text-3xl font-bold">
            Need Help With Your Order?
          </h2>

          <p className="mx-auto mt-4 max-w-xl leading-7 text-gray-300">
            Have a question about shipping or delivery? Our support team is
            ready to help you.
          </p>

          <a
            href="/contact"
            className="mt-8 inline-flex items-center rounded-xl bg-white px-7 py-3.5 text-sm font-semibold text-gray-900 transition hover:bg-gray-200"
          >
            Contact Us
            <span className="ml-2">→</span>
          </a>
        </div>
      </section>
    </main>
  );
}