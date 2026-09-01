import Image from "next/image";
import Link from "next/link";
import { 
  Leaf, 
  ShieldCheck, 
  HeartHandshake, 
  ArrowRight, 
  Sparkles, 
  Crown, 
  Building2, 
  BedDouble, 
  Award, 
  Globe 
} from "lucide-react";
import SectionHeading from "@/app/components/SectionHeading"; // Adjust import path as needed

export default function AboutPage() {
  return (
    <main className="bg-cream min-h-screen pt-20 font-sans selection:bg-gold selection:text-forest">
      
      {/* ================= HERO SECTION ================= */}
      <section className="relative bg-forest py-24 text-center overflow-hidden">
        {/* Ambient Dark Gradient & Light Rays */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-forest/80 to-forest z-10" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-gold/15 via-transparent to-transparent z-10" />

        <div className="relative z-20 max-w-4xl mx-auto px-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-gold text-xs font-semibold tracking-[0.25em] uppercase mb-6">
            <Sparkles size={14} />
            <span>Our Heritage & Vision</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-serif font-bold text-white tracking-tight mb-6">
            A Sanctuary of Serenity and Adventure
          </h1>

          <p className="text-lg text-cream/80 max-w-2xl mx-auto font-light leading-relaxed">
            Nestled in the heart of Hargeisa, Safari Hotel offers an unmatched synthesis of 5-star luxury and city comfort.
          </p>
        </div>
      </section>

      {/* ================= OUR STORY & METRICS ================= */}
      <section className="py-24 relative">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
          
          <div className="space-y-6">
            <SectionHeading 
              eyebrow="Est. 2014"
              title="Where Nature Meets Uncompromising Luxury" 
              subtitle="For over a decade, we have welcomed global travelers and discerning guests to our 72-room sanctuary across three distinct wings."
              align="left"
            />
            
            <p className="text-charcoal/70 leading-relaxed text-base font-normal">
               Conceived as an eco-luxury haven, our estate balances architectural grandeur with deep environmental reverence. From the executive VIP Side featuring private plunge pools to the peaceful Guest House and vintage Old Side, each key is crafted for optimal comfort.
            </p>

            {/* Inventory Metrics Dashboard */}
            <div className="grid grid-cols-3 gap-4 pt-4 mb-6">
              <div className="p-5 bg-white rounded-2xl border border-gray-200/80 shadow-sm text-center">
                <p className="text-4xl font-serif font-extrabold text-palm">72</p>
                <p className="text-xs font-bold uppercase tracking-wider text-charcoal/60 mt-1">Total Keys</p>
              </div>

              <div className="p-5 bg-white rounded-2xl border border-gray-200/80 shadow-sm text-center">
                <p className="text-4xl font-serif font-extrabold text-gold">3</p>
                <p className="text-xs font-bold uppercase tracking-wider text-charcoal/60 mt-1">Luxury Suites</p>
              </div>

              <div className="p-5 bg-white rounded-2xl border border-gray-200/80 shadow-sm text-center">
                <p className="text-4xl font-serif font-extrabold text-forest">69</p>
                <p className="text-xs font-bold uppercase tracking-wider text-charcoal/60 mt-1">Standard Keys</p>
              </div>
            </div>

            <div className="pt-2">
              <Link 
                href="/services" 
                className="inline-flex items-center gap-2 bg-forest text-gold px-8 py-4 rounded-full font-bold text-sm hover:bg-gold hover:text-forest transition-all duration-300 shadow-lg"
              >
                <span>Discover Estate Amenities</span>
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
          
          {/* Visual Showcase Card */}
          <div className="relative">
            <div className="relative h-[480px] w-full rounded-3xl overflow-hidden shadow-2xl border border-gray-200 group">
              <Image 
                src="/images/Safari1.jpg"
                alt="Safari Hotel Resort Grounds"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-1000"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest/80 via-transparent to-transparent" />
              
              <div className="absolute bottom-8 left-8 right-8 text-white">
                <span className="text-xs font-bold uppercase tracking-widest text-gold block mb-1">Estate Grounds</span>
                <p className="text-xl font-serif font-bold">100+ Acres of Private Conservation Area</p>
              </div>
            </div>

            {/* Accent Floating Badge */}
            <div className="absolute -top-6 -right-6 bg-white p-4 rounded-2xl shadow-xl border border-gray-100 hidden sm:flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gold/20 text-gold flex items-center justify-center">
                <Award size={22} />
              </div>
              <div>
                <p className="text-xs font-bold text-forest uppercase tracking-wider">Top Wilderness Resort</p>
                <p className="text-xs text-charcoal/60">Global Luxury Hotel Awards</p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ================= ESTATE WINGS BREAKDOWN ================= */}
      <section className="py-24 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-6">
          
          <SectionHeading 
            eyebrow="Architectural Distribution"
            title="Explore Our Three Wings" 
            subtitle="Each wing reflects a distinct atmosphere tailored to privacy, relaxation, or rich history."
            align="center"
          />
          
          <div className="grid md:grid-cols-3 gap-8 mt-12">
            
            {/* VIP Side */}
            <div className="bg-cream/40 p-8 rounded-3xl border border-gray-200/80 hover:border-gold/50 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between">
              <div>
                <div className="w-14 h-14 rounded-2xl bg-gold/15 text-gold flex items-center justify-center mb-6">
                  <Crown size={28} />
                </div>
                
                <span className="text-xs font-bold tracking-widest text-gold uppercase">Highest Spec</span>
                <h3 className="text-2xl font-serif font-bold text-forest mt-1 mb-3">VIP Side</h3>
                <p className="text-charcoal/70 text-sm leading-relaxed mb-6">
                  Designed for dignitaries, celebrities, and executives seeking absolute privacy and uninterrupted view corridors.
                </p>

                <ul className="space-y-3 text-sm text-charcoal/80 border-t border-gray-200/60 pt-6">
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-gold" />
                    <strong>2 luxury Suites</strong>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-gold" />
                    <span>28 Standard Rooms</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-gold" />
                    <span>Private Balconies & 24/7 Butler</span>
                  </li>
                </ul>
              </div>

              <div className="mt-8 pt-4">
                <span className="text-xs font-bold text-forest uppercase tracking-wider">Capacity: 30 Rooms Total</span>
              </div>
            </div>

            {/* Guest House */}
            <div className="bg-cream/40 p-8 rounded-3xl border border-gray-200/80 hover:border-gold/50 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between">
              <div>
                <div className="w-14 h-14 rounded-2xl bg-palm/15 text-palm flex items-center justify-center mb-6">
                  <Building2 size={28} />
                </div>

                <span className="text-xs font-bold tracking-widest text-palm uppercase">Botanical Haven</span>
                <h3 className="text-2xl font-serif font-bold text-forest mt-1 mb-3">Guest House</h3>
                <p className="text-charcoal/70 text-sm leading-relaxed mb-6">
                  Intimate and cozy quarters nestled within botanical gardens, ideal for nature enthusiasts and quiet getaways.
                </p>

                <ul className="space-y-3 text-sm text-charcoal/80 border-t border-gray-200/60 pt-6">
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-palm" />
                    <strong>13 Standard Rooms (No Suites allocated)</strong>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-palm" />
                    <span>Intimate Garden Courtyards</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-palm" />
                    <span>Direct Access to Trail Networks</span>
                  </li>
                </ul>
              </div>

              <div className="mt-8 pt-4">
                <span className="text-xs font-bold text-forest uppercase tracking-wider">Capacity: 13 Rooms Total</span>
              </div>
            </div>

            {/* Old Side */}
            <div className="bg-cream/40 p-8 rounded-3xl border border-gray-200/80 hover:border-gold/50 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between">
              <div>
                <div className="w-14 h-14 rounded-2xl bg-forest/15 text-forest flex items-center justify-center mb-6">
                  <BedDouble size={28} />
                </div>

                <span className="text-xs font-bold tracking-widest text-forest uppercase">Classic Charm</span>
                <h3 className="text-2xl font-serif font-bold text-forest mt-1 mb-3">Old Side</h3>
                <p className="text-charcoal/70 text-sm leading-relaxed mb-6">
                  Reflecting the original architectural heritage of the estate, blended with modern fixtures and teak wood detail.
                </p>

                <ul className="space-y-3 text-sm text-charcoal/80 border-t border-gray-200/60 pt-6">
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-forest" />
                    <strong>1 premium Suite</strong>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-forest" />
                    <span>28 Standard Rooms</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-forest" />
                    <span>Vintage Teak & Fireplace Amenities</span>
                  </li>
                </ul>
              </div>

              <div className="mt-8 pt-4">
                <span className="text-xs font-bold text-forest uppercase tracking-wider">Capacity: 29 Rooms Total</span>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* ================= CORE VALUES ================= */}
      <section className="py-24 bg-forest text-white relative">
        <div className="max-w-7xl mx-auto px-6">
          
          <SectionHeading 
            eyebrow="Our Commitment"
            title="Core Values & Principles" 
            subtitle="The foundational standards driving our 5-star hospitality and conservation missions."
            align="center"
            light={true}
          />

          <div className="grid md:grid-cols-3 gap-8 mt-12">
            
            <div className="p-8 rounded-3xl bg-white/5 border border-white/10 text-center hover:bg-white/10 transition-colors duration-300">
              <div className="w-16 h-16 mx-auto rounded-2xl bg-gold/20 text-gold flex items-center justify-center mb-6">
                <Leaf size={32} />
              </div>
              <h4 className="text-xl font-serif font-bold mb-3">Environmental Stewardship</h4>
              <p className="text-cream/70 text-sm leading-relaxed">
                Operating on 100% solar infrastructure with zero single-use plastics to protect the wildlife ecosystem surrounding our borders.
              </p>
            </div>

            <div className="p-8 rounded-3xl bg-white/5 border border-white/10 text-center hover:bg-white/10 transition-colors duration-300">
              <div className="w-16 h-16 mx-auto rounded-2xl bg-gold/20 text-gold flex items-center justify-center mb-6">
                <ShieldCheck size={32} />
              </div>
              <h4 className="text-xl font-serif font-bold mb-3">Flawless Hospitality</h4>
              <p className="text-cream/70 text-sm leading-relaxed">
                Providing meticulous attention to detail across every key, from personalized dining preferences to private butler support.
              </p>
            </div>

            <div className="p-8 rounded-3xl bg-white/5 border border-white/10 text-center hover:bg-white/10 transition-colors duration-300">
              <div className="w-16 h-16 mx-auto rounded-2xl bg-gold/20 text-gold flex items-center justify-center mb-6">
                <HeartHandshake size={32} />
              </div>
              <h4 className="text-xl font-serif font-bold mb-3">Community Partnership</h4>
              <p className="text-cream/70 text-sm leading-relaxed">
                Empowering local communities through sustainable employment, craft partnerships, and indigenous conservation programs.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* ================= CALL TO ACTION ================= */}
      <section className="py-20 bg-gradient-to-r from-gold via-amber-400 to-gold text-forest text-center relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-6 relative z-10">
          <h2 className="text-3xl sm:text-5xl font-serif font-bold text-forest mb-4">
            Experience Our Sanctuary Firsthand
          </h2>
          <p className="text-forest/80 text-base sm:text-lg mb-8 max-w-xl mx-auto font-medium">
            Contact our concierge to curate your personalized wilderness itinerary or reserve your preferred wing.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link 
              href="/services" 
              className="bg-forest text-white px-8 py-4 rounded-full font-bold text-sm tracking-wide hover:bg-charcoal transition-all shadow-xl hover:scale-105"
            >
              Explore Estate Services
            </Link>
            <Link 
              href="/contact" 
              className="bg-white text-forest px-8 py-4 rounded-full font-bold text-sm tracking-wide hover:bg-cream transition-all shadow-md hover:scale-105"
            >
              Contact Travel Concierge
            </Link>
          </div>
        </div>
      </section>

    </main>
  );
}