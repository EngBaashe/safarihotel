import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2, Sparkles, Dumbbell } from "lucide-react";
import SectionHeading from "@/app/components/SectionHeading";

export default function SafariGymDetailPage() {
  return (
    <main className="bg-cream min-h-screen pt-20 font-sans selection:bg-gold selection:text-forest">
      {/* Hero */}
      <section className="relative h-[60vh] sm:h-[70vh] flex items-end overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&q=80')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent z-10" />
        <div className="relative z-20 max-w-7xl mx-auto px-6 pb-12 w-full">
          <div className="flex items-center gap-3 mb-4">
            <Link href="/services/fitness" className="inline-flex items-center gap-1 text-gold hover:text-white transition-colors text-sm">
              <ArrowLeft size={16} />
              <span>Back to Fitness & Swimming</span>
            </Link>
          </div>
          <h1 className="text-3xl sm:text-5xl font-serif font-bold text-white tracking-tight mb-3">Safari Gym</h1>
          <p className="text-white/80 text-sm sm:text-base max-w-2xl">
            A state-of-the-art fitness suite with Technogym equipment, free weights, and personal training sessions available on request.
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
                <img src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&q=80" alt="Safari Gym Main" className="w-full h-full object-cover" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="relative rounded-2xl overflow-hidden shadow-lg border border-gray-200 h-40 sm:h-52">
                  <img src="https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&w=800&q=80" alt="Gym Equipment" className="w-full h-full object-cover" />
                </div>
                <div className="relative rounded-2xl overflow-hidden shadow-lg border border-gray-200 h-40 sm:h-52">
                  <img src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=800&q=80" alt="Yoga Deck" className="w-full h-full object-cover" />
                </div>
              </div>
            </div>

            {/* Info */}
            <div>
              <SectionHeading
                eyebrow="Train & Elevate"
                title="Safari Gym Experience"
                subtitle="24/7 access, personal trainers, and a dedicated yoga & meditation deck."
                align="left"
              />

              <div className="prose prose-lg max-w-none text-charcoal/80 mb-8">
                <p>Our Safari Gym is a fully equipped fitness suite designed to keep you at your best during your stay. Featuring the latest Technogym equipment, free weights, and a dedicated yoga & meditation deck, you can maintain your wellness routine with ease. Our certified personal trainers are available on request for customized sessions, whether you’re a beginner or a seasoned athlete.</p>
              </div>

              <div className="bg-white p-6 sm:p-8 rounded-2xl border border-gray-200 shadow-sm mb-8">
                <h3 className="text-xl font-serif font-bold text-forest mb-4">Gym Features</h3>
                <ul className="grid sm:grid-cols-2 gap-3">
                  <li className="flex items-center gap-2 text-sm text-charcoal/80"><CheckCircle2 size={15} className="text-forest shrink-0" /> 24/7 access</li>
                  <li className="flex items-center gap-2 text-sm text-charcoal/80"><CheckCircle2 size={15} className="text-forest shrink-0" /> Personal trainers</li>
                  <li className="flex items-center gap-2 text-sm text-charcoal/80"><CheckCircle2 size={15} className="text-forest shrink-0" /> Yoga & meditation deck</li>
                  <li className="flex items-center gap-2 text-sm text-charcoal/80"><CheckCircle2 size={15} className="text-forest shrink-0" /> Technogym equipment</li>
                  <li className="flex items-center gap-2 text-sm text-charcoal/80"><CheckCircle2 size={15} className="text-forest shrink-0" /> Free weights area</li>
                  <li className="flex items-center gap-2 text-sm text-charcoal/80"><CheckCircle2 size={15} className="text-forest shrink-0" /> Cardio zone with savanna view</li>
                </ul>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/contact" className="inline-flex items-center justify-center gap-2 bg-forest text-white px-8 py-4 rounded-full font-bold text-sm hover:bg-charcoal transition-all shadow-lg">
                  <span>Get Now</span>
                  <ArrowRight size={16} />
                </Link>
                <Link href="/services/fitness" className="inline-flex items-center justify-center gap-2 bg-white text-forest border border-gray-200 px-8 py-4 rounded-full font-bold text-sm hover:bg-gold hover:border-gold transition-all">
                  <span>Back to Facilities</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
