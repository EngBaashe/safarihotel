'use client';

import Link from "next/link";
import Image from "next/image";
import { Phone, Mail, MapPin, Send, ShieldCheck, Award } from "lucide-react";

const InstagramIcon = ({ size = 16, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const FacebookIcon = ({ size = 16, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const TwitterIcon = ({ size = 16, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1-.6 2-1.3 2.8-2.1z" />
  </svg>
);

const LinkedInIcon = ({ size = 16, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export default function Footer() {
  return (
    <footer className="bg-charcoal text-cream border-t border-forest/30 font-sans">
      
      {/* Newsletter Section */}
      <div className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-12 flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="max-w-xl text-center lg:text-left">
            <span className="text-gold text-xs font-semibold tracking-widest uppercase">
              Exclusive Sanctuary Access
            </span>
            <h3 className="text-2xl font-serif font-bold text-white mt-1">
              Subscribe to Private Offers & Retreats
            </h3>
            <p className="text-sm text-cream/70 mt-2">
              Receive curated seasonal itineraries, member-only rates, and invitations to private estate events.
            </p>
          </div>

          <form 
            onSubmit={(e) => e.preventDefault()}
            className="w-full sm:w-auto flex flex-col sm:flex-row gap-3 min-w-[320px] sm:min-w-[440px]"
          >
            <input
              type="email"
              placeholder="Enter your email address"
              className="w-full bg-white/5 border border-white/15 rounded-full px-5 py-3 text-sm text-white placeholder:text-cream/40 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-all"
              required
            />
            <button
              type="submit"
              className="bg-gold text-forest hover:bg-white hover:text-forest px-6 py-3 rounded-full text-sm font-semibold tracking-wide transition-all duration-300 flex items-center justify-center gap-2 shrink-0 shadow-md"
            >
              <span>Join Club</span>
              <Send size={14} />
            </button>
          </form>
        </div>
      </div>

      {/* Main Grid Content */}
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
        
        {/* Brand & Monogram Column */}
        <div className="lg:col-span-2 space-y-6">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-lg bg-gold flex items-center justify-center shadow-md group-hover:bg-white transition-colors duration-300">
              <Image src="/images/SafariLogo.svg" alt="Safari Hotel" width={36} height={36} className="transition-all duration-300" />
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-xl tracking-wider uppercase text-white font-serif">
                Safari Hotel
              </span>
              <span className="text-[9px] tracking-[0.2em] uppercase text-gold font-medium">
                Resort & Spa
              </span>
            </div>
          </Link>

          <p className="text-sm text-cream/70 leading-relaxed max-w-sm">
            Immerse yourself in 5-star luxury amidst untamed nature. Featuring 72 bespoke suites across three private sanctuaries, Michelin-inspired dining, and holistic wellness.
          </p>

          <div className="flex items-center gap-6 pt-2 text-cream/60">
            <div className="flex items-center gap-2 text-xs">
              <Award size={18} className="text-gold" />
              <span>Forbes 5-Star 2026</span>
            </div>
            <div className="flex items-center gap-2 text-xs">
              <ShieldCheck size={18} className="text-gold" />
              <span>Eco-Certified Resort</span>
            </div>
          </div>
        </div>

        {/* Column 1: Accommodations */}
        <div>
          <h4 className="text-white text-sm font-bold tracking-wider uppercase font-serif mb-5 pb-2 border-b border-gold/20 inline-block">
            Sanctuaries
          </h4>
          <ul className="space-y-3 text-sm text-cream/75">
            {[
              { label: "VIP Side", href: "/rooms/vip-side" },
              { label: "Guest House", href: "/rooms/guest-house" },
              { label: "Old Side", href: "/rooms/old-side" },
              { label: "Fine Dining", href: "/services/dining" },
            ].map((link) => (
              <li key={link.label}>
                <Link href={link.href} className="hover:text-gold hover:translate-x-1 transition-all inline-block">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 2: Experiences */}
        <div>
          <h4 className="text-white text-sm font-bold tracking-wider uppercase font-serif mb-5 pb-2 border-b border-gold/20 inline-block">
            Resort Life
          </h4>
          <ul className="space-y-3 text-sm text-cream/75">
            {[
              { label: "Fitness & Swimming", href: "/services/fitness" },
              { label: "Michelin Fine Dining", href: "/services/dining" },
              { label: "Private Excursions", href: "/experiences" },
              { label: "Weddings", href: "/services/weddings" },
              { label: "Sustainability Program", href: "/about/sustainability" },
            ].map((link) => (
              <li key={link.label}>
                <Link href={link.href} className="hover:text-gold hover:translate-x-1 transition-all inline-block">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3: Contact & Social */}
        <div>
          <h4 className="text-white text-sm font-bold tracking-wider uppercase font-serif mb-5 pb-2 border-b border-gold/20 inline-block">
            Concierge
          </h4>
          
          <div className="space-y-3 text-sm text-cream/75 mb-6">
            <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 hover:text-gold transition-colors">
              <MapPin size={16} className="text-gold mt-1 shrink-0" />
              <span>JigJiga yar, Hargeisa, 07553</span>
            </a>
            <a href="tel:+252573333" className="flex items-center gap-3 hover:text-gold transition-colors">
              <Phone size={16} className="text-gold shrink-0" />
              <span>2 573333</span>
            </a>
            <a href="mailto:safarihotelhargeisa@hotmail.com" className="flex items-center gap-3 hover:text-gold transition-colors">
              <Mail size={16} className="text-gold shrink-0" />
              <span>safarihotelhargeisa@hotmail.com</span>
            </a>
          </div>

          <div className="flex gap-3">
            {[
              { icon: InstagramIcon, href: "https://instagram.com/safarihotel", label: "Instagram" },
              { icon: FacebookIcon, href: "https://www.facebook.com/safarihotel", label: "Facebook" },
            ].map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="w-9 h-9 rounded-full bg-white/5 hover:bg-gold hover:text-forest flex items-center justify-center text-cream transition-all duration-300 border border-white/10"
              >
                <social.icon size={16} />
              </a>
            ))}
          </div>
        </div>

      </div>

      {/* Sub-Footer Bottom Bar */}
      <div className="border-t border-white/10 bg-black/20 text-cream/50 text-xs">
        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p>© {new Date().getFullYear()} Safari Hotel & Resorts. All rights reserved.</p>
          
          <div className="flex flex-wrap gap-6">
            <Link href="/privacy" className="hover:text-gold transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-gold transition-colors">
              Terms of Service
            </Link>
            <Link href="/cookies" className="hover:text-gold transition-colors">
              Cookie Preferences
            </Link>
            <Link href="/accessibility" className="hover:text-gold transition-colors">
              Accessibility Statement
            </Link>
          </div>
        </div>
      </div>

    </footer>
  );
}