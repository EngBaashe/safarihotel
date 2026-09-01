import Link from "next/link";
import { 
  FileText, 
  Shield, 
  Cookie, 
  Eye, 
  ArrowRight, 
  Lock, 
  UserCheck, 
  Server, 
  Mail, 
  Phone, 
  MapPin, 
  Sparkles, 
  CheckCircle2 
} from "lucide-react";
import SectionHeading from "@/app/components/SectionHeading"; // Adjust import path as needed

const TOC = [
  { id: "information-collected", label: "1. Information We Collect" },
  { id: "how-we-use", label: "2. How We Use Data" },
  { id: "data-sharing", label: "3. Data Sharing & Disclosure" },
  { id: "data-security", label: "4. Security Protocols" },
  { id: "your-rights", label: "5. Your Privacy Rights" },
  { id: "contact", label: "6. DPO Contact Information" },
];

export default function PrivacyPage() {
  return (
    <main className="bg-cream min-h-screen pt-20 font-sans selection:bg-gold selection:text-forest">
      
      {/* ================= HERO SECTION ================= */}
      <section className="relative bg-forest py-24 text-center overflow-hidden">
        {/* Dark Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-forest/80 to-forest z-10" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-gold/15 via-transparent to-transparent z-10" />

        <div className="relative z-20 max-w-4xl mx-auto px-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-gold text-xs font-semibold tracking-[0.25em] uppercase mb-6">
            <Shield size={14} />
            <span>Legal Governance</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-serif font-bold text-white tracking-tight mb-4">
            Privacy Policy & Data Rights
          </h1>

          <p className="text-sm text-gold font-medium tracking-widest uppercase">
            Effective Date: September 1, 2026 • Version 3.2
          </p>
        </div>
      </section>

      {/* ================= MAIN POLICY CONTENT ================= */}
      <section className="py-24 relative">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-12 gap-12">
          
          {/* Left Column: Sticky Table of Contents (3 Cols) */}
          <aside className="hidden lg:block lg:col-span-3">
            <div className="sticky top-28 bg-white/60 backdrop-blur-md p-6 rounded-3xl border border-gray-200/80 shadow-sm space-y-6">
              
              <div>
                <h3 className="text-xs font-bold tracking-[0.25em] uppercase text-gold mb-4">
                  Document Contents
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
                
                <Link href="/terms" className="flex items-center gap-2 text-xs text-charcoal/70 hover:text-forest transition-colors">
                  <FileText size={14} className="text-gold" /> Terms of Service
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
              eyebrow="Data Protection Statement"
              title="Your Privacy is Sacred"
              subtitle="Safari Hotel is committed to maintaining the trust and confidence of our guests and website visitors."
              align="left"
            />

            <div className="space-y-12 text-charcoal/80 text-base leading-relaxed">
              
              {/* SECTION 1 */}
              <section id="information-collected" className="scroll-mt-28 bg-white p-8 sm:p-10 rounded-3xl border border-gray-200/80 shadow-sm space-y-4">
                <div className="flex items-center gap-3 text-forest mb-2">
                  <div className="w-10 h-10 rounded-xl bg-forest/10 flex items-center justify-center text-forest font-bold">
                    01
                  </div>
                  <h2 className="text-2xl font-serif font-bold">Information We Collect</h2>
                </div>

                <p>
                  To deliver bespoke hospitality services, we collect personal data provided directly by you during reservation inquiries, stay check-ins, or newsletter subscriptions.
                </p>

                <div className="grid sm:grid-cols-2 gap-4 pt-2">
                  <div className="bg-cream/50 p-4 rounded-2xl border border-gray-100">
                    <h4 className="font-bold text-forest text-sm mb-1">Directly Provided Information</h4>
                    <p className="text-xs text-charcoal/70">Full names, billing addresses, passport details for international guests, flight details, dietary preferences, and credit card credentials.</p>
                  </div>
                  <div className="bg-cream/50 p-4 rounded-2xl border border-gray-100">
                    <h4 className="font-bold text-forest text-sm mb-1">Automated Telemetry</h4>
                    <p className="text-xs text-charcoal/70">IP addresses, browser signatures, geographical location data, and website usage metrics captured via secure cookies.</p>
                  </div>
                </div>
              </section>

              {/* SECTION 2 */}
              <section id="how-we-use" className="scroll-mt-28 bg-white p-8 sm:p-10 rounded-3xl border border-gray-200/80 shadow-sm space-y-4">
                <div className="flex items-center gap-3 text-forest mb-2">
                  <div className="w-10 h-10 rounded-xl bg-forest/10 flex items-center justify-center text-forest font-bold">
                    02
                  </div>
                  <h2 className="text-2xl font-serif font-bold">How We Use Your Information</h2>
                </div>

                <p>
                   All collected data is strictly utilized to facilitate seamless hotel experiences, fulfill legal obligations, and tailor personalized stay itineraries.
                </p>

                <ul className="space-y-2 text-sm pt-2">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 size={16} className="text-gold shrink-0 mt-0.5" />
                    <span>Processing accommodation reservations and private charter transfers.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 size={16} className="text-gold shrink-0 mt-0.5" />
                    <span>Customizing luxury amenities, dining menus, and spa treatments to your preferences.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 size={16} className="text-gold shrink-0 mt-0.5" />
                    <span>Maintaining mandatory hotel guest registries in compliance with local authorities.</span>
                  </li>
                </ul>
              </section>

              {/* SECTION 3 */}
              <section id="data-sharing" className="scroll-mt-28 bg-white p-8 sm:p-10 rounded-3xl border border-gray-200/80 shadow-sm space-y-4">
                <div className="flex items-center gap-3 text-forest mb-2">
                  <div className="w-10 h-10 rounded-xl bg-forest/10 flex items-center justify-center text-forest font-bold">
                    03
                  </div>
                  <h2 className="text-2xl font-serif font-bold">Data Sharing & Third-Party Disclosure</h2>
                </div>

                <p>
                  We explicitly <strong>do not sell, rent, or trade</strong> your personal information to third-party marketers. Data is only shared with trusted service vendors operating under strict non-disclosure contracts.
                </p>

                <div className="flex flex-wrap gap-3 pt-2">
                  <span className="px-3.5 py-1.5 rounded-full bg-cream text-forest text-xs font-semibold border border-gray-200">Payment Gateway Partners</span>
                  <span className="px-3.5 py-1.5 rounded-full bg-cream text-forest text-xs font-semibold border border-gray-200">Helicopter Charter Operations</span>
                  <span className="px-3.5 py-1.5 rounded-full bg-cream text-forest text-xs font-semibold border border-gray-200">Emergency Medical Providers</span>
                </div>
              </section>

              {/* SECTION 4 */}
              <section id="data-security" className="scroll-mt-28 bg-white p-8 sm:p-10 rounded-3xl border border-gray-200/80 shadow-sm space-y-4">
                <div className="flex items-center gap-3 text-forest mb-2">
                  <div className="w-10 h-10 rounded-xl bg-forest/10 flex items-center justify-center text-forest font-bold">
                    04
                  </div>
                  <h2 className="text-2xl font-serif font-bold">Security Protocols</h2>
                </div>

                <p>
                  Our digital systems employ enterprise-grade 256-bit SSL encryption, restricted role-based database access, and continuous intrusion monitoring to safeguard guest records against unauthorized access.
                </p>
              </section>

              {/* SECTION 5 */}
              <section id="your-rights" className="scroll-mt-28 bg-white p-8 sm:p-10 rounded-3xl border border-gray-200/80 shadow-sm space-y-4">
                <div className="flex items-center gap-3 text-forest mb-2">
                  <div className="w-10 h-10 rounded-xl bg-forest/10 flex items-center justify-center text-forest font-bold">
                    05
                  </div>
                  <h2 className="text-2xl font-serif font-bold">Your Privacy Rights (GDPR & CCPA)</h2>
                </div>

                <p>
                  Regardless of your residency, Safari Hotel extends full international data rights to all guests:
                </p>

                <div className="grid sm:grid-cols-3 gap-4 pt-2 text-xs">
                  <div className="p-4 bg-cream/40 rounded-2xl border border-gray-200/60">
                    <UserCheck className="w-5 h-5 text-gold mb-2" />
                    <strong className="block text-forest text-sm mb-1">Right to Access</strong>
                    <span>Request a complete copy of all personal records held by our estate.</span>
                  </div>
                  <div className="p-4 bg-cream/40 rounded-2xl border border-gray-200/60">
                    <Server className="w-5 h-5 text-gold mb-2" />
                    <strong className="block text-forest text-sm mb-1">Right to Deletion</strong>
                    <span>Instruct our compliance team to erase your non-regulatory personal data.</span>
                  </div>
                  <div className="p-4 bg-cream/40 rounded-2xl border border-gray-200/60">
                    <Lock className="w-5 h-5 text-gold mb-2" />
                    <strong className="block text-forest text-sm mb-1">Opt-Out Control</strong>
                    <span>Withdraw consent for promotional bulletins or tailored communications at any time.</span>
                  </div>
                </div>
              </section>

              {/* SECTION 6 */}
              <section id="contact" className="scroll-mt-28 bg-white p-8 sm:p-10 rounded-3xl border border-gray-200/80 shadow-sm space-y-6">
                <div className="flex items-center gap-3 text-forest">
                  <div className="w-10 h-10 rounded-xl bg-forest/10 flex items-center justify-center text-forest font-bold">
                    06
                  </div>
                  <h2 className="text-2xl font-serif font-bold">Data Protection Officer</h2>
                </div>

                <p className="text-sm">
                  To exercise your rights or submit legal inquiries regarding data privacy, please contact our Data Governance Office directly:
                </p>

                <div className="bg-cream/60 p-6 rounded-2xl border border-gold/30 space-y-3 text-sm">
                  <div className="flex items-center gap-3 text-forest font-medium">
                    <Mail size={16} className="text-gold" />
                    <span>privacy@safarihotel.com</span>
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

            {/* Bottom Actions */}
            <div className="pt-6 flex flex-wrap gap-4">
              <Link 
                href="/terms" 
                className="inline-flex items-center gap-2 bg-forest text-gold px-8 py-4 rounded-full font-bold text-sm hover:bg-gold hover:text-forest transition-all shadow-md"
              >
                <span>Terms of Service</span>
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