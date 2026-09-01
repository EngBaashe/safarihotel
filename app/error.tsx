"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AlertTriangle, RefreshCw, Home, Sparkles } from "lucide-react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error(error);
  }, [error]);

  return (
    <main className="bg-cream min-h-screen pt-20 font-sans selection:bg-gold selection:text-forest flex flex-col justify-between">
      
      {/* ================= ERROR HERO SECTION ================= */}
      <section className="relative bg-forest py-28 text-center overflow-hidden flex-1 flex items-center justify-center">
        {/* Dark Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-forest/80 to-forest z-10" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-gold/15 via-transparent to-transparent z-10" />

        <div className="relative z-20 max-w-2xl mx-auto px-6 py-12">
          
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-gold text-xs font-semibold tracking-[0.25em] uppercase mb-8">
            <Sparkles size={14} />
            <span>Unexpected Interruption</span>
          </div>

          {/* Icon */}
          <div className="w-16 h-16 rounded-full bg-gold/20 text-gold flex items-center justify-center mx-auto mb-6 border border-gold/30">
            <AlertTriangle size={32} />
          </div>

          {/* Heading */}
          <h1 className="text-3xl sm:text-5xl font-serif font-bold text-white tracking-tight mb-4">
            Something Went Wrong
          </h1>

          <p className="text-base sm:text-lg text-white/80 max-w-md mx-auto leading-relaxed mb-8">
            We encountered an unexpected glitch while loading this page. Please attempt to re-establish your connection or return to the main lodge.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => reset()}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-gold text-forest px-8 py-4 rounded-full font-bold text-xs uppercase tracking-widest hover:bg-white transition-all shadow-lg cursor-pointer"
            >
              <RefreshCw size={16} />
              <span>Try Again</span>
            </button>

            <Link
              href="/"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 text-white px-8 py-4 rounded-full font-bold text-xs uppercase tracking-widest hover:bg-white hover:text-forest transition-all"
            >
              <Home size={16} />
              <span>Return Home</span>
            </Link>
          </div>

        </div>
      </section>

    </main>
  );
}