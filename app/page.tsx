"use client";

import Link from "next/link";
import { 
  Sparkles, 
  BedDouble, 
  Crown, 
  Building2, 
  ArrowRight, 
  Calendar, 
  Users, 
  Compass, 
  CheckCircle2, 
  ShieldCheck, 
  Star 
} from "lucide-react";
import SectionHeading from "@/app/components/SectionHeading"; // Adjust path as needed

export default function Home() {
  return (
    <main className="bg-cream min-h-screen font-sans selection:bg-gold selection:text-forest">
      
      {/* ================= HERO SECTION ================= */}
      <section className="relative min-h-[92vh] flex items-center justify-center overflow-hidden pt-20">
        {/* Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center transition-transform duration-[20s] ease-out"
          style={{ backgroundImage: "url('/images/Safari1.jpg')" }}
        />
        
        {/* Professional Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-forest/90 via-forest/70 to-charcoal/80 z-10" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-gold/20 via-transparent to-transparent z-10" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-white/5 via-transparent to-transparent z-10" />

        {/* Hero Content */}
        <div className="relative z-20 text-center px-6 max-w-5xl mx-auto flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-gold text-xs font-semibold tracking-[0.25em] uppercase mb-6 animate-fade-in">
            <Sparkles size={14} />
            <span>5-Star Luxury Wilderness Resort</span>
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-serif font-bold text-white tracking-tight leading-[1.1] mb-6">
            Where Wilderness Meets <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold via-amber-200 to-gold">
              Unrivaled Elegance
            </span>
          </h1>

          <p className="text-lg sm:text-xl text-cream/80 max-w-2xl font-light leading-relaxed mb-8">
             A place to relax, rest, and feel at home In Hargeisa<br />
             <span className="text-base sm:text-lg">Comfortable rooms • Good service • Clean environment</span>
          </p>

          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            <Link 
              href="/book" 
              className="inline-flex items-center justify-center gap-2 bg-gold text-forest px-8 py-4 rounded-full font-bold text-sm tracking-wide transition-all duration-300 shadow-xl shadow-gold/20 hover:bg-white hover:text-forest hover:scale-105 active:scale-95"
            >
              <Calendar size={18} />
              <span>Reserve Sanctuary</span>
            </Link>
            <Link 
              href="/services" 
              className="inline-flex items-center justify-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 text-white px-8 py-4 rounded-full font-bold text-sm tracking-wide transition-all duration-300 hover:bg-white hover:text-forest hover:scale-105 active:scale-95"
            >
              <Compass size={18} />
              <span>Explore Experiences</span>
            </Link>
          </div>
        </div>

        {/* Floating Enterprise Quick-Booking Bar */}
        <div className="absolute bottom-6 left-6 right-6 z-30 hidden lg:block max-w-6xl mx-auto">
          <div className="bg-white/95 backdrop-blur-xl rounded-2xl shadow-2xl border border-white/40 p-4 grid grid-cols-4 gap-4 items-center">
            
            <div className="flex flex-col px-4 border-r border-gray-200">
              <span className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">Check In - Out</span>
              <div className="flex items-center gap-2 mt-1 text-forest font-semibold text-sm cursor-pointer">
                <Calendar size={16} className="text-gold" />
                <span>Select Stay Dates</span>
              </div>
            </div>

            <div className="flex flex-col px-4 border-r border-gray-200">
              <span className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">Sanctuary Wing</span>
              <select className="bg-transparent mt-1 text-forest font-semibold text-sm focus:outline-none cursor-pointer">
                <option value="all">All Wings (72 Rooms)</option>
                <option value="vip">VIP Side (30 Rooms)</option>
                <option value="guest">Guest House (13 Rooms)</option>
                <option value="heritage">Old Side (29 Rooms)</option>
              </select>
            </div>

            <div className="flex flex-col px-4">
              <span className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">Guests</span>
              <div className="flex items-center gap-2 mt-1 text-forest font-semibold text-sm cursor-pointer">
                <Users size={16} className="text-gold" />
                <span>2 Adults, 0 Children</span>
              </div>
            </div>

            <Link
              href="/book"
              className="bg-forest text-gold hover:bg-gold hover:text-forest h-full rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all duration-300 shadow-md"
            >
              <span>Check Availability</span>
              <ArrowRight size={16} />
            </Link>

          </div>
        </div>
      </section>

      {/* ================= ACCOMMODATIONS / WING DISTRIBUTION SECTION ================= */}
      <section className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-6">
          
          <SectionHeading
            eyebrow="Architectural Wings"
            title="Three Distinct Estates"
            subtitle="Tailored to executive privacy, intimate family retreats, and historical elegance across 72 crafted sanctuaries."
            align="center"
          />

          <div className="grid lg:grid-cols-3 gap-8 mt-12">
            
             {/* VIP Side */}
            <div className="group relative bg-cream/30 rounded-3xl p-8 border border-gray-200/80 hover:border-gold/50 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 flex flex-col justify-between">
              <div>
                <div className="w-14 h-14 rounded-2xl bg-gold/15 text-gold flex items-center justify-center mb-6 group-hover:bg-gold group-hover:text-forest transition-colors duration-300">
                  <Crown size={28} />
                </div>
                
                <span className="text-xs font-bold tracking-widest text-gold uppercase">Executive Privacy</span>
                <h3 className="text-2xl font-serif font-bold text-forest mt-1 mb-2">VIP Side</h3>
                
                <div className="flex items-baseline gap-2 mb-4">
                  <span className="text-5xl font-extrabold text-forest font-serif">30</span>
                  <span className="text-sm font-semibold text-gray-500">Rooms Total</span>
                </div>

                <div className="py-2 px-3 rounded-lg bg-forest/5 text-forest font-medium text-xs mb-6 inline-block">
                  2 luxury Suites | 28 Standard Rooms
                </div>

                <p className="text-charcoal/70 text-sm leading-relaxed mb-6">
                  Panoramic savanna views, personalized 24/7 butler service, private infinity plunge pools, and direct helicopter pad access.
                </p>

                <ul className="space-y-2.5 text-xs text-charcoal/80 mb-8 border-t border-gray-200/60 pt-6">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 size={15} className="text-gold shrink-0" />
                    <span>Private Balconies & Outdoor Bathing</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 size={15} className="text-gold shrink-0" />
                    <span>Exclusive VIP Lounge Access</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 size={15} className="text-gold shrink-0" />
                    <span>Dedicated Estate Concierge</span>
                  </li>
                </ul>
              </div>

              <Link 
                href="/rooms/vip" 
                className="w-full py-3 rounded-xl border border-forest text-forest font-semibold text-sm flex items-center justify-center gap-2 group-hover:bg-forest group-hover:text-white transition-all"
              >
                <span>View VIP Accommodations</span>
                <ArrowRight size={16} />
              </Link>
            </div>

             {/* Guest House */}
            <div className="group relative bg-cream/30 rounded-3xl p-8 border border-gray-200/80 hover:border-gold/50 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 flex flex-col justify-between">
              <div>
                <div className="w-14 h-14 rounded-2xl bg-palm/15 text-palm flex items-center justify-center mb-6 group-hover:bg-palm group-hover:text-white transition-colors duration-300">
                  <Building2 size={28} />
                </div>

                <span className="text-xs font-bold tracking-widest text-palm uppercase">Botanical Sanctuary</span>
                <h3 className="text-2xl font-serif font-bold text-forest mt-1 mb-2">Guest House</h3>

                <div className="flex items-baseline gap-2 mb-4">
                  <span className="text-5xl font-extrabold text-forest font-serif">13</span>
                  <span className="text-sm font-semibold text-gray-500">Rooms Total</span>
                </div>

                <div className="py-2 px-3 rounded-lg bg-palm/10 text-palm font-medium text-xs mb-6 inline-block">
                  13 Standard Rooms (No Suites allocated)
                </div>

                <p className="text-charcoal/70 text-sm leading-relaxed mb-6">
                  Intimate accommodations embedded within botanical gardens, offering seamless access to private nature trails and spa pavilions.
                </p>

                <ul className="space-y-2.5 text-xs text-charcoal/80 mb-8 border-t border-gray-200/60 pt-6">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 size={15} className="text-palm shrink-0" />
                    <span>Botanical Garden Courtyards</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 size={15} className="text-palm shrink-0" />
                    <span>Quiet Nature Trail Connectivity</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 size={15} className="text-palm shrink-0" />
                    <span>Organic In-Room Dining Menu</span>
                  </li>
                </ul>
              </div>

              <Link 
                href="/rooms/guesthouse" 
                className="w-full py-3 rounded-xl border border-forest text-forest font-semibold text-sm flex items-center justify-center gap-2 group-hover:bg-forest group-hover:text-white transition-all"
              >
                <span>Explore Guest House</span>
                <ArrowRight size={16} />
              </Link>
            </div>

             {/* Old Side */}
            <div className="group relative bg-cream/30 rounded-3xl p-8 border border-gray-200/80 hover:border-gold/50 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 flex flex-col justify-between">
              <div>
                <div className="w-14 h-14 rounded-2xl bg-forest/15 text-forest flex items-center justify-center mb-6 group-hover:bg-forest group-hover:text-gold transition-colors duration-300">
                  <BedDouble size={28} />
                </div>

                <span className="text-xs font-bold tracking-widest text-forest uppercase">Classic Charm</span>
                <h3 className="text-2xl font-serif font-bold text-forest mt-1 mb-2">Old Side</h3>

                <div className="flex items-baseline gap-2 mb-4">
                  <span className="text-5xl font-extrabold text-forest font-serif">29</span>
                  <span className="text-sm font-semibold text-gray-500">Rooms Total</span>
                </div>

                <div className="py-2 px-3 rounded-lg bg-forest/5 text-forest font-medium text-xs mb-6 inline-block">
                  1 premium Suite | 28 Standard Rooms
                </div>

                <p className="text-charcoal/70 text-sm leading-relaxed mb-6">
                  Combining timeless architectural heritage with contemporary luxury, crafted with handcrafted teak furniture and vintage decor.
                </p>

                <ul className="space-y-2.5 text-xs text-charcoal/80 mb-8 border-t border-gray-200/60 pt-6">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 size={15} className="text-forest shrink-0" />
                    <span>Handcrafted Teak Architecture</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 size={15} className="text-forest shrink-0" />
                    <span>Heritage Library Access</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 size={15} className="text-forest shrink-0" />
                    <span>Sunset Observation Deck</span>
                  </li>
                </ul>
              </div>

              <Link 
                href="/rooms/oldside" 
                className="w-full py-3 rounded-xl border border-forest text-forest font-semibold text-sm flex items-center justify-center gap-2 group-hover:bg-forest group-hover:text-white transition-all"
              >
                <span>Discover Old Side</span>
                <ArrowRight size={16} />
              </Link>
            </div>

          </div>

          {/* Enterprise Inventory Dashboard Metrics */}
          <div className="mt-16 bg-forest text-cream rounded-2xl p-8 border border-white/10 shadow-xl grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div>
              <span className="text-xs uppercase tracking-widest text-gold font-bold">Total Inventory</span>
              <p className="text-4xl font-serif font-bold text-white mt-1">72 Rooms</p>
            </div>
            <div>
              <span className="text-xs uppercase tracking-widest text-gold font-bold">Luxury Suites</span>
              <p className="text-4xl font-serif font-bold text-white mt-1">3 Suites</p>
            </div>
            <div>
              <span className="text-xs uppercase tracking-widest text-gold font-bold">Standard Keys</span>
              <p className="text-4xl font-serif font-bold text-white mt-1">69 Keys</p>
            </div>
            <div>
              <span className="text-xs uppercase tracking-widest text-gold font-bold">Private Estate</span>
              <p className="text-4xl font-serif font-bold text-white mt-1">3 Wings</p>
            </div>
          </div>

        </div>
      </section>

      {/* ================= ABOUT SANCTUARY SECTION ================= */}
      <section className="py-24 bg-forest text-white relative overflow-hidden">
        {/* Decorative Background Glow */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl" />
        
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center relative z-10">
          
          <div className="space-y-6">
            <SectionHeading
              eyebrow="Sanctuary Experience"
              title="A Harmony of Wilderness and Haute Hospitality"
              subtitle="Conceived as an eco-conscious haven, Safari Hotel blends uncompromised 5-star comfort with front-row access to Africa's pristine biodiversity."
              align="left"
              light={true}
            />

            <div className="grid sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                <ShieldCheck className="text-gold mb-2" size={24} />
                <h4 className="font-bold text-white text-sm">Eco-Conscious Luxury</h4>
                <p className="text-xs text-cream/70 mt-1">100% solar powered with zero single-use plastic footprint.</p>
              </div>

              <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                <Sparkles className="text-gold mb-2" size={24} />
                <h4 className="font-bold text-white text-sm">Michelin-Level Dining</h4>
                <p className="text-xs text-cream/70 mt-1">Farm-to-table gourmet dining prepared by global master chefs.</p>
              </div>
            </div>

            <div className="pt-4">
              <Link 
                href="/about" 
                className="inline-flex items-center gap-3 bg-gold text-forest px-8 py-3.5 rounded-full font-bold text-sm hover:bg-white hover:text-forest transition-all duration-300 shadow-lg"
              >
                <span>Read Our Heritage Story</span>
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>

          {/* Feature Showcase Card */}
          <div className="relative">
            <div className="bg-gradient-to-br from-palm/40 to-forest p-8 sm:p-12 rounded-3xl border border-white/20 shadow-2xl relative z-10">
              <div className="flex items-center gap-1 text-gold mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={18} fill="currentColor" />
                ))}
              </div>
              
               <blockquote className="text-xl sm:text-2xl font-serif italic text-cream leading-relaxed mb-6">
                "An unforgettable retreat. Falling asleep to the sounds of the savanna while surrounded by absolute luxury is an experience without equal."
              </blockquote>
              
              <div className="flex items-center gap-4 border-t border-white/10 pt-6">
                <div className="w-12 h-12 rounded-full bg-gold text-forest font-serif font-bold text-lg flex items-center justify-center">
                  AA
                </div>
                <div>
                  <div className="font-bold text-white text-sm">Ahmed Addam</div>
                  <div className="text-xs text-gold">Hotel Manager, Safari Hotel Hargeisa</div>
                </div>
              </div>
            </div>

            {/* Background Accent Card */}
            <div className="absolute -bottom-6 -right-6 inset-0 bg-gold/10 rounded-3xl border border-gold/20 -z-0 transform rotate-2" />
          </div>

        </div>
      </section>

      {/* ================= CALL TO ACTION SECTION ================= */}
      <section className="py-24 bg-gradient-to-r from-gold via-amber-400 to-gold text-forest text-center relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-6 relative z-10">
          <span className="text-xs font-bold tracking-[0.25em] uppercase text-forest/80 mb-3 block">
            Begin Your Voyage
          </span>
          <h2 className="text-3xl sm:text-5xl font-serif font-bold text-forest mb-6 tracking-tight">
            Reserve Your Private Sanctuary Today
          </h2>
          <p className="text-forest/80 text-base sm:text-lg max-w-xl mx-auto mb-10 font-medium">
            High-season suites sell out months in advance. Secure your preferred wing and private butler service now.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link 
              href="/book" 
              className="bg-forest text-white px-9 py-4 rounded-full font-bold text-sm tracking-wide hover:bg-charcoal transition-all duration-300 shadow-xl hover:scale-105 active:scale-95"
            >
              Book Direct for Best Rate Guarantee
            </Link>
            <Link 
              href="/contact" 
              className="bg-transparent border-2 border-forest text-forest px-8 py-3.5 rounded-full font-bold text-sm tracking-wide hover:bg-forest hover:text-white transition-all duration-300"
            >
              Contact Travel Concierge
            </Link>
          </div>
        </div>
      </section>

    </main>
  );
}