"use client";

import Link from "next/link";
import { Calendar, MapPin, Users, Sparkles, ArrowRight, Image as ImageIcon } from "lucide-react";
import SectionHeading from "@/app/components/SectionHeading";

const PAST_EVENTS = [
  {
    id: "wedding-gala-2025",
    title: "Grand Wedding Gala",
    date: "December 15, 2025",
    category: "Wedding",
    location: "The Grand Savanna Lawn",
    excerpt: "A stunning sunset ceremony followed by an elegant reception under the stars for 180 guests.",
    image: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80",
    featured: true,
  },
  {
    id: "conservation-forum-2025",
    title: "Wildlife Conservation Forum",
    date: "November 08, 2025",
    category: "Education",
    location: "Acacia Executive Boardroom",
    excerpt: "International researchers and park rangers gathered to discuss ecosystem preservation and sustainable eco-tourism.",
    image: "https://images.unsplash.com/photo-1551632811-561732d5469e?auto=format&fit=crop&w=1200&q=80",
    featured: true,
  },
  {
    id: "boma-feast-2025",
    title: "Traditional Boma Bush Feast",
    date: "October 22, 2025",
    category: "Culture & Dining",
    location: "Open-Air Savanna Boma",
    excerpt: "An evening of open-fire cooking, live Maasai acoustic performances, and gourmet wood-fired cuisine.",
    image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1200&q=80",
    featured: false,
  },
  {
    id: "corporate-summit-2025",
    title: "Executive Corporate Summit",
    date: "September 30, 2025",
    category: "Corporate",
    location: "Acacia Executive Boardroom",
    excerpt: "A high-profile executive retreat featuring keynote speakers, team-building workshops, and strategic planning sessions.",
    image: "https://images.unsplash.com/photo-1544531586-fde5298cdd40?auto=format&fit=crop&w=1200&q=80",
    featured: false,
  },
  {
    id: "anniversary-celebration-2025",
    title: "Diamond Anniversary Celebration",
    date: "August 14, 2025",
    category: "Private Celebration",
    location: "The Boma Sunset Lounge",
    excerpt: "An intimate 25th anniversary celebration with close family and friends, featuring personalized decor and gourmet dining.",
    image: "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=1200&q=80",
    featured: false,
  },
  {
    id: "charity-gala-2025",
    title: "Annual Charity Gala Dinner",
    date: "July 05, 2025",
    category: "Charity",
    location: "The Grand Savanna Lawn",
    excerpt: "A formal gala dinner raising funds for local community projects, with live entertainment and a silent auction.",
    image: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1200&q=80",
    featured: false,
  },
];

export default function EventsPage() {
  const featuredEvents = PAST_EVENTS.filter((e) => e.featured);
  const regularEvents = PAST_EVENTS.filter((e) => !e.featured);

  return (
    <main className="bg-cream min-h-screen pt-20 font-sans selection:bg-gold selection:text-forest">
      {/* ================= HERO SECTION ================= */}
      <section className="relative bg-forest py-24 text-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-forest/80 to-forest z-10" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-gold/15 via-transparent to-transparent z-10" />
        <div className="relative z-20 max-w-4xl mx-auto px-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-gold text-xs font-semibold tracking-[0.25em] uppercase mb-6">
            <ImageIcon size={14} />
            <span>Event Journal</span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-serif font-bold text-white tracking-tight mb-6">
            Past Events & Moments
          </h1>
          <p className="text-base sm:text-lg text-white/80 max-w-2xl mx-auto leading-relaxed">
            Relive the magic of our most memorable gatherings, from grand weddings and corporate summits to cultural nights and charity galas.
          </p>
        </div>
      </section>

      {/* ================= FEATURED EVENTS ================= */}
      {featuredEvents.length > 0 && (
        <section className="py-24">
          <div className="max-w-7xl mx-auto px-6">
            <SectionHeading
              eyebrow="Highlights"
              title="Featured Moments"
              subtitle="Our most celebrated events from recent months."
              align="center"
            />

            <div className="grid md:grid-cols-2 gap-8 mt-12">
              {featuredEvents.map((event) => (
                <Link
                  key={event.id}
                  href={`/events/${event.id}`}
                  className="group relative bg-white rounded-3xl overflow-hidden border border-gray-200 shadow-sm hover:shadow-xl transition-all duration-300"
                >
                  <div className="relative h-64 sm:h-72 overflow-hidden">
                    <img
                      src={event.image}
                      alt={event.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 rounded-full bg-gold text-forest text-[10px] font-bold tracking-widest uppercase">
                        {event.category}
                      </span>
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 p-6">
                      <div className="flex items-center gap-3 text-white/80 text-xs mb-2">
                        <Calendar size={14} className="text-gold" />
                        <span>{event.date}</span>
                      </div>
                      <h3 className="text-xl sm:text-2xl font-serif font-bold text-white mb-2 group-hover:text-gold transition-colors">
                        {event.title}
                      </h3>
                      <p className="text-white/70 text-sm line-clamp-2">{event.excerpt}</p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ================= EVENT GALLERY / PUBLISHING GRID ================= */}
      <section className="py-24 bg-white border-y border-gray-200/60">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            eyebrow="Archive"
            title="Event Journal"
            subtitle="Browse all past events, celebrations, and gatherings hosted at Safari Hotel."
            align="center"
          />

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
            {regularEvents.map((event) => (
              <article
                key={event.id}
                className="group bg-cream/40 rounded-3xl overflow-hidden border border-gray-200/80 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col"
              >
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={event.image}
                    alt={event.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <div className="absolute top-3 left-3">
                    <span className="px-2.5 py-1 rounded-full bg-white/90 text-forest text-[10px] font-bold tracking-widest uppercase">
                      {event.category}
                    </span>
                  </div>
                </div>

                <div className="p-6 flex flex-col flex-1">
                  <div className="flex items-center gap-3 text-xs text-charcoal/60 mb-3">
                    <span className="flex items-center gap-1">
                      <Calendar size={13} className="text-gold" />
                      {event.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin size={13} className="text-gold" />
                      {event.location}
                    </span>
                  </div>

                  <h3 className="text-lg font-serif font-bold text-forest mb-2 group-hover:text-gold transition-colors">
                    {event.title}
                  </h3>
                  <p className="text-charcoal/70 text-sm leading-relaxed mb-4 flex-1">{event.excerpt}</p>

                  <Link
                    href={`/events/${event.id}`}
                    className="inline-flex items-center gap-2 text-xs font-bold text-forest uppercase tracking-wider hover:text-gold transition-colors pt-3 border-t border-gray-200/60"
                  >
                    <span>View Gallery</span>
                    <ArrowRight size={14} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ================= BOTTOM CONCIERGE CTA ================= */}
      <section className="py-20 bg-forest text-center text-white relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-6 space-y-6 relative z-10">
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-white">
            Planning Your Own Event?
          </h2>
          <p className="text-white/70 max-w-xl mx-auto text-sm sm:text-base leading-relaxed">
            Let us create an unforgettable experience for your special occasion. Our events team is ready to bring your vision to life.
          </p>
          <div className="pt-2">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-gold text-forest px-8 py-4 rounded-full font-bold text-xs uppercase tracking-widest hover:bg-white transition-all shadow-md"
            >
              <span>Contact Events Team</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
