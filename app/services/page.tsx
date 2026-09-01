import Link from "next/link";
import { 
  Utensils, 
  Waves, 
  Dumbbell, 
  Heart, 
  ArrowRight,
  CheckCircle2,
  Sparkles,
  Crown,
  Building2,
  BedDouble
} from "lucide-react";
import SectionHeading from "@/app/components/SectionHeading";

const SERVICES = [
  {
    icon: Utensils,
    title: "Fine Dining",
    description: "Savor exquisite local and international cuisine prepared by award-winning chefs using the freshest organic ingredients.",
    actionText: "View Menu",
    href: "/services/dining",
    accentColor: "bg-gold/15 text-gold group-hover:bg-gold group-hover:text-forest",
    highlights: ["Safari Mandi", "Bush BBQ Grill", "Fine Dining Tasting Menu", "Maasai Traditional Cuisine", "Safari Breakfast", "Private Dining"]
  },
  {
    icon: Waves,
    title: "Swimming Pool",
    description: "A stunning rim-flow swimming pool overlooking the savanna, with a dedicated children's pool and poolside service.",
    actionText: "View Pool",
    href: "/services/fitness/swimming-pool",
    accentColor: "bg-gold/15 text-gold group-hover:bg-gold group-hover:text-forest",
    highlights: ["Panoramic savanna views", "Poolside bar & loungers", "Heated water year-round", "Dedicated children's pool"]
  },
  {
    icon: Dumbbell,
    title: "Safari Gym",
    description: "A state-of-the-art fitness suite with Technogym equipment, free weights, and personal training sessions available on request.",
    actionText: "View Gym",
    href: "/services/fitness/safari-gym",
    accentColor: "bg-forest/15 text-forest group-hover:bg-forest group-hover:text-gold",
    highlights: ["24/7 access", "Personal trainers", "Yoga & meditation deck", "Technogym equipment"]
  },
  {
    icon: Heart,
    title: "Weddings",
    description: "Say \"I do\" against the backdrop of the African wilderness. Our dedicated wedding planners create unforgettable celebrations.",
    actionText: "View Halls",
    href: "/services/weddings",
    accentColor: "bg-gold/15 text-gold group-hover:bg-gold group-hover:text-forest",
    highlights: ["The Grand Savanna Lawn", "The Boma Sunset Lounge", "Up to 200 guests", "Bespoke planning"]
  },
];

