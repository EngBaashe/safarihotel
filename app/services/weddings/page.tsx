import Link from "next/link";
import { ArrowRight, CheckCircle2, Sparkles, Users } from "lucide-react";
import SectionHeading from "@/app/components/SectionHeading";

const WEDDING_HALLS = [
  {
    id: "grand-savanna-lawn",
    title: "The Grand Savanna Lawn",
    capacity: "Up to 200 Guests",
    type: "Outdoor Ceremony & Gala",
    image: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1200&q=80",
    description: "Sweeping manicured lawns opening into unobstructed views of the savanna. Ideal for grand wedding celebrations and outdoor banquets.",
    features: ["Panoramic sunset backdrop", "Flexible marquee setups", "Private bar & staging area"],
  },
  {
    id: "boma-sunset-lounge",
    title: "The Boma Sunset Lounge",
    capacity: "Up to 75 Guests",
    type: "Open-Air Terrace",
    image: "https://images.unsplash.com/photo-1478146059778-26028b07395a?auto=format&fit=crop&w=1200&q=80",
    description: "An elevated timber deck surrounding a central fire pit, perfect for cocktail receptions, intimate family gatherings, and sunset ceremonies.",
    features: ["Central open fire pit", "Built-in lounge seating", "Ambient evening lighting"],
  },
];

export default function WeddingsPage() {
  return (
    <main className="bg-cream min-h-screen pt-20 font-sans selection:bg-gold selection:text-forest">
      <section className="relative bg-forest py-24 text-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-forest/80 to-forest z-10" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-gold/15 via-transparent to-transparent z-10" />
        <div className="relative z-20 max-w-4xl mx-auto px-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-gold text-xs font-semibold tracking-[0.25em] uppercase mb-6">
            <Sparkles size={14} />
            <span>Celebrate Love</span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-serif font-bold text-white tracking-tight mb-6">Weddings</h1>
          <p className="text-base sm:text-lg text-white/80 max-w-2xl mx-auto leading-relaxed">
            Say "I do" against the backdrop of the African wilderness. Our dedicated wedding planners create unforgettable celebrations.
          </p>
        </div>
      </section>

      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            title="Wedding Halls"
            subtitle="Discover our extraordinary indoor and outdoor settings tailored for weddings and celebrations."
            align="center"
          />

          <div className="grid md:grid-cols-2 gap-8 mt-12">
            {WEDDING_HALLS.map((hall) => (
              <div key={hall.id} className="group bg-white rounded-3xl border border-gray-200 shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col overflow-hidden">
                <Link href={`/services/weddings/${hall.id}`} className="block relative h-64 sm:h-72 overflow-hidden">
                  <img
                    src={hall.image}
                    alt={hall.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <div className="absolute top-3 left-3">
                    <span className="px-2.5 py-1 rounded-full bg-white/90 text-forest text-[10px] font-bold tracking-widest uppercase">
                      {hall.type}
                    </span>
                  </div>
                  <div className="absolute top-3 right-3">
                    <span className="px-2.5 py-1 rounded-full bg-gold text-forest text-[10px] font-bold tracking-widest uppercase">
                      {hall.capacity}
                    </span>
                  </div>
                </Link>

                <div className="p-6 flex flex-col flex-1">
                  <Link href={`/services/weddings/${hall.id}`} className="block mb-2">
                    <h3 className="text-xl font-serif font-bold text-forest group-hover:text-gold transition-colors">{hall.title}</h3>
                  </Link>
                  <p className="text-charcoal/70 text-sm leading-relaxed mb-4 flex-1">{hall.description}</p>
                  <ul className="space-y-2 text-sm text-charcoal/80 border-t border-gray-100 pt-4 mb-6">
                    {hall.features.map((h, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <CheckCircle2 size={15} className="text-gold shrink-0" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                  <Link href="/contact" className="inline-flex items-center gap-2 bg-forest text-white px-6 py-3 rounded-full font-bold text-sm hover:bg-charcoal transition-colors">
                    <span>Get Now</span>
                    <ArrowRight size={16} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
