import Link from "next/link";
import { Crown, ShieldCheck, ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import SectionHeading from "@/app/components/SectionHeading";

export default function VipSidePage() {
  return (
    <main className="bg-cream min-h-screen pt-20 font-sans selection:bg-gold selection:text-forest">
      <section className="relative bg-forest py-24 text-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-forest/80 to-forest z-10" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-gold/15 via-transparent to-transparent z-10" />
        <div className="relative z-20 max-w-4xl mx-auto px-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-gold text-xs font-semibold tracking-[0.25em] uppercase mb-6">
            <Sparkles size={14} />
            <span>Executive Privacy</span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-serif font-bold text-white tracking-tight mb-6">VIP Side</h1>
          <p className="text-base sm:text-lg text-white/80 max-w-2xl mx-auto leading-relaxed">
            30 Rooms Total: 2 luxury Suites and 28 Standard Rooms. Designed for dignitaries, celebrities, and executives seeking absolute privacy.
          </p>
        </div>
      </section>

      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            title="VIP Side Accommodations"
            subtitle="Panoramic savanna views, personalized 24/7 butler service, private infinity plunge pools, and direct helicopter pad access."
            align="center"
          />

          <div className="grid md:grid-cols-2 gap-8 mt-12">
            <div className="bg-white p-8 rounded-3xl border border-gray-200 shadow-sm hover:shadow-xl transition-all">
              <div className="w-14 h-14 rounded-2xl bg-gold/15 text-gold flex items-center justify-center mb-6">
                <Crown size={28} />
              </div>
              <h3 className="text-2xl font-serif font-bold text-forest mb-3">Presidential Suite</h3>
              <p className="text-charcoal/70 text-sm leading-relaxed mb-6">
                Our flagship suite offering 180° savanna vistas, a private infinity plunge pool, dedicated butler, and direct helicopter pad access.
              </p>
              <ul className="space-y-2 text-sm text-charcoal/80 border-t border-gray-100 pt-4 mb-6">
                <li className="flex items-center gap-2"><CheckCircle2 size={15} className="text-gold shrink-0" /> Private Balcony & Outdoor Bathing</li>
                <li className="flex items-center gap-2"><CheckCircle2 size={15} className="text-gold shrink-0" /> Exclusive VIP Lounge Access</li>
                <li className="flex items-center gap-2"><CheckCircle2 size={15} className="text-gold shrink-0" /> Dedicated Estate Concierge</li>
                <li className="flex items-center gap-2"><CheckCircle2 size={15} className="text-gold shrink-0" /> Panoramic Savanna Views</li>
              </ul>
              <Link href="/book" className="inline-flex items-center gap-2 bg-forest text-white px-6 py-3 rounded-full font-bold text-sm hover:bg-charcoal transition-colors">
                <span>Reserve Suite</span>
                <ArrowRight size={16} />
              </Link>
            </div>

            <div className="bg-white p-8 rounded-3xl border border-gray-200 shadow-sm hover:shadow-xl transition-all">
              <div className="w-14 h-14 rounded-2xl bg-forest/15 text-forest flex items-center justify-center mb-6">
                <ShieldCheck size={28} />
              </div>
              <h3 className="text-2xl font-serif font-bold text-forest mb-3">Executive Suite</h3>
              <p className="text-charcoal/70 text-sm leading-relaxed mb-6">
                Sophisticated comfort with refined teak interiors, a king-size canopy bed, and a secluded terrace overlooking the estate gardens.
              </p>
              <ul className="space-y-2 text-sm text-charcoal/80 border-t border-gray-100 pt-4 mb-6">
                <li className="flex items-center gap-2"><CheckCircle2 size={15} className="text-forest shrink-0" /> King-Size Canopy Bed</li>
                <li className="flex items-center gap-2"><CheckCircle2 size={15} className="text-forest shrink-0" /> Private Garden Terrace</li>
                <li className="flex items-center gap-2"><CheckCircle2 size={15} className="text-forest shrink-0" /> In-Room Dining Menu</li>
                <li className="flex items-center gap-2"><CheckCircle2 size={15} className="text-forest shrink-0" /> Marble En-Suite Bathroom</li>
              </ul>
              <Link href="/book" className="inline-flex items-center gap-2 bg-forest text-white px-6 py-3 rounded-full font-bold text-sm hover:bg-charcoal transition-colors">
                <span>Reserve Suite</span>
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>

          <div className="mt-16 bg-forest text-cream rounded-2xl p-8 border border-white/10 shadow-xl">
            <h3 className="text-2xl font-serif font-bold text-white mb-4">VIP Side Standard Rooms</h3>
            <p className="text-cream/80 mb-6">28 Standard Rooms featuring refined interiors, premium bedding, and modern amenities with garden or savanna views.</p>
            <div className="grid sm:grid-cols-3 gap-4 text-sm">
              <div className="bg-white/5 p-4 rounded-xl border border-white/10">
                <p className="font-bold text-gold mb-1">Garden View</p>
                <p className="text-cream/70">Teak furnishings, private balcony, rain shower</p>
              </div>
              <div className="bg-white/5 p-4 rounded-xl border border-white/10">
                <p className="font-bold text-gold mb-1">Savanna View</p>
                <p className="text-cream/70">Floor-to-ceiling windows, king-size bed, mini bar</p>
              </div>
              <div className="bg-white/5 p-4 rounded-xl border border-white/10">
                <p className="font-bold text-gold mb-1">Twin Room</p>
                <p className="text-cream/70">Twin beds, work desk, breakfast included</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
