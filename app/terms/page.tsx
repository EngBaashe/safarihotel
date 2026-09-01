import Link from "next/link";
import { 
  FileText, 
  Shield, 
  Cookie, 
  Eye, 
  ArrowRight, 
  Scale, 
  CreditCard, 
  CalendarX, 
  UserCheck, 
  AlertTriangle, 
  Gavel, 
  Mail, 
  Phone, 
  MapPin, 
  CheckCircle2,
  Clock
} from "lucide-react";
import SectionHeading from "@/app/components/SectionHeading"; // Adjust import path as needed

const TOC = [
  { id: "acceptance", label: "1. Acceptance of Terms" },
  { id: "booking", label: "2. Booking & Guarantee" },
  { id: "cancellation", label: "3. Cancellation & Refunds" },
  { id: "guest-conduct", label: "4. Guest Conduct & Safety" },
  { id: "liability", label: "5. Limitation of Liability" },
  { id: "governing-law", label: "6. Governing Law" },
  { id: "contact", label: "7. Legal Counsel Contact" },
];

export default function TermsPage() {
  return (
    <main className="bg-cream min-h-screen pt-20 font-sans selection:bg-gold selection:text-forest">
      
      {/* ================= HERO SECTION ================= */}
      <section className="relative bg-forest py-24 text-center overflow-hidden">
        {/* Dark Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-forest/80 to-forest z-10" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-gold/15 via-transparent to-transparent z-10" />

        <div className="relative z-20 max-w-4xl mx-auto px-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-gold text-xs font-semibold tracking-[0.25em] uppercase mb-6">
            <Scale size={14} />
            <span>Guest Agreement</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-serif font-bold text-white tracking-tight mb-4">
            Terms of Service & Stay Conditions
          </h1>

          <p className="text-sm text-gold font-medium tracking-widest uppercase">
            Last Updated: September 1, 2026 • Version 4.1
          </p>
        </div>
      </section>

      {/* ================= MAIN CONTENT SECTION ================= */}
      <section className="py-24 relative">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-12 gap-12">
          
          {/* Left Column: Sticky Table of Contents (3 Cols) */}
          <aside className="hidden lg:block lg:col-span-3">
            <div className="sticky top-28 bg-white/60 backdrop-blur-md p-6 rounded-3xl border border-gray-200/80 shadow-sm space-y-6">
              
              <div>
                <h3 className="text-xs font-bold tracking-[0.25em] uppercase text-gold mb-4">
                  Terms Overview
                </h3>
                <nav className="flex flex-col gap-1.5 text-xs font-medium">
                  {TOC.map((item) => (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      className="text-charcoal/70 hover:text-forest transition-colors py-1.5 border-l-2 border-transparent hover:border-gold pl-3 rounded-r-lg hover:bg-gold/10"
                    >
                      {item.label}
                    </a>
                  ))}
                </nav>
              </div>

              <div className="pt-6 border-t border-gray-200/60 space-y-3">
                <span className="text-[10px] font-bold tracking-widest uppercase text-charcoal/50 block mb-2">
                  Related Documents
                </span>
                
                <Link href="/privacy" className="flex items-center gap-2 text-xs text-charcoal/70 hover:text-forest transition-colors">
                  <Shield size={14} className="text-gold" /> Privacy Policy
                </Link>
                <Link href="/cookies" className="flex items-center gap-2 text-xs text-charcoal/70 hover:text-forest transition-colors">
                  <Cookie size={14} className="text-gold" /> Cookie Policy
                </Link>
                <Link href="/accessibility" className="flex items-center gap-2 text-xs text-charcoal/70 hover:text-forest transition-colors">
                  <Eye size={14} className="text-gold" /> Accessibility Statement
                </Link>
              </div>

            </div>
          </aside>

          {/* Right Column: Detailed Policy Sections (9 Cols) */}
          <div className="lg:col-span-9 space-y-12">
            
            <SectionHeading
              eyebrow="Terms & Governance"
              title="Welcome to Safari Hotel"
              subtitle="Please review these terms carefully prior to completing your reservation or accessing our estate services."
              align="left"
            />

            <div className="space-y-12 text-charcoal/80 text-base leading-relaxed">
              
              {/* SECTION 1 */}
              <section id="acceptance" className="scroll-mt-28 bg-white p-8 sm:p-10 rounded-3xl border border-gray-200/80 shadow-sm space-y-4">
                <div className="flex items-center gap-3 text-forest mb-2">
                  <div className="w-10 h-10 rounded-xl bg-forest/10 flex items-center justify-center text-forest font-bold">
                    01
                  </div>
                  <h2 className="text-2xl font-serif font-bold">Acceptance of Terms</h2>
                </div>

                <p>
                  By confirming a reservation, purchasing digital gift vouchers, or accessing any service on the Safari Hotel premises or website, you agree to comply with and be bound by these legal terms.
                </p>

                <div className="p-4 bg-cream/50 rounded-2xl border border-gray-100 text-xs text-charcoal/70 flex items-start gap-3">
                  <AlertTriangle className="text-gold shrink-0 mt-0.5" size={18} />
                  <span>
                    We reserve the right to revise these terms periodically. Continued use of our facilities or web platform after changes are posted constitutes full acceptance of modified terms.
                  </span>
                </div>
              </section>

              {/* SECTION 2 */}
              <section id="booking" className="scroll-mt-28 bg-white p-8 sm:p-10 rounded-3xl border border-gray-200/80 shadow-sm space-y-4">
                <div className="flex items-center gap-3 text-forest mb-2">
                  <div className="w-10 h-10 rounded-xl bg-forest/10 flex items-center justify-center text-forest font-bold">
                    02
                  </div>
                  <h2 className="text-2xl font-serif font-bold">Booking & Reservations</h2>
                </div>

                <p>
                  All room rates are quoted in USD per room per night and are subject to availability, seasonal adjustments, and local tourism taxes.
                </p>

                <div className="grid sm:grid-cols-2 gap-4 pt-2">
                  <div className="bg-cream/40 p-5 rounded-2xl border border-gray-200/60">
                    <CreditCard className="w-5 h-5 text-gold mb-2" />
                    <strong className="block text-forest text-sm mb-1">Guarantee Deposit</strong>
                    <span className="text-xs text-charcoal/70">A valid credit card or 50% deposit is required at booking to hold room allocation in all three estate wings.</span>
                  </div>
                  <div className="bg-cream/40 p-5 rounded-2xl border border-gray-200/60">
                    <UserCheck className="w-5 h-5 text-gold mb-2" />
                    <strong className="block text-forest text-sm mb-1">Check-in Protocol</strong>
                    <span className="text-xs text-charcoal/70">Check-in begins at 15:00. Government-issued ID or passport verification is mandatory upon check-in.</span>
                  </div>
                </div>
              </section>

              {/* SECTION 3 */}
              <section id="cancellation" className="scroll-mt-28 bg-white p-8 sm:p-10 rounded-3xl border border-gray-200/80 shadow-sm space-y-4">
                <div className="flex items-center gap-3 text-forest mb-2">
                  <div className="w-10 h-10 rounded-xl bg-forest/10 flex items-center justify-center text-forest font-bold">
                    03
                  </div>
                  <h2 className="text-2xl font-serif font-bold">Cancellation & Refunds</h2>
                </div>

                <p>
                  Cancellation windows vary depending on seasonal occupancy and promotional tier structure:
                </p>

                <div className="grid sm:grid-cols-3 gap-4 pt-2 text-xs">
                  <div className="p-4 bg-cream/40 rounded-2xl border border-gray-200/60 text-center">
                    <Clock className="w-6 h-6 text-gold mx-auto mb-2" />
                    <strong className="block text-forest text-sm mb-1">7+ Days Prior</strong>
                    <p className="text-charcoal/70">Full refund granted, minus a 5% administrative fee.</p>
                  </div>
                  <div className="p-4 bg-cream/40 rounded-2xl border border-gray-200/60 text-center">
                    <CalendarX className="w-6 h-6 text-amber-600 mx-auto mb-2" />
                    <strong className="block text-forest text-sm mb-1">Within 7 Days</strong>
                    <p className="text-charcoal/70">Charge equal to 50% of total stay amount.</p>
                  </div>
                  <div className="p-4 bg-cream/40 rounded-2xl border border-gray-200/60 text-center">
                    <AlertTriangle className="w-6 h-6 text-red-600 mx-auto mb-2" />
                    <strong className="block text-forest text-sm mb-1">No-Show / Early Departure</strong>
                    <p className="text-charcoal/70">100% room charge applied; non-refundable.</p>
                  </div>
                </div>

                <p className="text-xs text-charcoal/60 pt-2">
                  *Refunds are processed to the original payment card within 10–14 business days.
                </p>
              </section>

              {/* SECTION 4 */}
              <section id="guest-conduct" className="scroll-mt-28 bg-white p-8 sm:p-10 rounded-3xl border border-gray-200/80 shadow-sm space-y-4">
                <div className="flex items-center gap-3 text-forest mb-2">
                  <div className="w-10 h-10 rounded-xl bg-forest/10 flex items-center justify-center text-forest font-bold">
                    04
                  </div>
                  <h2 className="text-2xl font-serif font-bold">Guest Conduct & Environmental Safety</h2>
                </div>

                <p>
                  To preserve tranquility and wildlife safety across our grounds, guests agree to uphold estate standards:
                </p>

                <ul className="space-y-2 text-sm pt-2">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 size={16} className="text-gold shrink-0 mt-0.5" />
                    <span>Quiet hours are enforced estate-wide between 22:00 and 07:00.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 size={16} className="text-gold shrink-0 mt-0.5" />
                    <span>Unsolicited feeding of surrounding wildlife or off-trail trekking is strictly prohibited.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 size={16} className="text-gold shrink-0 mt-0.5" />
                    <span>Property damage or disruptive behavior may result in immediate eviction without refund.</span>
                  </li>
                </ul>
              </section>

              {/* SECTION 5 */}
              <section id="liability" className="scroll-mt-28 bg-white p-8 sm:p-10 rounded-3xl border border-gray-200/80 shadow-sm space-y-4">
                <div className="flex items-center gap-3 text-forest mb-2">
                  <div className="w-10 h-10 rounded-xl bg-forest/10 flex items-center justify-center text-forest font-bold">
                    05
                  </div>
                  <h2 className="text-2xl font-serif font-bold">Limitation of Liability</h2>
                </div>

                <p>
                  Safari Hotel provides safe-deposit boxes in every suite; however, the hotel accepts no responsibility for loss or theft of valuables not stored within the central hotel vault.
                </p>
                <p className="text-sm">
                  Our total liability for direct damages arising out of your stay shall not exceed the total cost of room charges paid for the specific reservation period.
                </p>
              </section>

              {/* SECTION 6 */}
              <section id="governing-law" className="scroll-mt-28 bg-white p-8 sm:p-10 rounded-3xl border border-gray-200/80 shadow-sm space-y-4">
                <div className="flex items-center gap-3 text-forest mb-2">
                  <div className="w-10 h-10 rounded-xl bg-forest/10 flex items-center justify-center text-forest font-bold">
                    06
                  </div>
                  <h2 className="text-2xl font-serif font-bold">Governing Law</h2>
                </div>

                <p>
                   These Terms of Service are governed by and construed in accordance with the laws of the local jurisdiction. Any formal disputes or arbitration shall fall under the exclusive jurisdiction of courts within that territory.
                </p>
              </section>

              {/* SECTION 7 */}
              <section id="contact" className="scroll-mt-28 bg-white p-8 sm:p-10 rounded-3xl border border-gray-200/80 shadow-sm space-y-6">
                <div className="flex items-center gap-3 text-forest">
                  <div className="w-10 h-10 rounded-xl bg-forest/10 flex items-center justify-center text-forest font-bold">
                    07
                  </div>
                  <h2 className="text-2xl font-serif font-bold">Legal Counsel Contact</h2>
                </div>

                <p className="text-sm">
                  For formal inquiries, contractual disputes, or legal clarifications regarding these terms:
                </p>

                <div className="bg-cream/60 p-6 rounded-2xl border border-gold/30 space-y-3 text-sm">
                  <div className="flex items-center gap-3 text-forest font-medium">
                    <Mail size={16} className="text-gold" />
                    <span>legal@safarihotel.com</span>
                  </div>
                   <div className="flex items-center gap-3 text-forest font-medium">
                     <Phone size={16} className="text-gold" />
                     <span>2 573333</span>
                   </div>
                   <div className="flex items-center gap-3 text-forest font-medium">
                     <MapPin size={16} className="text-gold" />
                      <span>JigJiga yar, Hargeisa, 07553</span>
                   </div>
                </div>
              </section>

            </div>

            {/* Bottom Navigation Actions */}
            <div className="pt-6 flex flex-wrap gap-4">
              <Link 
                href="/privacy" 
                className="inline-flex items-center gap-2 bg-forest text-gold px-8 py-4 rounded-full font-bold text-sm hover:bg-gold hover:text-forest transition-all shadow-md"
              >
                <span>Privacy Policy</span>
                <ArrowRight size={16} />
              </Link>
              <Link 
                href="/cookies" 
                className="inline-flex items-center gap-2 bg-white text-forest border border-gray-200 px-8 py-4 rounded-full font-bold text-sm hover:border-gold transition-all"
              >
                <span>Cookie Preferences</span>
              </Link>
            </div>

          </div>

        </div>
      </section>

    </main>
  );
}