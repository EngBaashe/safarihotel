import Link from "next/link";
import { 
  Eye, 
  Shield, 
  FileText, 
  ArrowRight, 
  Keyboard, 
  Headphones, 
  Palette, 
  Type, 
  Mail, 
  Phone, 
  MapPin, 
  CheckCircle2, 
  Sparkles 
} from "lucide-react";
import SectionHeading from "@/app/components/SectionHeading";

const FEATURES = [
  {
    icon: Keyboard,
    title: "Keyboard Navigation",
    description: "Fully interactive using standard keyboard controls. Tab order follows logical document structure, with visible focus indicators across all links, forms, and interactive widgets.",
  },
  {
    icon: Headphones,
    title: "Screen Reader Support",
    description: "Engineered with semantic HTML5 elements and ARIA roles. All images feature descriptive alternative text, and status updates are announced dynamically for assistive technologies.",
  },
  {
    icon: Palette,
    title: "Color Contrast & Perception",
    description: "Text and interactive controls strictly adhere to WCAG 2.1 AA contrast thresholds (minimum 4.5:1 ratio) to ensure legibility across diverse visual conditions and color blindness.",
  },
  {
    icon: Type,
    title: "Fluid Layout & Text Resizing",
    description: "Supports browser scaling up to 200% without loss of content, clipped text, or broken layouts, maintaining full visual clarity across all screen viewports.",
  },
];

export default function AccessibilityPage() {
  return (
    <main className="bg-cream min-h-screen pt-20 font-sans selection:bg-gold selection:text-forest">
      
      {/* ================= HERO SECTION ================= */}
      <section className="relative bg-forest py-24 text-center overflow-hidden">
        {/* Dark Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-forest/80 to-forest z-10" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-gold/15 via-transparent to-transparent z-10" />

        <div className="relative z-20 max-w-4xl mx-auto px-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-gold text-xs font-semibold tracking-[0.25em] uppercase mb-6">
            <Eye size={14} />
            <span>Universal Access</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-serif font-bold text-white tracking-tight mb-4">
            Accessibility Statement
          </h1>

          <p className="text-sm text-gold font-medium tracking-widest uppercase">
            Last Updated: September 1, 2026 • WCAG 2.1 AA Standard
          </p>
        </div>
      </section>

      {/* ================= MAIN ACCESSIBILITY CONTENT ================= */}
      <section className="py-24 relative">
        <div className="max-w-4xl mx-auto px-6 space-y-12">
          
          <SectionHeading
            eyebrow="Inclusive Hospitality"
            title="Committed to Accessibility"
            subtitle="Safari Hotel is dedicated to providing an exceptional digital experience for all guests, regardless of technology or physical ability."
            align="center"
          />

          {/* WCAG 2.1 Commitment Card */}
          <div className="bg-white p-8 sm:p-10 rounded-3xl border border-gray-200/80 shadow-sm leading-relaxed text-charcoal/80 space-y-4">
            <div className="flex items-center gap-3 text-forest mb-2">
              <Sparkles className="text-gold" size={24} />
              <h2 className="text-xl font-serif font-bold">Web Content Accessibility Guidelines (WCAG)</h2>
            </div>
            <p className="text-sm sm:text-base text-charcoal/70">
              We continually optimize our digital interface to conform with the Web Content Accessibility Guidelines (WCAG) 2.1 at Level AA. These international benchmarks define methods to make web content more accessible for people with sensory, cognitive, and mobility impairments.
            </p>
          </div>

          {/* Features Grid */}
          <div className="space-y-6">
            <h2 className="text-2xl font-serif font-bold text-forest">Digital Accessibility Features</h2>
            
            <div className="grid sm:grid-cols-2 gap-6">
              {FEATURES.map((feature, index) => {
                const IconComponent = feature.icon;
                return (
                  <div 
                    key={index} 
                    className="bg-white p-8 rounded-3xl border border-gray-200/80 shadow-sm space-y-4 hover:border-gold/50 transition-all duration-300"
                  >
                    <div className="w-12 h-12 rounded-2xl bg-gold/20 flex items-center justify-center text-forest">
                      <IconComponent size={24} className="text-forest" />
                    </div>
                    <h3 className="text-xl font-serif font-bold text-forest">{feature.title}</h3>
                    <p className="text-charcoal/70 text-sm leading-relaxed">{feature.description}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Feedback & Assistance Section */}
          <div className="bg-white p-8 sm:p-10 rounded-3xl border border-gray-200/80 shadow-sm space-y-6">
            <div className="space-y-2">
              <h2 className="text-2xl font-serif font-bold text-forest">Feedback & Accessibility Support</h2>
              <p className="text-charcoal/70 text-sm sm:text-base leading-relaxed">
                We welcome your feedback on the accessibility of Safari Hotel’s digital services. If you experience barriers while placing a room reservation or navigating our site, please let us know:
              </p>
            </div>

            <div className="bg-cream/60 p-6 rounded-2xl border border-gold/30 space-y-3 text-sm">
              <div className="flex items-center gap-3 text-forest font-medium">
                <Mail size={16} className="text-gold" />
                <span>accessibility@safarihotel.com</span>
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
          </div>

          {/* Ongoing Efforts Card */}
          <div className="bg-forest p-8 sm:p-10 rounded-3xl text-white shadow-xl space-y-4">
            <div className="flex items-center gap-3 text-gold">
              <CheckCircle2 size={24} />
              <h2 className="text-xl font-serif font-bold text-white">Continuous Platform Audits</h2>
            </div>
            <p className="text-cream/80 text-sm leading-relaxed">
              Accessibility is an ongoing endeavor. Our software development team performs quarterly third-party accessibility audits, updates semantic components, and trains employees on inclusive design principles to ensure seamless web access for every visitor.
            </p>
          </div>

          {/* Bottom Legal Navigation Links */}
          <div className="pt-6 flex flex-wrap gap-4">
            <Link 
              href="/privacy" 
              className="inline-flex items-center gap-2 bg-forest text-gold px-8 py-4 rounded-full font-bold text-sm hover:bg-gold hover:text-forest transition-all shadow-md"
            >
              <Shield size={16} />
              <span>Privacy Policy</span>
              <ArrowRight size={16} />
            </Link>
            <Link 
              href="/terms" 
              className="inline-flex items-center gap-2 bg-white text-forest border border-gray-200 px-8 py-4 rounded-full font-bold text-sm hover:border-gold transition-all"
            >
              <FileText size={16} />
              <span>Terms of Service</span>
            </Link>
          </div>

        </div>
      </section>

    </main>
  );
}