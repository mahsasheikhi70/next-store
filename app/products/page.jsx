import { Suspense } from "react";
import ProductsContent from "./ProductsContent";

function ProductsLoading() {
  return (
    <main className="min-h-screen bg-[#faf9ff]">
      <div className="mx-auto w-full max-w-[1500px] px-4 py-8 sm:px-6 sm:py-10 lg:px-8 lg:py-14">
        {/* HEADER SKELETON */}
        <div className="mb-7 sm:mb-10">
          <div className="h-4 w-20 animate-pulse rounded bg-gray-200" />

          <div className="mt-3 h-10 w-64 animate-pulse rounded bg-gray-200 sm:h-12" />

          <div className="mt-3 h-5 w-full max-w-xl animate-pulse rounded bg-gray-100" />
        </div>

        {/* CATEGORY SKELETON */}
        <div className="mb-7 sm:mb-10">
          <div className="mb-4 h-6 w-40 animate-pulse rounded bg-gray-200" />

          <div className="flex gap-3 overflow-hidden sm:gap-4">
            {[1, 2, 3, 4, 5].map((item) => (
              <div
                key={item}
                className="h-36 w-[145px] min-w-[145px] animate-pulse rounded-2xl bg-gray-100 sm:h-40 sm:w-[150px] sm:min-w-[150px]"
              />
            ))}
          </div>
        </div>

        {/* TOOLBAR SKELETON */}
        <div className="mb-6 h-20 animate-pulse rounded-2xl bg-gray-100 sm:mb-8" />

        {/* PRODUCTS SKELETON */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
          {[1, 2, 3, 4].map((item) => (
            <div
              key={item}
              className="h-[330px] animate-pulse rounded-2xl bg-gray-100 sm:h-[420px] sm:rounded-[2rem]"
            />
          ))}
        </div>
      </div>
    </main>
  );
}

export default function ProductsPage() {
  return (
    <Suspense fallback={<ProductsLoading />}>
      <ProductsContent />
    </Suspense>
  );
}