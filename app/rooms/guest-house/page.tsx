import Link from "next/link";
import { Building2, ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import SectionHeading from "@/app/components/SectionHeading";

export default function GuestHousePage() {
  return (
    <main className="bg-cream min-h-screen pt-20 font-sans selection:bg-gold selection:text-forest">
      <section className="relative bg-forest py-24 text-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-forest/80 to-forest z-10" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-gold/15 via-transparent to-transparent z-10" />
        <div className="relative z-20 max-w-4xl mx-auto px-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-gold text-xs font-semibold tracking-[0.25em] uppercase mb-6">
            <Sparkles size={14} />
            <span>Botanical Sanctuary</span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-serif font-bold text-white tracking-tight mb-6">Guest House</h1>
          <p className="text-base sm:text-lg text-white/80 max-w-2xl mx-auto leading-relaxed">
            13 Rooms Total: 13 Standard Rooms (No Suites allocated). Intimate accommodations embedded within botanical gardens, offering seamless access to private nature trails and spa pavilions.
          </p>
        </div>
      </section>

      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            title="Guest House Rooms"
            subtitle="13 Standard Rooms providing cozy, intimate lodging perfect for solo travelers, couples, or small groups."
            align="center"
          />

          <div className="grid md:grid-cols-3 gap-8 mt-12">
            {[
              {
                icon: Building2,
                title: "Standard Single",
                description: "Compact and efficient room with a queen-size bed, work desk, and garden view.",
                highlights: ["Queen-size bed", "Work desk", "Garden view"]
              },
              {
                icon: Building2,
                title: "Standard Double",
                description: "Spacious room with two twin beds or a king-size option, ideal for two guests.",
                highlights: ["Twin or king bed", "Mini refrigerator", "En-suite bathroom"]
              },
              {
                icon: Building2,
                title: "Standard Triple",
                description: "Flexible layout accommodating three guests with extra bedding and storage.",
                highlights: ["Three beds", "Extra storage", "Shared lounge access"]
              },
            ].map((room, idx) => (
              <div key={idx} className="bg-white p-8 rounded-3xl border border-gray-200 shadow-sm hover:shadow-xl transition-all">
                <div className="w-14 h-14 rounded-2xl bg-palm/15 text-palm flex items-center justify-center mb-6">
                  <room.icon size={28} />
                </div>
                <h3 className="text-xl font-serif font-bold text-forest mb-3">{room.title}</h3>
                <p className="text-charcoal/70 text-sm leading-relaxed mb-6">{room.description}</p>
                <ul className="space-y-2 text-sm text-charcoal/80 border-t border-gray-100 pt-4 mb-6">
                  {room.highlights.map((h, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <CheckCircle2 size={15} className="text-gold shrink-0" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
                <Link href="/book" className="inline-flex items-center gap-2 bg-forest text-white px-6 py-3 rounded-full font-bold text-sm hover:bg-charcoal transition-colors">
                  <span>Book Room</span>
                  <ArrowRight size={16} />
                </Link>
              </div>
            ))}
          </div>

          <div className="mt-16 bg-forest text-cream rounded-2xl p-8 border border-white/10 shadow-xl">
            <h3 className="text-2xl font-serif font-bold text-white mb-4">Guest House Amenities</h3>
            <p className="text-cream/80 mb-6">All Guest House rooms include access to the following shared facilities:</p>
            <div className="grid sm:grid-cols-3 gap-4 text-sm">
              <div className="bg-white/5 p-4 rounded-xl border border-white/10">
                <p className="font-bold text-gold mb-1">Garden Courtyards</p>
                <p className="text-cream/70">Relax in lush, shared garden spaces</p>
              </div>
              <div className="bg-white/5 p-4 rounded-xl border border-white/10">
                <p className="font-bold text-gold mb-1">Nature Trail Access</p>
                <p className="text-cream/70">Direct entry to estate walking paths</p>
              </div>
              <div className="bg-white/5 p-4 rounded-xl border border-white/10">
                <p className="font-bold text-gold mb-1">Spa Pavilion</p>
                <p className="text-cream/70">Discounted access to wellness facilities</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
