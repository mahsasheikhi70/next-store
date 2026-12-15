export default function ReturnsPage() {
  return (
    <main className="min-h-screen bg-gray-50">
      {/* Hero */}
      <section className="border-b bg-white">
        <div className="mx-auto max-w-5xl px-6 py-20 text-center">
          <span className="inline-flex rounded-full bg-gray-100 px-4 py-2 text-sm font-medium text-gray-700">
            Returns & Refunds
          </span>

          <h1 className="mt-6 text-4xl font-bold tracking-tight text-gray-900 md:text-5xl">
            Returns & Refunds
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-gray-600">
            We want you to be completely satisfied with your purchase.
            Here&apos;s everything you need to know about returns and refunds.
          </p>
        </div>
      </section>

      {/* Return Information */}
      <section className="mx-auto max-w-5xl px-6 py-16">
        <div className="grid gap-6 md:grid-cols-2">
          {/* Return Window */}
          <div className="rounded-2xl border border-gray-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gray-100 text-xl">
              ↩️
            </div>

            <h2 className="mt-5 text-xl font-semibold text-gray-900">
              Return Window
            </h2>

            <p className="mt-3 leading-7 text-gray-600">
              You can request a return within 30 days of receiving your
              order. Items must be in their original condition and packaging.
            </p>
          </div>

          {/* Eligible Items */}
          <div className="rounded-2xl border border-gray-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gray-100 text-xl">
              📦
            </div>

            <h2 className="mt-5 text-xl font-semibold text-gray-900">
              Eligible Items
            </h2>

            <p className="mt-3 leading-7 text-gray-600">
              Returned products should be unused, undamaged, and include all
              original accessories, manuals, and packaging.
            </p>
          </div>

          {/* Refunds */}
          <div className="rounded-2xl border border-gray-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gray-100 text-xl">
              💰
            </div>

            <h2 className="mt-5 text-xl font-semibold text-gray-900">
              Refunds
            </h2>

            <p className="mt-3 leading-7 text-gray-600">
              Once your return is inspected and approved, your refund will be
              processed to the original payment method.
            </p>
          </div>

          {/* Damaged Items */}
          <div className="rounded-2xl border border-gray-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gray-100 text-xl">
              🛡️
            </div>

            <h2 className="mt-5 text-xl font-semibold text-gray-900">
              Damaged or Defective Items
            </h2>

            <p className="mt-3 leading-7 text-gray-600">
              If your product arrives damaged or defective, please contact us
              as soon as possible so we can help resolve the issue.
            </p>
          </div>

          {/* Return Shipping */}
          <div className="rounded-2xl border border-gray-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gray-100 text-xl">
              🚚
            </div>

            <h2 className="mt-5 text-xl font-semibold text-gray-900">
              Return Shipping
            </h2>

            <p className="mt-3 leading-7 text-gray-600">
              Return shipping costs may depend on the reason for the return.
              Our support team will provide instructions when your return is
              approved.
            </p>
          </div>

          {/* Exchanges */}
          <div className="rounded-2xl border border-gray-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gray-100 text-xl">
              🔄
            </div>

            <h2 className="mt-5 text-xl font-semibold text-gray-900">
              Exchanges
            </h2>

            <p className="mt-3 leading-7 text-gray-600">
              If you received the wrong product or need an exchange, please
              contact our support team and we&apos;ll guide you through the
              process.
            </p>
          </div>
        </div>

        {/* Return Process */}
        <div className="mt-16 rounded-3xl border border-gray-200 bg-white p-8 shadow-sm md:p-10">
          <h2 className="text-3xl font-bold text-gray-900">
            How to Start a Return
          </h2>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            <div>
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-900 font-semibold text-white">
                1
              </span>

              <h3 className="mt-4 font-semibold text-gray-900">
                Contact Us
              </h3>

              <p className="mt-2 text-sm leading-6 text-gray-600">
                Tell us your order number and explain why you want to return
                the product.
              </p>
            </div>

            <div>
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-900 font-semibold text-white">
                2
              </span>

              <h3 className="mt-4 font-semibold text-gray-900">
                Send the Item
              </h3>

              <p className="mt-2 text-sm leading-6 text-gray-600">
                Follow our return instructions and send the product back in
                its original condition.
              </p>
            </div>

            <div>
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-900 font-semibold text-white">
                3
              </span>

              <h3 className="mt-4 font-semibold text-gray-900">
                Receive Your Refund
              </h3>

              <p className="mt-2 text-sm leading-6 text-gray-600">
                After inspection and approval, your refund will be processed.
              </p>
            </div>
          </div>
        </div>

        {/* Contact CTA */}
        <div className="mt-16 overflow-hidden rounded-3xl bg-gray-950 px-8 py-12 text-center text-white shadow-xl md:px-12">
          <h2 className="text-3xl font-bold">
            Need Help With a Return?
          </h2>

          <p className="mx-auto mt-4 max-w-xl leading-7 text-gray-300">
            If you have questions about a return, refund, or exchange, our
            support team is ready to help.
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