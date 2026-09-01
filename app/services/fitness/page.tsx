import Link from "next/link";
import { Waves, Dumbbell, ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import SectionHeading from "@/app/components/SectionHeading";

export default function FitnessPage() {
  return (
    <main className="bg-cream min-h-screen pt-20 font-sans selection:bg-gold selection:text-forest">
      <section className="relative bg-forest py-24 text-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-forest/80 to-forest z-10" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-gold/15 via-transparent to-transparent z-10" />
        <div className="relative z-20 max-w-4xl mx-auto px-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-gold text-xs font-semibold tracking-[0.25em] uppercase mb-6">
            <Sparkles size={14} />
            <span>Active Wellness</span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-serif font-bold text-white tracking-tight mb-6">Fitness & Swimming</h1>
          <p className="text-base sm:text-lg text-white/80 max-w-2xl mx-auto leading-relaxed">
            Stay active in our swimming pool and fully equipped gym, or join a sunrise yoga session overlooking the savanna.
          </p>
        </div>
      </section>

      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            title="Pool & Fitness Facilities"
            subtitle="World-class amenities designed to refresh your body and mind."
            align="center"
          />

          <div className="grid md:grid-cols-2 gap-8 mt-12">
            <Link href="/services/fitness/swimming-pool" className="group bg-white rounded-3xl border border-gray-200 shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col overflow-hidden">
              <div className="relative h-64 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1200&q=80"
                  alt="Swimming Pool"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4">
                  <span className="px-3 py-1 rounded-full bg-white/90 text-forest text-[10px] font-bold tracking-widest uppercase">
                    Swimming Pool
                  </span>
                </div>
              </div>
              <div className="p-6 flex flex-col flex-1">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-gold/15 text-gold flex items-center justify-center">
                    <Waves size={22} />
                  </div>
                  <h3 className="text-xl font-serif font-bold text-forest">Swimming Pool</h3>
                </div>
                <p className="text-charcoal/70 text-sm leading-relaxed mb-4 flex-1">
                  A stunning rim-flow pool overlooking the savanna, with a dedicated children’s pool and poolside service.
                </p>
                <ul className="space-y-2 text-sm text-charcoal/80 border-t border-gray-100 pt-4 mb-6">
                  <li className="flex items-center gap-2"><CheckCircle2 size={15} className="text-gold shrink-0" /> Panoramic savanna views</li>
                  <li className="flex items-center gap-2"><CheckCircle2 size={15} className="text-gold shrink-0" /> Poolside bar & loungers</li>
                  <li className="flex items-center gap-2"><CheckCircle2 size={15} className="text-gold shrink-0" /> Heated water year-round</li>
                </ul>
                <span className="inline-flex items-center gap-2 bg-forest text-white px-6 py-3 rounded-full font-bold text-sm">
                  <span>Get Now</span>
                  <ArrowRight size={16} />
                </span>
              </div>
            </Link>

            <Link href="/services/fitness/safari-gym" className="group bg-white rounded-3xl border border-gray-200 shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col overflow-hidden">
              <div className="relative h-64 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&q=80"
                  alt="Safari Gym"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4">
                  <span className="px-3 py-1 rounded-full bg-white/90 text-forest text-[10px] font-bold tracking-widest uppercase">
                    Safari Gym
                  </span>
                </div>
              </div>
              <div className="p-6 flex flex-col flex-1">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-forest/15 text-forest flex items-center justify-center">
                    <Dumbbell size={22} />
                  </div>
                  <h3 className="text-xl font-serif font-bold text-forest">Safari Gym</h3>
                </div>
                <p className="text-charcoal/70 text-sm leading-relaxed mb-4 flex-1">
                  A state-of-the-art gym with Technogym equipment, free weights, and personal training sessions available on request.
                </p>
                <ul className="space-y-2 text-sm text-charcoal/80 border-t border-gray-100 pt-4 mb-6">
                  <li className="flex items-center gap-2"><CheckCircle2 size={15} className="text-forest shrink-0" /> 24/7 access</li>
                  <li className="flex items-center gap-2"><CheckCircle2 size={15} className="text-forest shrink-0" /> Personal trainers</li>
                  <li className="flex items-center gap-2"><CheckCircle2 size={15} className="text-forest shrink-0" /> Yoga & meditation deck</li>
                </ul>
                <span className="inline-flex items-center gap-2 bg-forest text-white px-6 py-3 rounded-full font-bold text-sm">
                  <span>Get Now</span>
                  <ArrowRight size={16} />
                </span>
              </div>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
