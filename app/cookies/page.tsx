"use client";

import { useState } from "react";
import Link from "next/link";
import { 
  Cookie, 
  Shield, 
  Eye, 
  FileText, 
  ArrowRight, 
  Check, 
  Lock, 
  Sliders, 
  BarChart3, 
  Target, 
  Settings,
  CheckCircle2 
} from "lucide-react";
import SectionHeading from "@/app/components/SectionHeading";

interface CookieCategory {
  id: "essential" | "performance" | "functional" | "marketing";
  title: string;
  icon: React.ElementType;
  description: string;
  required: boolean;
}

const COOKIE_TYPES: CookieCategory[] = [
  {
    id: "essential",
    title: "Essential & Security Cookies",
    icon: Lock,
    description: "Required for core website operations, secure room reservations, load balancing, and guest session authentication. These cannot be disabled.",
    required: true,
  },
  {
    id: "performance",
    title: "Performance & Analytics",
    icon: BarChart3,
    description: "Collect anonymized telemetry to help us measure site traffic, optimize room reservation workflows, and improve overall user experience.",
    required: false,
  },
  {
    id: "functional",
    title: "Functional & Personalization",
    icon: Sliders,
    description: "Remember your currency selections, preferred suite views, and language settings to deliver a tailored luxury browsing experience.",
    required: false,
  },
  {
    id: "marketing",
    title: "Targeted Marketing & Offers",
    icon: Target,
    description: "Allow us and verified luxury hospitality partners to present personalized estate offers, package promotions, and relevant announcements.",
    required: false,
  },
];

const BROWSER_GUIDES = [
  { name: "Google Chrome", path: "Settings → Privacy & Security → Third-party cookies" },
  { name: "Apple Safari", path: "Preferences → Privacy → Prevent cross-site tracking" },
  { name: "Mozilla Firefox", path: "Settings → Privacy & Security → Enhanced Tracking Protection" },
  { name: "Microsoft Edge", path: "Settings → Cookies & Site Permissions → Manage & delete cookies" },
];

