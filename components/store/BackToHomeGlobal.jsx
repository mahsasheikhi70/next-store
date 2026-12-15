'use client';

import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function BackToHomeGlobal() {
  const pathname = usePathname();

  if (pathname.startsWith('/admin')) {
    return null;
  }

  if (pathname === '/') {
    return null;
  }

  return (
    <div className="border-b bg-[#faf9ff] px-4 py-3 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2 text-sm font-semibold text-gray-700 shadow-sm transition hover:border-violet-200 hover:text-violet-600"
        >
          <ArrowLeft size={17} />
          Back to Home
        </Link>
      </div>
    </div>
  );
}