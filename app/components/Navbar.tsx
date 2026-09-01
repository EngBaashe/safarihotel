"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { 
  Menu, 
  X, 
  ChevronDown, 
  Phone, 
  MapPin, 
  Sparkles, 
  Calendar,
  Globe,
  ArrowRight
} from "lucide-react";

const NAV_ITEMS = [
  { href: "/", label: "Home" },
   { 
    label: "Accommodations", 
    href: "/rooms",
    noPage: true, // no standalone /rooms page exists — label just toggles the dropdown
    dropdown: [
      { label: "VIP Side", href: "/rooms/vip-side", desc: "2 Suites, 28 Standard Rooms" },
      { label: "Guest House", href: "/rooms/guest-house", desc: "13 Standard Rooms" },
      { label: "Old Side", href: "/rooms/old-side", desc: "1 Suite, 28 Standard Rooms" },
    ] 
  },
   { 
    label: "Services", 
    href: "/services",
    dropdown: [
      { label: "Fine Dining", href: "/services/dining", desc: "Michelin-starred culinary experiences" },
      { label: "Fitness & Swimming", href: "/services/fitness", desc: "Infinity pool and gym facilities" },
      { label: "Weddings", href: "/services/weddings", desc: "Bespoke wedding planning and venues" },
    ]
  },
  { href: "/events", label: "Events" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [expandedMobileSection, setExpandedMobileSection] = useState<string | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => { document.body.style.overflow = "unset"; };
  }, [isOpen]);

  const toggleMobileAccordion = (label: string) => {
    setExpandedMobileSection(prev => prev === label ? null : label);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 font-sans">
      
      {/* ================= DESKTOP TOP BAR ================= */}
      <div 
        className={`bg-forest text-white/90 text-xs transition-all duration-300 border-b border-white/10 hidden lg:block ${
          scrolled ? "-translate-y-full opacity-0 max-h-0 py-0 overflow-hidden" : "translate-y-0 opacity-100 py-2.5 max-h-12"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-6">
            <a href="tel:+252573333" className="flex items-center gap-2 hover:text-[#E2C071] transition-colors">
              <Phone size={13} className="text-[#E2C071]" />
              <span className="font-medium">+252 5 73333</span>
            </a>
            <span className="flex items-center gap-2 text-white/80">
              <MapPin size={13} className="text-[#E2C071]" />
              <span>JigJiga yar, Hargeisa</span>
            </span>
          </div>

          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5 text-[#E2C071] font-semibold tracking-widest uppercase text-[10px]">
              <Sparkles size={12} /> 5-Star Luxury Resort
            </span>
            <div className="flex items-center gap-1 cursor-pointer hover:text-[#E2C071] transition-colors font-medium">
              <Globe size={13} />
              <span>EN</span>
              <ChevronDown size={12} />
            </div>
          </div>
        </div>
      </div>

      {/* ================= MOBILE ANNOUNCEMENT TOP BANNER ================= */}
      <div 
        className={`lg:hidden bg-forest text-white/90 transition-all duration-300 border-b border-white/10 ${
          scrolled ? "-translate-y-full opacity-0 max-h-0 py-0 overflow-hidden" : "translate-y-0 opacity-100 py-2 px-4"
        }`}
      >
        <div className="flex items-center justify-between text-[11px] font-medium">
          <a href="tel:+252573333" className="flex items-center gap-1.5 hover:text-[#E2C071] transition-colors">
            <Phone size={12} className="text-[#E2C071] shrink-0" />
            <span>+252 5 73333</span>
          </a>
          <span className="flex items-center gap-1 text-[#E2C071] uppercase tracking-wider text-[10px] font-semibold">
            <Sparkles size={11} /> Luxury Resort
          </span>
        </div>
      </div>

      {/* ================= MAIN BRAND NAVBAR ================= */}
      <nav 
        className={`relative z-50 w-full transition-all duration-300 bg-[#FAF8F5]/95 backdrop-blur-md border-b ${
          scrolled 
            ? "shadow-md shadow-black/5 py-3 border-gray-200/80 bg-white/95" 
            : "py-3.5 sm:py-4 border-gray-200/60"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex justify-between items-center">
          
          {/* Logo Brand Identity */}
          <Link href="/" onClick={() => setIsOpen(false)} className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-forest flex items-center justify-center shadow-md group-hover:bg-[#9A7B38] transition-colors duration-300 shrink-0">
              <Image 
                src="/images/SafariLogo.svg" 
                alt="Safari Hotel" 
                width={32} 
                height={32} 
                className="transition-all duration-300"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-lg sm:text-xl tracking-wider uppercase text-forest font-serif group-hover:text-[#9A7B38] transition-colors leading-tight">
                Safari Hotel
              </span>
              <span className="text-[9px] tracking-[0.22em] uppercase text-charcoal/60 font-semibold">
                Resort & Spa
              </span>
            </div>
          </Link>

      {/* Desktop Navigation Links */}
      <div className="hidden lg:flex gap-8 items-center">
        {NAV_ITEMS.map((item) => {
          const isActive = pathname === item.href;
          const hasDropdown = Boolean(item.dropdown);

          return (
            <div 
              key={item.label}
              className="relative"
              onMouseEnter={() => hasDropdown && setActiveDropdown(item.label)}
              onMouseLeave={() => hasDropdown && setActiveDropdown(null)}
            >
              {hasDropdown ? (
                item.noPage ? (
                  /* No standalone page for this item — whole label + chevron just toggles the flyout */
                  <button
                    type="button"
                    onClick={() =>
                      setActiveDropdown(activeDropdown === item.label ? null : item.label)
                    }
                    className={`flex items-center gap-1.5 text-sm tracking-wide font-medium py-2 transition-colors duration-200 relative ${
                      isActive ? "text-[#9A7B38] font-bold" : "text-forest hover:text-[#9A7B38]"
                    }`}
                  >
                    {item.label}
                    <ChevronDown 
                      size={14} 
                      className={`transition-transform duration-200 ${
                        activeDropdown === item.label ? "rotate-180 text-[#9A7B38]" : "text-forest/50"
                      }`} 
                    />
                    {isActive && (
                      <span className="absolute bottom-0 left-0 w-full h-0.5 bg-[#9A7B38] rounded-full" />
                    )}
                  </button>
                ) : (
                  <div
                    className={`flex items-center gap-1 text-sm tracking-wide font-medium py-2 transition-colors duration-200 relative ${
                      isActive ? "text-[#9A7B38] font-bold" : "text-forest"
                    }`}
                  >
                    {/* Clickable label -> navigates to parent page */}
                    <Link
                      href={item.href}
                      className="hover:text-[#9A7B38] transition-colors duration-200"
                    >
                      {item.label}
                    </Link>

                    {/* Separate chevron button -> toggles flyout only */}
                    <button
                      type="button"
                      onClick={() =>
                        setActiveDropdown(activeDropdown === item.label ? null : item.label)
                      }
                      aria-label={`Toggle ${item.label} menu`}
                      className="p-0.5 -mr-1 rounded hover:text-[#9A7B38] transition-colors"
                    >
                      <ChevronDown 
                        size={14} 
                        className={`transition-transform duration-200 ${
                          activeDropdown === item.label ? "rotate-180 text-[#9A7B38]" : "text-forest/50"
                        }`} 
                      />
                    </button>

                    {isActive && (
                      <span className="absolute bottom-0 left-0 w-full h-0.5 bg-[#9A7B38] rounded-full" />
                    )}
                  </div>
                )
              ) : (
                <Link
                  href={item.href}
                  className={`flex items-center gap-1.5 text-sm tracking-wide font-medium py-2 transition-colors duration-200 relative ${
                    isActive ? "text-[#9A7B38] font-bold" : "text-forest hover:text-[#9A7B38]"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 w-full h-0.5 bg-[#9A7B38] rounded-full" />
                  )}
                </Link>
              )}

                  {/* Desktop Dropdown Flyout */}
                  {hasDropdown && activeDropdown === item.label && (
                    <div className="absolute top-full left-0 w-72 pt-2 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                      <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-2.5 grid gap-1">
                        {item.dropdown?.map((subItem) => (
                          <Link
                            key={subItem.href}
                            href={subItem.href}
                            className="p-3 rounded-xl hover:bg-forest/5 transition-colors group/sub"
                          >
                            <div className="text-sm font-semibold text-forest group-hover/sub:text-[#9A7B38] transition-colors">
                              {subItem.label}
                            </div>
                            <div className="text-xs text-charcoal/60 mt-0.5 font-normal">
                              {subItem.desc}
                            </div>
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Call To Action (Desktop) */}
          <div className="hidden lg:flex items-center gap-4">
            <Link
              href="/book"
              className="inline-flex items-center justify-center gap-2 bg-[#9A7B38] text-white px-7 py-2.5 rounded-full font-bold text-xs uppercase tracking-widest transition-all duration-300 shadow-md shadow-[#9A7B38]/20 hover:bg-forest hover:text-white hover:shadow-xl active:scale-95 group"
            >
              <Calendar size={15} className="transition-transform group-hover:scale-110 text-[#F5E6C8]" />
              <span>Book Your Stay</span>
            </Link>
          </div>

          {/* Mobile Toggle Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle Mobile Navigation"
            className="lg:hidden text-forest p-2.5 -mr-2 rounded-xl active:bg-forest/10 transition-colors flex items-center justify-center"
          >
            {isOpen ? <X size={26} className="text-forest" /> : <Menu size={26} className="text-forest" />}
          </button>
        </div>
      </nav>

      {/* ================= SOFT & LUXURIOUS MOBILE MENU DRAWER ================= */}
      {isOpen && (
        <div className="lg:hidden fixed inset-0 z-40 bg-forest/40 backdrop-blur-md transition-all">
          <div className="bg-[#FAF8F5] w-full h-[100dvh] pt-20 pb-8 px-5 flex flex-col justify-between overflow-y-auto animate-in fade-in duration-300">
            
            {/* Nav Section Wrapper */}
            <div className="space-y-4 pt-2">
              
              {/* Category Header Badge */}
              <div className="flex items-center justify-between px-2 pb-1 border-b border-forest/10">
                <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#9A7B38]">
                  Navigation Menu
                </span>
                <span className="text-[10px] uppercase font-semibold text-forest/50 tracking-widest">
                  Safari Resort
                </span>
              </div>

              {/* Navigation Items in Soft Cards */}
              <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-3 border border-gray-200/60 shadow-sm space-y-1">
                {NAV_ITEMS.map((item) => {
                  const hasDropdown = Boolean(item.dropdown);
                  const isExpanded = expandedMobileSection === item.label;
                  const isActive = pathname === item.href;

                  return (
                    <div key={item.label} className="border-b border-gray-100/80 last:border-none">
                      {hasDropdown ? (
                        <div>
                          <div className="w-full py-1.5 px-3 flex justify-between items-center">
                            {item.noPage ? (
                              /* No standalone page — label also just toggles the accordion */
                              <button
                                type="button"
                                onClick={() => toggleMobileAccordion(item.label)}
                                className={`flex-1 py-2 text-left text-base font-serif font-bold transition-colors ${
                                  isActive ? "text-[#9A7B38]" : "text-forest hover:text-[#9A7B38]"
                                }`}
                              >
                                {item.label}
                              </button>
                            ) : (
                              /* Clickable label -> navigates to the parent page and closes menu */
                              <Link
                                href={item.href}
                                onClick={() => setIsOpen(false)}
                                className={`flex-1 py-2 text-left text-base font-serif font-bold transition-colors ${
                                  isActive ? "text-[#9A7B38]" : "text-forest hover:text-[#9A7B38]"
                                }`}
                              >
                                {item.label}
                              </Link>
                            )}

                            {/* Separate chevron button -> only opens/closes accordion */}
                            <button
                              type="button"
                              onClick={() => toggleMobileAccordion(item.label)}
                              aria-label={`Toggle ${item.label} submenu`}
                              className="p-2.5 -mr-1 rounded-xl active:bg-forest/10 transition-colors"
                            >
                              <ChevronDown 
                                size={18} 
                                className={`text-[#9A7B38] transition-transform duration-300 ${
                                  isExpanded ? "rotate-180" : ""
                                }`} 
                              />
                            </button>
                          </div>

                          {/* Soft Mobile Submenu Accordion */}
                          {isExpanded && (
                            <div className="pb-3 pl-3 pr-2 space-y-2 bg-[#FAF8F5] rounded-2xl p-3 my-1 border border-gray-200/50">
                              {item.dropdown?.map((sub) => (
                                <Link
                                  key={sub.href}
                                  href={sub.href}
                                  onClick={() => setIsOpen(false)}
                                  className="flex items-center justify-between text-xs font-semibold text-charcoal/80 hover:text-forest py-2 px-2 rounded-xl hover:bg-white transition-all"
                                >
                                  <span>{sub.label}</span>
                                  <ArrowRight size={13} className="text-[#9A7B38]" />
                                </Link>
                              ))}
                            </div>
                          )}
                        </div>
                      ) : (
                        <Link
                          href={item.href}
                          onClick={() => setIsOpen(false)}
                          className={`block py-3.5 px-3 text-base font-serif font-bold transition-colors ${
                            isActive ? "text-[#9A7B38]" : "text-forest hover:text-[#9A7B38]"
                          }`}
                        >
                          {item.label}
                        </Link>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Bottom Enterprise Action Card */}
            <div className="pt-4 space-y-4 border-t border-forest/10 mt-6">
              
              {/* Primary Booking Button */}
              <Link
                href="/book"
                onClick={() => setIsOpen(false)}
                className="w-full bg-forest text-white text-center py-4 rounded-2xl font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2.5 shadow-lg shadow-forest/20 active:scale-[0.98] transition-all border border-forest"
              >
                <Calendar size={16} className="text-[#E2C071]" />
                <span className="text-[#E2C071]">Book Your Stay</span>
              </Link>

              {/* Quick Contact Soft Buttons */}
              <div className="grid grid-cols-2 gap-3">
                <a 
                  href="tel:+252573333" 
                  className="flex items-center justify-center gap-2 p-3 rounded-2xl bg-white border border-gray-200/80 text-xs font-semibold text-forest shadow-xs active:bg-gray-100 transition-all"
                >
                  <Phone size={14} className="text-[#9A7B38] shrink-0" />
                  <span>Call Reception</span>
                </a>

                <div className="flex items-center justify-center gap-2 p-3 rounded-2xl bg-white border border-gray-200/80 text-xs font-semibold text-forest shadow-xs">
                  <MapPin size={14} className="text-[#9A7B38] shrink-0" />
                  <span className="truncate">Hargeisa, SOM</span>
                </div>
              </div>

              {/* Brand Footer Metadata */}
              <div className="flex items-center justify-between text-[11px] text-charcoal/50 font-medium px-2 pt-1">
                <span>© 2026 Safari Hotel & Resort</span>
                <div className="flex items-center gap-1 text-forest font-semibold cursor-pointer">
                  <Globe size={12} className="text-[#9A7B38]" />
                  <span>English (EN)</span>
                </div>
              </div>

            </div>

          </div>
        </div>
      )}

    </header>
  );
}