import Link from "next/link";

const faqs = [
  {
    question: "How can I place an order?",
    answer:
      "Browse our products, open the product you want, choose the quantity, and add it to your cart. Then go to your cart and complete the checkout process.",
  },
  {
    question: "Can I cancel my order?",
    answer:
      "If your order has not been processed or shipped yet, please contact us as soon as possible through our Contact page.",
  },
  {
    question: "How can I track my order?",
    answer:
      "After your order has been processed, you can check your order information from your account. If you need additional help, please contact our support team.",
  },
  {
    question: "What payment methods do you accept?",
    answer:
      "Available payment methods may vary depending on your checkout configuration. The available options will be displayed during checkout.",
  },
  {
    question: "How long does shipping take?",
    answer:
      "Shipping times depend on the destination and the selected shipping method. Please visit our Shipping Information page for more details.",
  },
  {
    question: "Can I return a product?",
    answer:
      "Yes. Eligible products can be returned according to our return policy. Please review the Returns page before sending an item back.",
  },
  {
    question: "What if I receive a damaged product?",
    answer:
      "Please contact us as soon as possible after receiving your order and provide details about the damage. Our support team will help you with the next steps.",
  },
  {
    question: "How can I contact customer support?",
    answer:
      "You can contact us through our Contact page. Our team will be happy to help with your questions and orders.",
  },
];

export default function FAQPage() {
  return (
    <main className="min-h-screen bg-gray-50">

      {/* Hero */}
      <section className="border-b bg-white">
        <div className="mx-auto max-w-[1000px] px-6 py-16 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-violet-600">
            Support
          </p>

          <h1 className="text-4xl font-bold tracking-tight text-gray-950 sm:text-5xl">
            Frequently Asked Questions
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-gray-600">
            Find answers to some of the most common questions
            about orders, shipping, returns, and our store.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-[900px] px-6 py-14">
        <div className="space-y-4">
          {faqs.map((faq) => (
            <details
              key={faq.question}
              className="group rounded-2xl border border-gray-200 bg-white shadow-sm"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 px-6 py-5 font-semibold text-gray-900">
                <span>{faq.question}</span>

                <span className="text-2xl font-light text-violet-600 transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>

              <div className="border-t border-gray-100 px-6 py-5 text-sm leading-7 text-gray-600">
                {faq.answer}
              </div>
            </details>
          ))}
        </div>

        {/* Contact CTA */}
        <div className="mt-12 rounded-2xl bg-violet-50 p-8 text-center">
          <h2 className="text-xl font-bold text-gray-950">
            Still have questions?
          </h2>

          <p className="mt-2 text-gray-600">
            Our support team is ready to help you.
          </p>

          <Link
            href="/contact"
            className="mt-5 inline-flex rounded-lg bg-violet-600 px-6 py-3 font-semibold text-white transition hover:bg-violet-700"
          >
            Contact Us
          </Link>
        </div>
      </section>

    </main>
  );
}