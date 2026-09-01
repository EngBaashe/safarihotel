import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2, Sparkles, Users } from "lucide-react";
import SectionHeading from "@/app/components/SectionHeading";

export default function GrandSavannaLawnPage() {
  return (
    <main className="bg-cream min-h-screen pt-20 font-sans selection:bg-gold selection:text-forest">
      {/* Hero */}
      <section className="relative h-[60vh] sm:h-[70vh] flex items-end overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1200&q=80')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent z-10" />
        <div className="relative z-20 max-w-7xl mx-auto px-6 pb-12 w-full">
          <div className="flex items-center gap-3 mb-4">
            <Link href="/services/weddings" className="inline-flex items-center gap-1 text-gold hover:text-white transition-colors text-sm">
              <ArrowLeft size={16} />
              <span>Back to Weddings</span>
            </Link>
          </div>
          <h1 className="text-3xl sm:text-5xl font-serif font-bold text-white tracking-tight mb-3">The Grand Savanna Lawn</h1>
          <p className="text-white/80 text-sm sm:text-base max-w-2xl">
            Sweeping manicured lawns opening into unobstructed views of the savanna. Ideal for grand wedding celebrations and outdoor banquets.
          </p>
        </div>
      </section>

      {/* Details */}
      <section className="py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Images */}
            <div className="space-y-6">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-gray-200 h-80 sm:h-96">
                <img src="https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1200&q=80" alt="Grand Savanna Lawn Main" className="w-full h-full object-cover" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="relative rounded-2xl overflow-hidden shadow-lg border border-gray-200 h-40 sm:h-52">
                  <img src="https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=800&q=80" alt="Wedding Setup" className="w-full h-full object-cover" />
                </div>
                <div className="relative rounded-2xl overflow-hidden shadow-lg border border-gray-200 h-40 sm:h-52">
                  <img src="https://images.unsplash.com/photo-1529636798458-92182e662485?auto=format&fit=crop&w=800&q=80" alt="Reception" className="w-full h-full object-cover" />
                </div>
              </div>
            </div>

            {/* Info */}
            <div>
              <SectionHeading
                eyebrow="Grand Celebrations"
                title="The Grand Savanna Lawn"
                subtitle="Up to 200 guests • Outdoor Ceremony & Gala"
                align="left"
              />

              <div className="prose prose-lg max-w-none text-charcoal/80 mb-8">
                <p>Exchange vows on our iconic Grand Savanna Lawn, where endless horizons and golden sunsets create the perfect backdrop for your once-in-a-lifetime celebration. This expansive outdoor venue accommodates up to 200 guests and can be customized with elegant marquees, floral arches, and bespoke lighting to create your dream wedding atmosphere.</p>
              </div>

              <div className="bg-white p-6 sm:p-8 rounded-2xl border border-gray-200 shadow-sm mb-8">
                <h3 className="text-xl font-serif font-bold text-forest mb-4">Venue Features</h3>
                <ul className="grid sm:grid-cols-2 gap-3">
                  <li className="flex items-center gap-2 text-sm text-charcoal/80"><CheckCircle2 size={15} className="text-gold shrink-0" /> Panoramic sunset backdrop</li>
                  <li className="flex items-center gap-2 text-sm text-charcoal/80"><CheckCircle2 size={15} className="text-gold shrink-0" /> Flexible marquee setups</li>
                  <li className="flex items-center gap-2 text-sm text-charcoal/80"><CheckCircle2 size={15} className="text-gold shrink-0" /> Private bar & staging area</li>
                  <li className="flex items-center gap-2 text-sm text-charcoal/80"><CheckCircle2 size={15} className="text-gold shrink-0" /> Up to 200 guests</li>
                  <li className="flex items-center gap-2 text-sm text-charcoal/80"><CheckCircle2 size={15} className="text-gold shrink-0" /> Custom decor & florals</li>
                  <li className="flex items-center gap-2 text-sm text-charcoal/80"><CheckCircle2 size={15} className="text-gold shrink-0" /> Dedicated event coordinator</li>
                </ul>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/contact" className="inline-flex items-center justify-center gap-2 bg-forest text-white px-8 py-4 rounded-full font-bold text-sm hover:bg-charcoal transition-all shadow-lg">
                  <span>Get Now</span>
                  <ArrowRight size={16} />
                </Link>
                <Link href="/services/weddings" className="inline-flex items-center justify-center gap-2 bg-white text-forest border border-gray-200 px-8 py-4 rounded-full font-bold text-sm hover:bg-gold hover:border-gold transition-all">
                  <span>Back to Halls</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
