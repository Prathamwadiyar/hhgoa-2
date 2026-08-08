'use client';

import Link from 'next/link';
import ImageIdGenerator from '@/components/ImageIdGenerator';

export default function CreatePage() {
  return (
    <div className="min-h-screen bg-[#fffbe8] text-black selection:bg-hh-pink selection:text-hh-yellow flex flex-col font-mono">
      {/* Navigation Header */}
      <header className="border-b border-black w-full sticky top-0 bg-[#fffbe8]/95 backdrop-blur-md z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link
            href="/"
            className="flex items-center space-x-3 group font-bold tracking-wider text-xs uppercase hover:text-hh-pink transition-colors"
          >
            <span className="text-base group-hover:-translate-x-1 transition-transform inline-block">←</span>
            <span>BACK TO HH GOA 2026</span>
          </Link>

          <div className="flex items-center space-x-4">
            <span className="font-bold tracking-[0.2em] text-sm text-hh-green">
              IMAGE ID CREATOR
            </span>
          </div>

          <Link
            href="/"
            className="text-xs font-mono text-neutral-500 hover:text-black hidden sm:inline-block uppercase tracking-wider"
          >
            hhgoa.com
          </Link>
        </div>
      </header>

      {/* Main Generator Component */}
      <main className="flex-grow py-8">
        <ImageIdGenerator />
      </main>

      {/* Footer */}
      <footer className="border-t border-black bg-black text-white py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-neutral-400 font-mono">
            HH GOA 2026 IDENTITY CREATOR · OFFICIAL DIGITAL ACTIVATION
          </p>
          <Link
            href="/"
            className="text-xs text-hh-yellow font-bold uppercase tracking-wider hover:underline"
          >
            RETURN TO LANDING PAGE
          </Link>
        </div>
      </footer>
    </div>
  );
}
