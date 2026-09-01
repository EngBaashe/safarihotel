"use client";

import { useState } from "react";
import Link from "next/link";
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  Send, 
  CheckCircle2, 
  Sparkles, 
  ShieldCheck, 
  Loader2 
} from "lucide-react";
import SectionHeading from "@/app/components/SectionHeading"; // Adjust path as needed

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    inquiryType: "general",
    wingPreference: "all",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API network request
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      setFormData({
        fullName: "",
        email: "",
        phone: "",
        inquiryType: "general",
        wingPreference: "all",
        message: "",
      });
    }, 1500);
  };

  return (
    <main className="bg-cream min-h-screen pt-20 font-sans selection:bg-gold selection:text-forest">

      {/* ================= HERO SECTION ================= */}
      <section className="relative bg-forest py-24 text-center overflow-hidden">
        {/* Ambient Dark Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-forest/80 to-forest z-10" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-gold/15 via-transparent to-transparent z-10" />

        <div className="relative z-20 max-w-4xl mx-auto px-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-gold text-xs font-semibold tracking-[0.25em] uppercase mb-6">
            <Sparkles size={14} />
            <span>24/7 Bespoke Concierge</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-serif font-bold text-white tracking-tight mb-6">
            Connect With Our Estate
          </h1>

          <p className="text-lg text-cream/80 max-w-2xl mx-auto font-light leading-relaxed">
            Whether planning a private retreat, organizing corporate galas, or arranging helipad transfers, our travel concierge is at your service.
          </p>
        </div>
      </section>

      {/* ================= MAIN CONTACT SECTION ================= */}
      <section className="py-12 md:py-16 lg:py-20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-8 md:gap-10 lg:gap-12">
          
          {/* Left Column: Direct Channels & Desks (5 Cols) */}
          <div className="lg:col-span-5 space-y-6 md:space-y-8">
            <SectionHeading 
              eyebrow="Direct Reach"
              title="Concierge Desks" 
              subtitle="Connect directly with specialized resort departments."
              align="left"
            />

            <div className="space-y-3 md:space-y-4">
              
              {/* Physical Location */}
              <a 
                href="https://maps.google.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="group flex items-start gap-3 sm:gap-4 bg-white p-5 sm:p-6 rounded-2xl border border-gray-200/80 shadow-sm hover:shadow-xl hover:border-gold/50 transition-all duration-300"
              >
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-forest/10 text-forest flex items-center justify-center shrink-0 group-hover:bg-forest group-hover:text-gold transition-colors">
                  <MapPin size={20} className="sm:w-6 sm:h-6" />
                </div>
                 <div className="min-w-0">
                   <h3 className="font-serif font-bold text-forest text-base sm:text-lg mb-1">Estate Location</h3>
                   <p className="text-charcoal/70 text-sm leading-relaxed">
                      JigJiga yar, Hargeisa, 07553
                   </p>
                   <span className="text-xs text-gold font-semibold mt-2 inline-flex items-center gap-1 group-hover:underline">
                     Open Google Maps Direct →
                   </span>
                 </div>
              </a>

              {/* Direct Telephone */}
              <a 
                href="tel:+252573333"
                className="group flex items-start gap-3 sm:gap-4 bg-white p-5 sm:p-6 rounded-2xl border border-gray-200/80 shadow-sm hover:shadow-xl hover:border-gold/50 transition-all duration-300"
              >
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-gold/15 text-gold flex items-center justify-center shrink-0 group-hover:bg-gold group-hover:text-forest transition-colors">
                  <Phone size={20} className="sm:w-6 sm:h-6" />
                </div>
                 <div className="min-w-0">
                   <h3 className="font-serif font-bold text-forest text-base sm:text-lg mb-1">Direct Telephony</h3>
                   <p className="text-charcoal/80 text-sm font-medium">2 573333 — Main Reservation</p>
                 </div>
              </a>

              {/* Email Communications */}
              <a 
                href="mailto:safarihotelhargeisa@hotmail.com"
                className="group flex items-start gap-3 sm:gap-4 bg-white p-5 sm:p-6 rounded-2xl border border-gray-200/80 shadow-sm hover:shadow-xl hover:border-gold/50 transition-all duration-300"
              >
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-palm/15 text-palm flex items-center justify-center shrink-0 group-hover:bg-palm group-hover:text-white transition-colors">
                  <Mail size={20} className="sm:w-6 sm:h-6" />
                </div>
                 <div className="min-w-0">
                   <h3 className="font-serif font-bold text-forest text-base sm:text-lg mb-1">Digital Correspondence</h3>
                   <p className="text-charcoal/80 text-sm font-medium break-all">safarihotelhargeisa@hotmail.com</p>
                 </div>
              </a>

              {/* Hours & Availability */}
              <div className="flex items-start gap-3 sm:gap-4 bg-white p-5 sm:p-6 rounded-2xl border border-gray-200/80 shadow-sm">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-gray-100 text-gray-600 flex items-center justify-center shrink-0">
                  <Clock size={20} className="sm:w-6 sm:h-6" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-serif font-bold text-forest text-base sm:text-lg mb-1">Desk Availability</h3>
                  <p className="text-charcoal/70 text-sm">24 Hours / 7 Days A Week</p>
                  <p className="text-xs text-palm font-medium mt-1 flex items-center gap-1">
                    <ShieldCheck size={14} /> Full-time Security & Medical Desk
                  </p>
                </div>
              </div>

            </div>
          </div>

          {/* Right Column: Inquiry Form (7 Cols) */}
          <div className="lg:col-span-7">
            <div className="bg-white p-6 sm:p-8 md:p-10 rounded-3xl shadow-xl border border-gray-200/80 relative">
              
              <div className="mb-6 sm:mb-8">
                <h2 className="text-xl sm:text-2xl md:text-3xl font-serif font-bold text-forest">
                  Send Private Message
                </h2>
                <p className="text-charcoal/70 text-sm mt-1">
                  Our dedicated guest relations officer will respond within 2 hours.
                </p>
              </div>

              {submitted ? (
                <div className="py-12 sm:py-16 text-center space-y-4 animate-fade-in">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 bg-palm/15 text-palm rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle2 size={32} className="sm:w-12 sm:h-12" />
                  </div>
                  <h3 className="text-xl sm:text-2xl font-serif font-bold text-forest">
                    Inquiry Received
                  </h3>
                  <p className="text-charcoal/70 text-sm max-w-md mx-auto px-4">
                    Thank you. Your request has been assigned to our Senior Concierge. We have sent a confirmation copy to your email address.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-4 inline-flex items-center gap-2 text-xs font-bold text-gold uppercase tracking-wider hover:underline"
                  >
                    Send Another Message →
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5 sm:space-y-6">
                  
                  {/* Name & Email Row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-forest mb-2">
                        Full Name *
                      </label>
                      <input 
                        type="text" 
                        required 
                        value={formData.fullName}
                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        placeholder="e.g. Lord Alexander Vance"
                        className="w-full px-4 py-3 sm:py-3.5 rounded-xl bg-cream/30 border border-gray-300 focus:border-gold focus:ring-1 focus:ring-gold outline-none transition-all text-sm text-forest placeholder:text-gray-400"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-forest mb-2">
                        Email Address *
                      </label>
                      <input 
                        type="email" 
                        required 
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="vance@estate.com"
                        className="w-full px-4 py-3 sm:py-3.5 rounded-xl bg-cream/30 border border-gray-300 focus:border-gold focus:ring-1 focus:ring-gold outline-none transition-all text-sm text-forest placeholder:text-gray-400"
                      />
                    </div>
                  </div>

                  {/* Phone & Inquiry Dropdown */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-forest mb-2">
                        Telephone Number
                      </label>
                      <input 
                        type="tel" 
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+252 2 573333"
                        className="w-full px-4 py-3 sm:py-3.5 rounded-xl bg-cream/30 border border-gray-300 focus:border-gold focus:ring-1 focus:ring-gold outline-none transition-all text-sm text-forest placeholder:text-gray-400"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-forest mb-2">
                        Wing Preference
                      </label>
                      <select 
                        value={formData.wingPreference}
                        onChange={(e) => setFormData({ ...formData, wingPreference: e.target.value })}
                        className="w-full px-4 py-3 sm:py-3.5 rounded-xl bg-cream/30 border border-gray-300 focus:border-gold focus:ring-1 focus:ring-gold outline-none transition-all text-sm text-forest cursor-pointer"
                      >
                        <option value="all">Undecided / Entire Resort</option>
                        <option value="vip">VIP Side (2 Suites, 28 Rooms)</option>
                        <option value="guest">Guest House (13 Rooms)</option>
                        <option value="heritage">Old Side (1 Suite, 28 Rooms)</option>
                      </select>
                    </div>
                  </div>

                  {/* Message Field */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-forest mb-2">
                      Inquiry Details *
                    </label>
                    <textarea 
                      required 
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Please specify requested stay dates, dietary preferences, or private transfer requirements..."
                      className="w-full px-4 py-3 sm:py-3.5 rounded-xl bg-cream/30 border border-gray-300 focus:border-gold focus:ring-1 focus:ring-gold outline-none transition-all text-sm text-forest placeholder:text-gray-400 resize-none"
                    ></textarea>
                  </div>

                  {/* Submit Button */}
                  <div className="space-y-4 pt-1 sm:pt-2">
                    <button 
                      type="submit" 
                      disabled={isSubmitting}
                      className="w-full bg-gold text-forest py-3.5 sm:py-4 rounded-full font-bold text-sm tracking-wide hover:bg-forest hover:text-white transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50 shadow-md"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 size={18} className="animate-spin" />
                          <span>Transmitting Inquiry...</span>
                        </>
                      ) : (
                        <>
                          <span>Transmit Message</span>
                          <Send size={16} />
                        </>
                      )}
                    </button>

                    <div className="flex items-center justify-center gap-2 text-xs text-charcoal/60 pt-1">
                      <ShieldCheck size={16} className="text-forest" />
                      <span>Personalized response within 24 hours. Confidential consultation.</span>
                    </div>
                  </div>

                </form>
              )}

            </div>
          </div>

        </div>
      </section>

      {/* ================= INTERACTIVE LOCATION & TRAVEL HUB ================= */}
      <section className="py-12 md:py-16 lg:py-20 bg-white border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          
          <SectionHeading 
            eyebrow="Arrival & Access"
            title="Locate The Estate" 
            subtitle="Find us easily in Hargeisa with turn-by-turn directions."
            align="center"
          />

          {/* Interactive Map */}
          <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl border border-gray-200 h-[360px] sm:h-[480px] w-full">
            <iframe
              title="Safari Hotel Hargeisa Location"
              src="https://www.google.com/maps?q=JigJiga+yar,Hargeisa,07553&z=16&output=embed"
              className="w-full h-full"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <div className="absolute bottom-4 sm:bottom-6 left-4 sm:left-6 right-4 sm:right-auto sm:max-w-sm bg-white/95 backdrop-blur-md p-4 sm:p-5 rounded-xl sm:rounded-2xl shadow-2xl border border-white/50">
              <div className="flex items-center gap-2 sm:gap-3">
                <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg bg-gold text-forest font-serif font-bold flex items-center justify-center text-base sm:text-lg">S</div>
                <div className="min-w-0">
                  <h4 className="font-serif font-bold text-forest text-sm sm:text-base">Safari Hotel Hargeisa</h4>
                  <p className="text-xs text-gray-500 truncate">JigJiga yar, Hargeisa, 07553</p>
                </div>
              </div>
              <p className="text-xs text-charcoal/70 mt-2 sm:mt-3">Open 24/7 • Call 2 573333</p>
            </div>
          </div>

        </div>
      </section>

      {/* ================= INTERACTIVE LOCATION & TRAVEL HUB ================= */}
      <section className="py-20 bg-white border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-6">
          
          <SectionHeading 
            eyebrow="Arrival & Access"
            title="Locate The Estate" 
            subtitle="Conveniently accessible via private charter airstrips and luxury ground transfers."
            align="center"
          />

          {/* Interactive Map */}
          <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-gray-200 h-[480px] w-full">
            <iframe
              title="Safari Hotel Hargeisa Location"
              src="https://www.google.com/maps?q=JigJiga+yar,Hargeisa,07553&z=16&output=embed"
              className="w-full h-full"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <div className="absolute bottom-6 left-6 right-6 md:right-auto md:max-w-sm bg-white/95 backdrop-blur-md p-5 rounded-2xl shadow-2xl border border-white/50">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-gold text-forest font-serif font-bold flex items-center justify-center text-lg">S</div>
                <div>
                  <h4 className="font-serif font-bold text-forest">Safari Hotel Hargeisa</h4>
                   <p className="text-xs text-gray-500">JigJiga yar, Hargeisa, 07553</p>
                </div>
              </div>
              <p className="text-xs text-charcoal/70 mt-3">Open 24/7 • Call 2 573333</p>
            </div>
          </div>

        </div>
      </section>

      {/* ================= CTA BANNER ================= */}
      <section className="py-20 bg-forest text-white text-center relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-6 relative z-10">
          <span className="text-xs font-bold tracking-[0.25em] uppercase text-gold mb-3 block">
            Direct Reservations
          </span>
          <h2 className="text-3xl sm:text-5xl font-serif font-bold text-white mb-6">
            Prefer Immediate Assistance?
          </h2>
          <p className="text-cream/80 text-base max-w-xl mx-auto mb-8 font-light">
            Our reservation officers are standing by to confirm suite availability and customize private safaris.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link 
              href="/book" 
              className="bg-gold text-forest px-8 py-4 rounded-full font-bold text-sm hover:bg-white hover:text-forest transition-all shadow-xl"
            >
              Book Direct Online
            </Link>
            <a 
              href="tel:+252573333" 
              className="bg-white/10 backdrop-blur-md border border-white/20 text-white px-8 py-4 rounded-full font-bold text-sm hover:bg-white hover:text-forest transition-all"
            >
              Call Desk: 2 573333
            </a>
          </div>
        </div>
      </section>

    </main>
  );
}