export default function CookiesPage() {
  const [preferences, setPreferences] = useState({
    essential: true,
    performance: true,
    functional: true,
    marketing: false,
  });

  const [saved, setSaved] = useState(false);

  const togglePreference = (key: keyof typeof preferences) => {
    if (key === "essential") return;
    setPreferences((prev) => ({ ...prev, [key]: !prev[key] }));
    setSaved(false);
  };

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const handleAcceptAll = () => {
    setPreferences({
      essential: true,
      performance: true,
      functional: true,
      marketing: true,
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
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
            <Cookie size={14} />
            <span>Privacy Control</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-serif font-bold text-white tracking-tight mb-4">
            Cookie Preferences
          </h1>

          <p className="text-sm text-gold font-medium tracking-widest uppercase">
            Last Updated: September 1, 2026 • Policy Version 2.4
          </p>
        </div>
      </section>

      {/* ================= MAIN PREFERENCES CONTENT ================= */}
      <section className="py-24 relative">
        <div className="max-w-4xl mx-auto px-6 space-y-12">
          
          <SectionHeading
            eyebrow="Consent Management"
            title="Manage Your Digital Footprint"
            subtitle="Tailor your cookie settings below. Essential cookies remain active to guarantee secure booking operations."
            align="center"
          />

          {/* Policy Overview Card */}
          <div className="bg-white p-8 sm:p-10 rounded-3xl border border-gray-200/80 shadow-sm leading-relaxed text-charcoal/80 space-y-4">
            <h3 className="text-xl font-serif font-bold text-forest">What Are Cookies?</h3>
            <p className="text-sm sm:text-base text-charcoal/70">
              Cookies are encrypted text files placed on your browser when visiting Safari Hotel&apos;s digital platform. They allow us to store your currency choices, retain reservation drafts, and analyze visitor flows to continuously refine our online estate services.
            </p>
          </div>

          {/* Interactive Cookie Category Cards */}
          <div className="space-y-6">
            {COOKIE_TYPES.map((cookie) => {
              const IconComponent = cookie.icon;
              const isChecked = preferences[cookie.id];

              return (
                <div 
                  key={cookie.id} 
                  className={`p-6 sm:p-8 rounded-3xl border transition-all duration-300 bg-white ${
                    isChecked ? "border-gold/50 shadow-md" : "border-gray-200/80 opacity-90"
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
                    <div className="flex items-center gap-4">
                      <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${
                        cookie.required ? "bg-gold/20 text-gold" : "bg-forest/10 text-forest"
                      }`}>
                        <IconComponent size={24} />
                      </div>
                      <div>
                        <h3 className="text-xl font-serif font-bold text-forest">{cookie.title}</h3>
                        <span className="text-xs text-charcoal/50 font-medium">ID: {cookie.id}</span>
                      </div>
                    </div>

                    {/* Toggle Switch */}
                    <div className="flex items-center gap-3">
                      <span className={`text-xs font-bold tracking-wider uppercase px-3 py-1 rounded-full ${
                        cookie.required 
                          ? "bg-gold/20 text-gold border border-gold/30" 
                          : isChecked 
                          ? "bg-forest/10 text-forest border border-forest/20"
                          : "bg-gray-100 text-charcoal/50"
                      }`}>
                        {cookie.required ? "Strictly Necessary" : isChecked ? "Enabled" : "Disabled"}
                      </span>

                      <button
                        type="button"
                        onClick={() => togglePreference(cookie.id)}
                        disabled={cookie.required}
                        aria-label={`Toggle ${cookie.title}`}
                        className={`relative inline-flex h-7 w-14 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                          cookie.required 
                            ? "bg-gold/40 cursor-not-allowed" 
                            : isChecked 
                            ? "bg-forest" 
                            : "bg-gray-300"
                        }`}
                      >
                        <span
                          className={`pointer-events-none inline-block h-6 w-6 transform rounded-full bg-white shadow-md ring-0 transition duration-200 ease-in-out ${
                            isChecked ? "translate-x-7" : "translate-x-0"
                          }`}
                        />
                      </button>
                    </div>
                  </div>

                  <p className="text-charcoal/70 text-sm leading-relaxed border-t border-gray-100 pt-4">
                    {cookie.description}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Action Bar */}
          <div className="bg-forest p-6 sm:p-8 rounded-3xl text-white flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl">
            <div>
              <h4 className="text-lg font-serif font-bold text-gold">Save Your Preferences</h4>
              <p className="text-cream/70 text-xs mt-1">
                Your selected cookie settings will be stored for 12 months.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
              <button
                type="button"
                onClick={handleAcceptAll}
                className="flex-1 sm:flex-none bg-white/10 hover:bg-white/20 border border-white/20 text-white px-6 py-3 rounded-full text-xs font-bold uppercase tracking-wider transition-all"
              >
                Accept All
              </button>
              <button
                type="button"
                onClick={handleSave}
                className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 bg-gold text-forest px-8 py-3 rounded-full text-xs font-bold uppercase tracking-wider hover:bg-white transition-all shadow-md"
              >
                {saved ? (
                  <>
                    <CheckCircle2 size={16} />
                    <span>Saved!</span>
                  </>
                ) : (
                  <span>Save Selection</span>
                )}
              </button>
            </div>
          </div>

          {/* Browser Configuration Guide Card */}
          <div className="bg-white p-8 sm:p-10 rounded-3xl border border-gray-200/80 shadow-sm space-y-6">
            <div className="flex items-center gap-3 text-forest">
              <Settings className="text-gold" size={24} />
              <h3 className="text-xl font-serif font-bold">Manual Browser Controls</h3>
            </div>
            
            <p className="text-charcoal/70 text-sm leading-relaxed">
              In addition to our preference panel, you can adjust or block cookies directly within your web browser settings at any time:
            </p>

            <div className="grid sm:grid-cols-2 gap-4">
              {BROWSER_GUIDES.map((browser, idx) => (
                <div key={idx} className="bg-cream/40 p-4 rounded-2xl border border-gray-200/60 space-y-1">
                  <p className="font-bold text-forest text-sm flex items-center gap-2">
                    <Check size={14} className="text-gold" />
                    {browser.name}
                  </p>
                  <p className="text-xs text-charcoal/70 pl-5 font-mono">{browser.path}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Footer Navigation Action Links */}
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