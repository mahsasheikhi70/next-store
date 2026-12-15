'use client';

import Link from 'next/link';
import { CheckCircle2, ShoppingBag, ArrowRight } from 'lucide-react';

export default function OrderSuccessPage() {
  return (
    <main className="min-h-screen bg-[#faf9ff] px-4 py-16">
      <div className="mx-auto flex min-h-[70vh] max-w-2xl items-center justify-center">
        <div className="w-full rounded-[2rem] border border-gray-100 bg-white p-8 text-center shadow-sm md:p-12">
          
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-green-50">
            <CheckCircle2
              size={44}
              className="text-green-500"
            />
          </div>

          <p className="mt-6 text-sm font-semibold uppercase tracking-[0.2em] text-violet-600">
            Order Confirmed
          </p>

          <h1 className="mt-3 text-3xl font-bold tracking-tight text-gray-950 md:text-4xl">
            Your order was placed successfully!
          </h1>

          <p className="mx-auto mt-4 max-w-lg text-gray-500">
            Thank you for your purchase. Your order has been received
            and is now being processed.
          </p>

          <div className="mt-8 rounded-2xl bg-gray-50 p-5">
            <div className="flex items-center justify-center gap-3 text-gray-700">
              <ShoppingBag size={20} />
              <span className="font-medium">
                Order received successfully
              </span>
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Link
              href="/products"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-violet-600 px-6 py-3 font-semibold text-white transition hover:bg-violet-700"
            >
              Continue Shopping
              <ArrowRight size={18} />
            </Link>

            <Link
              href="/"
              className="inline-flex items-center justify-center rounded-xl border border-gray-200 bg-white px-6 py-3 font-semibold text-gray-700 transition hover:bg-gray-50"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}