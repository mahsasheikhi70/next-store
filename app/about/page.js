import {
  ArrowRight,
  Check,
  Heart,
  ShieldCheck,
  Sparkles,
  Truck,
} from 'lucide-react';
import Link from 'next/link';

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#faf9ff]">
      {/* HERO */}
      <section className="relative overflow-hidden px-4 pb-20 pt-14 lg:px-8 lg:pb-28 lg:pt-20">
        {/* Background decorations */}
        <div className="pointer-events-none absolute -left-32 top-10 h-72 w-72 rounded-full bg-violet-200/40 blur-3xl" />

        <div className="pointer-events-none absolute -right-32 top-32 h-96 w-96 rounded-full bg-purple-200/30 blur-3xl" />

        <div className="relative mx-auto max-w-7xl">
          <div className="grid items-center gap-14 lg:grid-cols-2">
            {/* TEXT */}
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-violet-100 bg-white px-4 py-2 text-sm font-medium text-violet-700 shadow-sm">
                <Sparkles size={16} />
                About our store
              </div>

              <h1 className="mt-6 text-5xl font-bold tracking-tight text-gray-950 md:text-6xl lg:text-7xl">
                Shopping should feel
                <span className="block text-violet-600">
                  simple.
                </span>
              </h1>

              <p className="mt-6 max-w-xl text-lg leading-8 text-gray-500">
                We created our store with one simple idea:
                finding great technology should be easy,
                enjoyable, and stress-free.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/products"
                  className="group inline-flex items-center gap-2 rounded-xl bg-gray-950 px-6 py-3.5 font-medium text-white transition-all hover:-translate-y-0.5 hover:bg-violet-600"
                >
                  Explore Products

                  <ArrowRight
                    size={18}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </Link>

                <Link
                  href="/categories"
                  className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-6 py-3.5 font-medium text-gray-700 transition-all hover:border-violet-200 hover:bg-violet-50"
                >
                  Browse Categories
                </Link>
              </div>
            </div>

            {/* VISUAL */}
            <div className="relative">
              <div className="relative overflow-hidden rounded-[2.5rem] bg-gray-950 p-6 shadow-2xl shadow-violet-200/40">
                <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-violet-600/30 blur-3xl" />

                <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-purple-500/20 blur-3xl" />

                <div className="relative min-h-[420px] rounded-[2rem] border border-white/10 bg-white/[0.06] p-8">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-white/50">
                        Our philosophy
                      </p>

                      <p className="mt-1 text-xl font-semibold text-white">
                        Less complexity.
                      </p>
                    </div>

                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-violet-600">
                      <Heart size={21} />
                    </div>
                  </div>

                  <div className="mt-16">
                    <p className="text-6xl font-bold tracking-tight text-white">
                      01
                    </p>

                    <p className="mt-4 max-w-sm text-lg leading-8 text-white/60">
                      Discover products you love without
                      getting lost in a complicated shopping
                      experience.
                    </p>
                  </div>

                  <div className="absolute bottom-8 left-8 right-8">
                    <div className="h-px bg-white/10" />

                    <div className="mt-5 flex items-center justify-between">
                      <span className="text-sm text-white/40">
                        Quality
                      </span>

                      <span className="text-sm text-white/40">
                        Simplicity
                      </span>

                      <span className="text-sm text-white/40">
                        Trust
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating card */}
              <div className="absolute -bottom-6 -left-5 rounded-2xl border border-gray-100 bg-white p-4 shadow-xl lg:-left-8">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-100 text-violet-600">
                    <ShieldCheck size={22} />
                  </div>

                  <div>
                    <p className="text-sm font-semibold text-gray-900">
                      Shop with confidence
                    </p>

                    <p className="mt-0.5 text-xs text-gray-400">
                      Quality comes first
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="border-y border-gray-100 bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 md:grid-cols-4">
          <div className="border-b border-gray-100 p-8 text-center md:border-b-0 md:border-r">
            <p className="text-3xl font-bold text-gray-950">
              100+
            </p>

            <p className="mt-2 text-sm text-gray-500">
              Products
            </p>
          </div>

          <div className="border-b border-gray-100 p-8 text-center md:border-b-0 md:border-r">
            <p className="text-3xl font-bold text-gray-950">
              20+
            </p>

            <p className="mt-2 text-sm text-gray-500">
              Categories
            </p>
          </div>

          <div className="border-b border-gray-100 p-8 text-center md:border-b-0 md:border-r">
            <p className="text-3xl font-bold text-gray-950">
              24/7
            </p>

            <p className="mt-2 text-sm text-gray-500">
              Online Shopping
            </p>
          </div>

          <div className="p-8 text-center">
            <p className="text-3xl font-bold text-gray-950">
              100%
            </p>

            <p className="mt-2 text-sm text-gray-500">
              Customer Focus
            </p>
          </div>
        </div>
      </section>

      {/* STORY */}
      <section className="px-4 py-20 lg:px-8 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-violet-600">
                Our story
              </p>

              <h2 className="mt-3 text-4xl font-bold tracking-tight text-gray-950 md:text-5xl">
                Built around better shopping.
              </h2>
            </div>

            <div className="space-y-6 text-lg leading-8 text-gray-500">
              <p>
                We believe shopping for electronics shouldn't
                feel overwhelming. There are thousands of
                products, countless specifications, and endless
                choices.
              </p>

              <p>
                That's why we focus on creating a clean,
                straightforward experience where you can
                discover products, compare your options, and
                make your purchase with confidence.
              </p>

              <p>
                From the way products are organized to the
                experience of browsing categories, every part
                of the store is designed with simplicity in
                mind.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="bg-white px-4 py-20 lg:px-8 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-violet-600">
              Why choose us
            </p>

            <h2 className="mt-3 text-4xl font-bold tracking-tight text-gray-950 md:text-5xl">
              Everything starts with you.
            </h2>

            <p className="mt-4 text-lg leading-8 text-gray-500">
              We keep our priorities simple: quality products,
              an easy experience, and customers who feel
              confident about their choices.
            </p>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {/* QUALITY */}
            <div className="group rounded-[2rem] border border-gray-100 bg-[#faf9ff] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-violet-100 hover:shadow-xl hover:shadow-violet-100/50">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-100 text-violet-600 transition-transform group-hover:scale-110">
                <ShieldCheck size={25} />
              </div>

              <h3 className="mt-6 text-xl font-bold text-gray-950">
                Quality first
              </h3>

              <p className="mt-3 leading-7 text-gray-500">
                We focus on products that deliver reliability,
                value, and a great everyday experience.
              </p>

              <div className="mt-6 space-y-2">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Check
                    size={16}
                    className="text-violet-600"
                  />
                  Carefully selected products
                </div>

                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Check
                    size={16}
                    className="text-violet-600"
                  />
                  Focus on reliability
                </div>
              </div>
            </div>

            {/* SIMPLE */}
            <div className="group rounded-[2rem] border border-gray-100 bg-[#faf9ff] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-violet-100 hover:shadow-xl hover:shadow-violet-100/50">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-100 text-violet-600 transition-transform group-hover:scale-110">
                <Sparkles size={25} />
              </div>

              <h3 className="mt-6 text-xl font-bold text-gray-950">
                Simple experience
              </h3>

              <p className="mt-3 leading-7 text-gray-500">
                From discovering a product to finding the right
                category, everything is designed to stay simple.
              </p>

              <div className="mt-6 space-y-2">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Check
                    size={16}
                    className="text-violet-600"
                  />
                  Easy product discovery
                </div>

                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Check
                    size={16}
                    className="text-violet-600"
                  />
                  Clean and intuitive design
                </div>
              </div>
            </div>

            {/* DELIVERY */}
            <div className="group rounded-[2rem] border border-gray-100 bg-[#faf9ff] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-violet-100 hover:shadow-xl hover:shadow-violet-100/50">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-100 text-violet-600 transition-transform group-hover:scale-110">
                <Truck size={25} />
              </div>

              <h3 className="mt-6 text-xl font-bold text-gray-950">
                Customer focused
              </h3>

              <p className="mt-3 leading-7 text-gray-500">
                Every part of the store is built around making
                your shopping experience smoother and better.
              </p>

              <div className="mt-6 space-y-2">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Check
                    size={16}
                    className="text-violet-600"
                  />
                  Customer-first approach
                </div>

                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Check
                    size={16}
                    className="text-violet-600"
                  />
                  Designed for convenience
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 py-20 lg:px-8 lg:py-28">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-gray-950 px-8 py-16 text-center md:px-16">
          <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-violet-600/30 blur-3xl" />

          <div className="absolute -bottom-32 -right-20 h-80 w-80 rounded-full bg-purple-500/20 blur-3xl" />

          <div className="relative">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-violet-300">
              Ready to explore?
            </p>

            <h2 className="mx-auto mt-4 max-w-2xl text-4xl font-bold tracking-tight text-white md:text-5xl">
              Find something you'll love.
            </h2>

            <p className="mx-auto mt-5 max-w-xl text-lg leading-8 text-white/50">
              Explore our products and discover technology
              that fits your everyday life.
            </p>

            <Link
              href="/products"
              className="group mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 font-semibold text-gray-950 transition-all hover:-translate-y-0.5 hover:bg-violet-500 hover:text-white"
            >
              Start Shopping

              <ArrowRight
                size={18}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}