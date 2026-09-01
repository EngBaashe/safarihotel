"use client";

import { useState } from "react";
import Link from "next/link";
import { 
  Crown, 
  Building2, 
  BedDouble, 
  Users, 
  CalendarDays, 
  Check, 
  ArrowRight,
  Sparkles,
  User,
  Mail,
  ShieldCheck,
  CheckCircle2
} from "lucide-react";
import SectionHeading from "@/app/components/SectionHeading";

const WINGS = [
  {
    id: "vip",
    title: "VIP Side",
    badge: "Luxury Tier",
    icon: Crown,
    totalRooms: "30 Rooms Total",
    suites: "2 luxury Suites",
    standard: "28 Standard Rooms",
    maxGuests: "Up to 4 Guests",
    price: 499,
    optionValue: "VIP Side (2 Suites Available)",
    bgGradient: "from-forest via-forest to-charcoal",
    badgeBg: "bg-gold text-forest",
    accentColor: "text-gold"
  },
  {
    id: "guesthouse",
    title: "Guest House",
    badge: "Cozy Escape",
    icon: Building2,
    totalRooms: "13 Rooms Total",
    suites: "No Suites",
    standard: "13 Standard Rooms",
    maxGuests: "Up to 2 Guests",
    price: 199,
    optionValue: "Guest House (Standard Room)",
    bgGradient: "from-palm via-forest to-forest",
    badgeBg: "bg-white text-forest",
    accentColor: "text-white"
  },
  {
    id: "oldside",
    title: "Old Side",
    badge: "Heritage Classic",
    icon: BedDouble,
    totalRooms: "29 Rooms Total",
    suites: "1 premium Suite",
    standard: "28 Standard Rooms",
    maxGuests: "Up to 3 Guests",
    price: 299,
    optionValue: "Old Side (Premium Suite)",
    bgGradient: "from-charcoal via-forest to-forest",
    badgeBg: "bg-gold/90 text-forest",
    accentColor: "text-gold"
  }
];

