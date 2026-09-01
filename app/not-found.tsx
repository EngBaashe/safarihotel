import Link from "next/link";
import { Compass, ArrowRight, Home, BedDouble, Calendar, Mail } from "lucide-react";

export default function NotFound() {
  return (
    <main className="bg-cream min-h-screen pt-20 font-sans selection:bg-gold selection:text-forest flex flex-col justify-between">
      
      {/* ================= 404 MAIN HERO SECTION ================= */}
      <section className="relative bg-forest py-28 text-center overflow-hidden flex-1 flex items-center justify-center">
        {/* Dark Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-forest/80 to-forest z-10" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-gold/15 via-transparent to-transparent z-10" />

        <div className="relative z-20 max-w-3xl mx-auto px-6 py-12">
          
          {/* Animated Compass Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-gold text-xs font-semibold tracking-[0.25em] uppercase mb-8">
            <Compass size={14} className="animate-spin-slow" />
            <span>404 — Off the Beaten Track</span>
          </div>

          {/* Large Error Code */}
          <h1 className="text-7xl sm:text-9xl font-serif font-bold text-gold tracking-widest mb-4 opacity-90 drop-shadow-md">
            404
          </h1>

          <h2 className="text-2xl sm:text-4xl font-serif font-bold text-white mb-6">
            You’ve Wandered Beyond the Lodge
          </h2>

          <p className="text-base sm:text-lg text-white/80 max-w-xl mx-auto leading-relaxed mb-10">
            The path or page you are looking for has been moved, renamed, or lies deep within unexplored wilderness. Let us guide you back to safety.
          </p>

          {/* Primary Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-gold text-forest px-8 py-4 rounded-full font-bold text-xs uppercase tracking-widest hover:bg-white transition-all shadow-lg"
            >
              <Home size={16} />
              <span>Return Home</span>
            </Link>

            <Link
              href="/book"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 text-white px-8 py-4 rounded-full font-bold text-xs uppercase tracking-widest hover:bg-white hover:text-forest transition-all"
            >
              <BedDouble size={16} />
              <span>Reserve a Suite</span>
            </Link>
          </div>

        </div>
      </section>

      {/* ================= QUICK NAVIGATION LINKS ================= */}
      <section className="py-16 bg-white border-t border-gray-200/60">
        <div className="max-w-5xl mx-auto px-6">
          <p className="text-center text-xs font-bold text-forest uppercase tracking-[0.25em] mb-8">
            Popular Destinations
          </p>

          <div className="grid sm:grid-cols-3 gap-6">
            <Link
              href="/services"
              className="group p-6 rounded-2xl bg-cream/60 border border-gray-200/80 hover:border-gold hover:shadow-md transition-all flex items-center justify-between"
            >
              <div>
                <h3 className="font-serif font-bold text-forest text-lg group-hover:text-gold transition-colors">
                  Services & Amenities
                </h3>
                <p className="text-xs text-charcoal/60 mt-1">Spa, dining & safari tours</p>
              </div>
              <ArrowRight size={18} className="text-forest group-hover:text-gold group-hover:translate-x-1 transition-all" />
            </Link>

            <Link
              href="/events"
              className="group p-6 rounded-2xl bg-cream/60 border border-gray-200/80 hover:border-gold hover:shadow-md transition-all flex items-center justify-between"
            >
              <div>
                <h3 className="font-serif font-bold text-forest text-lg group-hover:text-gold transition-colors">
                  Events & Gatherings
                </h3>
                <p className="text-xs text-charcoal/60 mt-1">Bush galas & weddings</p>
              </div>
              <ArrowRight size={18} className="text-forest group-hover:text-gold group-hover:translate-x-1 transition-all" />
            </Link>

            <Link
              href="/contact"
              className="group p-6 rounded-2xl bg-cream/60 border border-gray-200/80 hover:border-gold hover:shadow-md transition-all flex items-center justify-between"
            >
              <div>
                <h3 className="font-serif font-bold text-forest text-lg group-hover:text-gold transition-colors">
                  Contact Concierge
                </h3>
                <p className="text-xs text-charcoal/60 mt-1">Personalized assistance</p>
              </div>
              <ArrowRight size={18} className="text-forest group-hover:text-gold group-hover:translate-x-1 transition-all" />
            </Link>
          </div>
        </div>
      </section>

    </main>
  );
}