export default function ServicesPage() {
  return (
    <main className="bg-cream min-h-screen pt-20 font-sans selection:bg-gold selection:text-forest">

      {/* ================= HERO SECTION ================= */}
      <section className="relative bg-forest py-24 text-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-forest/80 to-forest z-10" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-gold/15 via-transparent to-transparent z-10" />

        <div className="relative z-20 max-w-4xl mx-auto px-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-gold text-xs font-semibold tracking-[0.25em] uppercase mb-6">
            <Sparkles size={14} />
            <span>Estate Offerings</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-serif font-bold text-white tracking-tight mb-6">
            Our Services
          </h1>

          <p className="text-base sm:text-lg text-white/80 max-w-2xl mx-auto leading-relaxed">
            Experience world-class dining, wellness, and event services at Safari Hotel Hargeisa.
          </p>
        </div>
      </section>

      {/* ================= MAIN SERVICES GRID ================= */}
      <section className="py-24 relative">
        <div className="max-w-7xl mx-auto px-6 space-y-16">
          
          <SectionHeading 
            title="What We Offer" 
            subtitle="From fine dining to unforgettable weddings, we provide exceptional experiences."
            align="center"
          />

          <div className="grid md:grid-cols-2 gap-8">
            {SERVICES.map((service, index) => {
              const IconComponent = service.icon;
              return (
                <div 
                  key={index}
                  className="group bg-white p-8 rounded-3xl border border-gray-200/80 shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    {/* Icon Container */}
                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-all duration-300 ${service.accentColor}`}>
                      <IconComponent className="w-7 h-7" />
                    </div>

                    {/* Title & Description */}
                    <h3 className="text-xl font-serif font-bold text-forest mb-3">
                      {service.title}
                    </h3>
                    
                    <p className="text-charcoal/70 text-sm leading-relaxed mb-6">
                      {service.description}
                    </p>

                    {/* Feature Bullets */}
                    <ul className="space-y-2 border-t border-gray-100 pt-4 mb-8">
                      {service.highlights.map((item, idx) => (
                        <li key={idx} className="flex items-center gap-2 text-xs text-charcoal/70">
                          <CheckCircle2 size={14} className="text-gold shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* CTA Link */}
                  <Link 
                    href={service.href} 
                    className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-forest hover:text-gold transition-colors pt-2"
                  >
                    <span>{service.actionText}</span>
                    <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= ACCOMMODATIONS OVERVIEW ================= */}
      <section className="py-24 bg-white border-y border-gray-200/60">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            eyebrow="Accommodations"
            title="Our Rooms & Wings"
            subtitle="72 rooms across three distinctive wings, offering 3 luxury suites and 69 standard rooms."
            align="center"
          />

          <div className="grid md:grid-cols-3 gap-8 mt-12">
            <div className="bg-cream/40 p-8 rounded-3xl border border-gray-200/80 text-center">
              <div className="w-16 h-16 rounded-full bg-gold/15 text-gold flex items-center justify-center mx-auto mb-4">
                <Crown size={28} />
              </div>
              <h3 className="text-xl font-serif font-bold text-forest mb-2">VIP Side</h3>
              <p className="text-4xl font-extrabold text-forest font-serif mb-2">30</p>
              <p className="text-sm text-charcoal/70 mb-4">Rooms Total</p>
              <p className="text-xs text-gold font-semibold">2 luxury Suites | 28 Standard Rooms</p>
            </div>

            <div className="bg-cream/40 p-8 rounded-3xl border border-gray-200/80 text-center">
              <div className="w-16 h-16 rounded-full bg-palm/15 text-palm flex items-center justify-center mx-auto mb-4">
                <Building2 size={28} />
              </div>
              <h3 className="text-xl font-serif font-bold text-forest mb-2">Guest House</h3>
              <p className="text-4xl font-extrabold text-forest font-serif mb-2">13</p>
              <p className="text-sm text-charcoal/70 mb-4">Rooms Total</p>
              <p className="text-xs text-palm font-semibold">13 Standard Rooms (No Suites)</p>
            </div>

            <div className="bg-cream/40 p-8 rounded-3xl border border-gray-200/80 text-center">
              <div className="w-16 h-16 rounded-full bg-forest/15 text-forest flex items-center justify-center mx-auto mb-4">
                <BedDouble size={28} />
              </div>
              <h3 className="text-xl font-serif font-bold text-forest mb-2">Old Side</h3>
              <p className="text-4xl font-extrabold text-forest font-serif mb-2">29</p>
              <p className="text-sm text-charcoal/70 mb-4">Rooms Total</p>
              <p className="text-xs text-forest font-semibold">1 premium Suite | 28 Standard Rooms</p>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-forest/5 p-6 rounded-2xl border border-forest/10 text-center">
              <p className="text-3xl font-bold text-forest mb-1">72</p>
              <p className="text-xs text-charcoal/70 uppercase tracking-wider">Total Rooms</p>
            </div>
            <div className="bg-gold/10 p-6 rounded-2xl border border-gold/20 text-center">
              <p className="text-3xl font-bold text-gold mb-1">3</p>
              <p className="text-xs text-charcoal/70 uppercase tracking-wider">Luxury Suites</p>
            </div>
            <div className="bg-palm/10 p-6 rounded-2xl border border-palm/20 text-center">
              <p className="text-3xl font-bold text-palm mb-1">69</p>
              <p className="text-xs text-charcoal/70 uppercase tracking-wider">Standard Rooms</p>
            </div>
            <div className="bg-forest/5 p-6 rounded-2xl border border-forest/10 text-center">
              <p className="text-3xl font-bold text-forest mb-1">24/7</p>
              <p className="text-xs text-charcoal/70 uppercase tracking-wider">Concierge</p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= CUSTOM SERVICES CTA ================= */}
      <section className="py-20 bg-gold text-forest relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-6 text-center space-y-6 relative z-10">
          <span className="text-xs font-bold tracking-[0.25em] uppercase px-4 py-1.5 rounded-full bg-forest/10 border border-forest/10 inline-block">
            Tailored Experiences
          </span>

          <h2 className="text-3xl sm:text-5xl font-serif font-bold tracking-tight">
            Need a Customized Itinerary or Service?
          </h2>

          <p className="text-base sm:text-lg text-forest/80 max-w-2xl mx-auto leading-relaxed">
            Our private concierge team is available to tailor bespoke experiences to your exact specifications.
          </p>

          <div className="pt-4">
            <Link 
              href="/contact" 
              className="inline-flex items-center gap-2 bg-forest text-gold px-8 py-4 rounded-full font-bold text-xs uppercase tracking-widest hover:bg-white hover:text-forest transition-all shadow-lg"
            >
              <span>Contact Concierge</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

    </main>
  );
}