export default function BookPage() {
  const [submitted, setSubmitted] = useState(false);
  const [selectedRoom, setSelectedRoom] = useState("VIP Side (2 Suites Available)");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 6000);
  };

  const handleSelectWing = (optionValue: string) => {
    setSelectedRoom(optionValue);
    const formSection = document.getElementById("booking-form");
    if (formSection) {
      formSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <main className="bg-cream min-h-screen pt-20 font-sans selection:bg-gold selection:text-forest">

      {/* ================= HERO SECTION ================= */}
      <section className="relative bg-forest py-24 text-center overflow-hidden">
        {/* Dark Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-forest/80 to-forest z-10" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-gold/15 via-transparent to-transparent z-10" />

        <div className="relative z-20 max-w-4xl mx-auto px-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-gold text-xs font-semibold tracking-[0.25em] uppercase mb-6">
            <Sparkles size={14} />
            <span>Reserve Your Stay</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-serif font-bold text-white tracking-tight mb-6">
            Find Your Perfect Room
          </h1>

          <p className="text-base sm:text-lg text-white/80 max-w-2xl mx-auto leading-relaxed">
            Explore our 72 sanctuary rooms spanning three distinctive wings, each designed for ultimate comfort and authentic wilderness luxury.
          </p>
        </div>
      </section>

      {/* ================= ROOM SELECTION GRID ================= */}
      <section className="py-24 relative">
        <div className="max-w-7xl mx-auto px-6 space-y-16">
          
          <SectionHeading 
            title="Choose Your Wing" 
            subtitle="Each estate wing offers a unique ambiance tailored to your personal retreat preferences."
            align="center"
          />

          <div className="grid md:grid-cols-3 gap-8">
            {WINGS.map((wing) => {
              const IconComponent = wing.icon;
              return (
                <div 
                  key={wing.id}
                  className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 border border-gray-200/80 flex flex-col justify-between"
                >
                  {/* Card Header Header */}
                  <div className={`bg-gradient-to-br ${wing.bgGradient} p-8 text-white relative`}>
                    <div className={`absolute top-6 right-6 text-[10px] font-bold tracking-widest uppercase px-3 py-1 rounded-full ${wing.badgeBg}`}>
                      {wing.badge}
                    </div>
                    <IconComponent className={`w-12 h-12 mb-4 ${wing.accentColor}`} />
                    <h3 className="text-2xl font-serif font-bold">{wing.title}</h3>
                    <p className="text-white/70 text-xs tracking-wider uppercase mt-1 font-medium">{wing.totalRooms}</p>
                  </div>

                  {/* Card Body Details */}
                  <div className="p-8 flex-1 flex flex-col justify-between space-y-6">
                    <div className="space-y-4">
                      <div className="flex justify-between items-center border-b border-gray-100 pb-3">
                        <span className="flex items-center gap-2 text-xs font-semibold text-charcoal/70 uppercase tracking-wider">
                          <BedDouble className="w-4 h-4 text-gold shrink-0" /> Suites
                        </span>
                        <span className="font-bold text-forest text-sm">{wing.suites}</span>
                      </div>

                      <div className="flex justify-between items-center border-b border-gray-100 pb-3">
                        <span className="flex items-center gap-2 text-xs font-semibold text-charcoal/70 uppercase tracking-wider">
                          <Building2 className="w-4 h-4 text-gold shrink-0" /> Standard
                        </span>
                        <span className="font-bold text-forest text-sm">{wing.standard}</span>
                      </div>

                      <div className="flex justify-between items-center border-b border-gray-100 pb-3">
                        <span className="flex items-center gap-2 text-xs font-semibold text-charcoal/70 uppercase tracking-wider">
                          <Users className="w-4 h-4 text-gold shrink-0" /> Capacity
                        </span>
                        <span className="font-bold text-forest text-sm">{wing.maxGuests}</span>
                      </div>
                    </div>

                    <div>
                      <div className="flex items-baseline gap-1 mb-6">
                        <span className="text-4xl font-serif font-bold text-forest">${wing.price}</span>
                        <span className="text-xs font-medium text-charcoal/50 uppercase tracking-wider">/ night</span>
                      </div>

                      <button 
                        onClick={() => handleSelectWing(wing.optionValue)}
                        className="w-full bg-forest text-gold py-3.5 rounded-full font-bold text-xs uppercase tracking-widest hover:bg-gold hover:text-forest transition-all duration-300 shadow-sm"
                      >
                        Select {wing.title}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* ================= BOOKING FORM SECTION ================= */}
      <section id="booking-form" className="py-24 bg-white border-t border-gray-200/60 scroll-mt-20">
        <div className="max-w-4xl mx-auto px-6 space-y-12">
          
          <SectionHeading 
            title="Check Real-Time Availability" 
            subtitle="Submit your requested stay dates. Our dedicated reservations desk will confirm your booking within 24 hours."
            align="center"
          />

          {submitted ? (
            <div className="bg-forest text-white p-12 sm:p-16 rounded-3xl text-center space-y-4 shadow-xl border-2 border-gold/40">
              <div className="w-16 h-16 rounded-full bg-gold/20 text-gold flex items-center justify-center mx-auto mb-2">
                <CheckCircle2 size={36} />
              </div>
              <h3 className="text-3xl font-serif font-bold text-gold">Reservation Request Received</h3>
              <p className="text-white/80 max-w-md mx-auto text-sm sm:text-base leading-relaxed">
                Thank you for choosing Safari Hotel. A luxury concierge specialist will review your selected dates and respond shortly via email.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="bg-cream p-8 sm:p-12 rounded-3xl shadow-xl border border-gray-200/80 space-y-8">
              
              {/* Dates Grid */}
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold text-forest uppercase tracking-wider mb-2">
                    Check-In Date
                  </label>
                  <div className="relative">
                    <CalendarDays className="absolute left-4 top-1/2 -translate-y-1/2 text-charcoal/40 w-5 h-5 pointer-events-none" />
                    <input 
                      type="date" 
                      required 
                      className="w-full pl-12 pr-4 py-3.5 rounded-2xl border border-gray-300/80 focus:border-forest focus:ring-2 focus:ring-forest/20 outline-none transition-all bg-white text-sm text-charcoal font-medium"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-forest uppercase tracking-wider mb-2">
                    Check-Out Date
                  </label>
                  <div className="relative">
                    <CalendarDays className="absolute left-4 top-1/2 -translate-y-1/2 text-charcoal/40 w-5 h-5 pointer-events-none" />
                    <input 
                      type="date" 
                      required 
                      className="w-full pl-12 pr-4 py-3.5 rounded-2xl border border-gray-300/80 focus:border-forest focus:ring-2 focus:ring-forest/20 outline-none transition-all bg-white text-sm text-charcoal font-medium"
                    />
                  </div>
                </div>
              </div>

              {/* Room & Guests Grid */}
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold text-forest uppercase tracking-wider mb-2">
                    Selected Accommodation
                  </label>
                  <select 
                    value={selectedRoom}
                    onChange={(e) => setSelectedRoom(e.target.value)}
                    className="w-full px-4 py-3.5 rounded-2xl border border-gray-300/80 focus:border-forest focus:ring-2 focus:ring-forest/20 outline-none transition-all bg-white text-sm text-charcoal font-medium cursor-pointer"
                  >
                    <option value="VIP Side (2 Suites Available)">VIP Side — Luxury Suite ($499/night)</option>
                    <option value="VIP Side (Standard Room)">VIP Side — Deluxe Room ($499/night)</option>
                    <option value="Guest House (Standard Room)">Guest House — Standard Room ($199/night)</option>
                    <option value="Old Side (Premium Suite)">Old Side — Heritage Suite ($299/night)</option>
                    <option value="Old Side (Standard Room)">Old Side — Classic Room ($299/night)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-forest uppercase tracking-wider mb-2">
                    Number of Guests
                  </label>
                  <div className="relative">
                    <Users className="absolute left-4 top-1/2 -translate-y-1/2 text-charcoal/40 w-5 h-5 pointer-events-none" />
                    <input 
                      type="number" 
                      min="1" 
                      max="4" 
                      placeholder="2 Guests"
                      required 
                      className="w-full pl-12 pr-4 py-3.5 rounded-2xl border border-gray-300/80 focus:border-forest focus:ring-2 focus:ring-forest/20 outline-none transition-all bg-white text-sm text-charcoal font-medium"
                    />
                  </div>
                </div>
              </div>

              {/* Guest Details */}
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold text-forest uppercase tracking-wider mb-2">
                    Full Name
                  </label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 text-charcoal/40 w-5 h-5 pointer-events-none" />
                    <input 
                      type="text" 
                      required 
                      placeholder="Jane Doe"
                      className="w-full pl-12 pr-4 py-3.5 rounded-2xl border border-gray-300/80 focus:border-forest focus:ring-2 focus:ring-forest/20 outline-none transition-all bg-white text-sm text-charcoal font-medium"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-forest uppercase tracking-wider mb-2">
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-charcoal/40 w-5 h-5 pointer-events-none" />
                    <input 
                      type="email" 
                      required 
                      placeholder="jane@example.com"
                      className="w-full pl-12 pr-4 py-3.5 rounded-2xl border border-gray-300/80 focus:border-forest focus:ring-2 focus:ring-forest/20 outline-none transition-all bg-white text-sm text-charcoal font-medium"
                    />
                  </div>
                </div>
              </div>

              {/* Submit Button */}
              <div className="space-y-4 pt-2">
                <button 
                  type="submit" 
                  className="w-full bg-gold text-forest py-4 rounded-full font-bold hover:bg-forest hover:text-gold transition-all duration-300 flex items-center justify-center gap-2 text-xs uppercase tracking-widest shadow-md"
                >
                  <span>Request Booking</span>
                  <ArrowRight size={18} />
                </button>

                <div className="flex items-center justify-center gap-2 text-xs text-charcoal/60 pt-1">
                  <ShieldCheck size={16} className="text-forest" />
                  <span>No upfront payment required. Instant confirmation notification.</span>
                </div>
              </div>

            </form>
          )}

        </div>
      </section>

      {/* ================= CONCIERGE ASSISTANCE CTA ================= */}
      <section className="py-20 bg-forest text-center text-white relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-6 space-y-6 relative z-10">
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-white">
            Need Assistance Selecting Your Suite?
          </h2>
          <p className="text-white/70 max-w-xl mx-auto text-sm sm:text-base leading-relaxed">
            Our reservation specialists are available to organize specialized family suites, connected rooms, or long-term safari itineraries.
          </p>
          <div className="pt-2">
            <Link 
              href="/contact" 
              className="inline-flex items-center gap-2 bg-gold text-forest px-8 py-4 rounded-full font-bold text-xs uppercase tracking-widest hover:bg-white transition-all shadow-md"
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