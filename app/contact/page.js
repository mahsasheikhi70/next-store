'use client';

import { useState } from 'react';

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <main className="mx-auto max-w-6xl px-6 py-16">
      <div className="max-w-2xl">
        <p className="text-sm font-medium text-violet-600">
          Contact Us
        </p>

        <h1 className="mt-2 text-4xl font-bold text-gray-900">
          Get in touch with us.
        </h1>

        <p className="mt-4 leading-7 text-gray-600">
          Have a question or need help? Send us a message and
          we will get back to you as soon as possible.
        </p>
      </div>

      <div className="mt-12 grid gap-10 md:grid-cols-2">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">
            Contact Information
          </h2>

          <div className="mt-6 space-y-4 text-gray-600">
            <p>
              <strong>Email:</strong> support@nextstore.com
            </p>

            <p>
              <strong>Phone:</strong> +1 234 567 890
            </p>

            <p>
              <strong>Address:</strong> 123 Main Street, New York
            </p>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-5 rounded-2xl border bg-white p-6 shadow-sm"
        >
          <div>
            <label className="block font-medium text-gray-900">
              Name
            </label>

            <input
              type="text"
              required
              className="mt-2 w-full rounded-lg border p-3 outline-none focus:border-violet-500"
              placeholder="Your name"
            />
          </div>

          <div>
            <label className="block font-medium text-gray-900">
              Email
            </label>

            <input
              type="email"
              required
              className="mt-2 w-full rounded-lg border p-3 outline-none focus:border-violet-500"
              placeholder="you@example.com"
            />
          </div>

          <div>
            <label className="block font-medium text-gray-900">
              Message
            </label>

            <textarea
              required
              rows={5}
              className="mt-2 w-full rounded-lg border p-3 outline-none focus:border-violet-500"
              placeholder="Write your message..."
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-lg bg-violet-600 px-6 py-3 font-medium text-white hover:bg-violet-700"
          >
            Send Message
          </button>

          {submitted && (
            <p className="text-sm font-medium text-green-600">
              Your message has been sent successfully!
            </p>
          )}
        </form>
      </div>
    </main>
  );
}