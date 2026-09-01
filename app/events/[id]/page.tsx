import Link from "next/link";
import { Calendar, MapPin, Users, ArrowLeft, ArrowRight, Image as ImageIcon, ExternalLink } from "lucide-react";

const EVENTS = [
  {
    id: "wedding-gala-2025",
    title: "Grand Wedding Gala",
    date: "December 15, 2025",
    category: "Wedding",
    location: "The Grand Savanna Lawn",
    guestCount: "180 Guests",
    excerpt: "A stunning sunset ceremony followed by an elegant reception under the stars for 180 guests.",
    image: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80",
    featured: true,
    description:
      "An enchanting winter wedding celebration hosted on our iconic Grand Savanna Lawn. The couple exchanged vows against a breathtaking sunset backdrop, followed by an elegant reception under a canopy of stars. Every detail was meticulously planned, from the floral arches adorned with native blooms to the gourmet dining experience curated by our Michelin-starred culinary team.",
    highlights: [
      "Sunset ceremony on the savanna lawn",
      "Elegant reception under the stars",
      "Custom floral arches and decor",
      "Gourmet dining by award-winning chefs",
      "Live acoustic band and DJ",
      "Professional photography & videography",
    ],
  },
  {
    id: "conservation-forum-2025",
    title: "Wildlife Conservation Forum",
    date: "November 08, 2025",
    category: "Education",
    location: "Acacia Executive Boardroom",
    guestCount: "85 Attendees",
    excerpt: "International researchers and park rangers gathered to discuss ecosystem preservation and sustainable eco-tourism.",
    image: "https://images.unsplash.com/photo-1551632811-561732d5469e?auto=format&fit=crop&w=1200&q=80",
    featured: true,
    description:
      "A thought-provoking gathering of international wildlife researchers, conservationists, and local park rangers. The forum focused on critical topics including elephant tracking, anti-poaching initiatives, and the future of sustainable eco-tourism in the region. The event fostered meaningful dialogue and established new partnerships for conservation efforts.",
    highlights: [
      "Keynote by renowned wildlife biologists",
      "Panel discussions on ecosystem preservation",
      "Networking with international conservation groups",
      "Evening safari drive for attendees",
      "Publication of conservation white paper",
    ],
  },
  {
    id: "boma-feast-2025",
    title: "Traditional Boma Bush Feast",
    date: "October 22, 2025",
    category: "Culture & Dining",
    location: "Open-Air Savanna Boma",
    guestCount: "60 Guests",
    excerpt: "An evening of open-fire cooking, live Maasai acoustic performances, and gourmet wood-fired cuisine.",
    image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1200&q=80",
    featured: false,
    description:
      "An immersive cultural evening celebrating the rich heritage of the region. Guests gathered around the boma fire to enjoy open-air bush cuisine, accompanied by traditional Maasai storytelling and acoustic performances. The menu featured wood-fired meats, seasonal vegetables, and indigenous spices, creating an unforgettable culinary journey.",
    highlights: [
      "Open-fire cooking demonstration",
      "Traditional Maasai storytelling",
      "Acoustic live performances",
      "Bush cocktails and local beverages",
      "Cultural craft market",
    ],
  },
  {
    id: "corporate-summit-2025",
    title: "Executive Corporate Summit",
    date: "September 30, 2025",
    category: "Corporate",
    location: "Acacia Executive Boardroom",
    guestCount: "45 Executives",
    excerpt: "A high-profile executive retreat featuring keynote speakers, team-building workshops, and strategic planning sessions.",
    image: "https://images.unsplash.com/photo-1544531586-fde5298cdd40?auto=format&fit=crop&w=1200&q=80",
    featured: false,
    description:
      "An exclusive corporate retreat bringing together C-suite executives from leading organizations. The summit featured inspiring keynote speakers, interactive team-building workshops, and strategic planning sessions set against the tranquil backdrop of the estate. High-speed satellite connectivity ensured seamless virtual participation from global team members.",
    highlights: [
      "Keynote by industry leaders",
      "Strategic planning workshops",
      "Team-building safari activities",
      "High-speed Starlink connectivity",
      "Executive lounge access",
    ],
  },
  {
    id: "anniversary-celebration-2025",
    title: "Diamond Anniversary Celebration",
    date: "August 14, 2025",
    category: "Private Celebration",
    location: "The Boma Sunset Lounge",
    guestCount: "32 Guests",
    excerpt: "An intimate 25th anniversary celebration with close family and friends, featuring personalized decor and gourmet dining.",
    image: "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=1200&q=80",
    featured: false,
    description:
      "A heartwarming 25th anniversary celebration hosted at the intimate Boma Sunset Lounge. The evening was filled with personalized touches, from custom floral arrangements to a curated menu reflecting the couple’s favorite dishes from their travels. The celebration concluded with a private viewing of the stars from the deck.",
    highlights: [
      "Personalized floral and lighting design",
      "Custom gourmet menu",
      "Private butler service",
      "Sunset cocktail reception",
      "Stargazing with telescope",
    ],
  },
  {
    id: "charity-gala-2025",
    title: "Annual Charity Gala Dinner",
    date: "July 05, 2025",
    category: "Charity",
    location: "The Grand Savanna Lawn",
    guestCount: "200 Guests",
    excerpt: "A formal gala dinner raising funds for local community projects, with live entertainment and a silent auction.",
    image: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1200&q=80",
    featured: false,
    description:
      "The Annual Charity Gala Dinner brought together 200 guests for an evening of elegance and philanthropy. The event raised significant funds for local community projects, including education and healthcare initiatives. Highlights included a silent auction featuring exclusive safari experiences, live entertainment, and a three-course dinner prepared by our executive chef.",
    highlights: [
      "Three-course gourmet dinner",
      "Silent auction with luxury prizes",
      "Live band and entertainment",
      "Fundraising for local communities",
      "Award presentation to community leaders",
    ],
  },
];

function getEventById(id: string) {
  return EVENTS.find((e) => e.id === id);
}

export function generateStaticParams() {
  return EVENTS.map((event) => ({
    id: event.id,
  }));
}

export default async function EventDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  const event = getEventById(resolvedParams.id);
  if (!event) {
    return (
      <main className="bg-cream min-h-screen pt-20 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-serif font-bold text-forest mb-4">Event Not Found</h1>
          <Link href="/events" className="text-gold hover:underline">
            ← Back to Events
          </Link>
        </div>
      </main>
    );
  }

  const currentIndex = EVENTS.findIndex((e) => e.id === event.id);
  const prevEvent = EVENTS[currentIndex - 1];
  const nextEvent = EVENTS[currentIndex + 1];

  return (
    <main className="bg-cream min-h-screen pt-20 font-sans selection:bg-gold selection:text-forest">
      {/* ================= HERO SECTION ================= */}
      <section className="relative h-[60vh] sm:h-[70vh] flex items-end overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-105"
          style={{ backgroundImage: `url('${event.image}')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent z-10" />
        <div className="relative z-20 max-w-7xl mx-auto px-6 pb-12 w-full">
          <div className="flex items-center gap-3 mb-4">
            <Link href="/events" className="inline-flex items-center gap-1 text-gold hover:text-white transition-colors text-sm">
              <ArrowLeft size={16} />
              <span>All Events</span>
            </Link>
            <span className="text-white/50">|</span>
            <span className="text-white/70 text-xs uppercase tracking-widest font-medium">{event.category}</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-serif font-bold text-white tracking-tight mb-3">
            {event.title}
          </h1>
          <div className="flex flex-wrap items-center gap-4 text-white/80 text-sm">
            <span className="flex items-center gap-1.5">
              <Calendar size={15} className="text-gold" />
              {event.date}
            </span>
            <span className="flex items-center gap-1.5">
              <MapPin size={15} className="text-gold" />
              {event.location}
            </span>
            <span className="flex items-center gap-1.5">
              <Users size={15} className="text-gold" />
              {event.guestCount}
            </span>
          </div>
        </div>
      </section>

      {/* ================= BREADCRUMB & QUICK LINKS ================= */}
      <section className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <nav className="flex items-center gap-2 text-xs sm:text-sm">
            <Link href="/" className="text-charcoal/50 hover:text-forest transition-colors">Home</Link>
            <span className="text-charcoal/30">/</span>
            <Link href="/events" className="text-charcoal/50 hover:text-forest transition-colors">Events</Link>
            <span className="text-charcoal/30">/</span>
            <span className="text-forest font-medium">{event.title}</span>
          </nav>
          <div className="flex flex-wrap gap-3 mt-3">
            <Link href="/services/weddings" className="inline-flex items-center gap-1.5 text-xs font-medium text-forest bg-forest/5 px-3 py-1.5 rounded-full hover:bg-forest/10 transition-colors">
              <ExternalLink size={12} />
              Weddings
            </Link>
            <Link href="/services/dining" className="inline-flex items-center gap-1.5 text-xs font-medium text-forest bg-forest/5 px-3 py-1.5 rounded-full hover:bg-forest/10 transition-colors">
              <ExternalLink size={12} />
              Fine Dining
            </Link>
            <Link href="/services/fitness" className="inline-flex items-center gap-1.5 text-xs font-medium text-forest bg-forest/5 px-3 py-1.5 rounded-full hover:bg-forest/10 transition-colors">
              <ExternalLink size={12} />
              Fitness & Swimming
            </Link>
            <Link href="/contact" className="inline-flex items-center gap-1.5 text-xs font-medium text-gold bg-gold/10 px-3 py-1.5 rounded-full hover:bg-gold/20 transition-colors">
              Plan Your Event
            </Link>
          </div>
        </div>
      </section>

      {/* ================= EVENT DETAILS ================= */}
      <section className="py-16 sm:py-24">
        <div className="max-w-4xl mx-auto px-6">
          <div className="prose prose-lg max-w-none text-charcoal/80 mb-12">
            <p className="text-base sm:text-lg leading-relaxed">{event.description}</p>
          </div>

          <div className="bg-white p-6 sm:p-8 rounded-2xl border border-gray-200 shadow-sm mb-12">
            <h3 className="text-xl font-serif font-bold text-forest mb-6">Event Highlights</h3>
            <ul className="grid sm:grid-cols-2 gap-3">
              {event.highlights.map((highlight, idx) => (
                <li key={idx} className="flex items-center gap-2 text-sm text-charcoal/80">
                  <span className="w-1.5 h-1.5 rounded-full bg-gold shrink-0" />
                  {highlight}
                </li>
              ))}
            </ul>
          </div>

          {/* Navigation */}
          <div className="flex flex-col sm:flex-row justify-between gap-4 pt-8 border-t border-gray-200">
            <div>
              {prevEvent ? (
                <Link href={`/events/${prevEvent.id}`} className="group flex items-center gap-2 text-forest hover:text-gold transition-colors">
                  <ArrowLeft size={16} />
                  <div>
                    <span className="text-xs text-charcoal/60 block">Previous</span>
                    <span className="text-sm font-medium group-hover:underline">{prevEvent.title}</span>
                  </div>
                </Link>
              ) : (
                <div />
              )}
            </div>
            <div>
              {nextEvent ? (
                <Link href={`/events/${nextEvent.id}`} className="group flex items-center gap-2 text-forest hover:text-gold transition-colors text-right">
                  <div>
                    <span className="text-xs text-charcoal/60 block">Next</span>
                    <span className="text-sm font-medium group-hover:underline">{nextEvent.title}</span>
                  </div>
                  <ArrowRight size={16} />
                </Link>
              ) : (
                <div />
              )}
            </div>
          </div>

          {/* ================= PLAN YOUR EVENT CTA ================= */}
          <div className="mt-16 bg-forest text-white rounded-2xl p-8 sm:p-10 shadow-xl">
            <div className="max-w-3xl mx-auto text-center">
              <h3 className="text-2xl sm:text-3xl font-serif font-bold text-white mb-4">Plan Your Own Event</h3>
              <p className="text-cream/80 mb-8 max-w-xl mx-auto">
                Inspired by what you see? Let our events team create a bespoke experience tailored to your vision.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 bg-gold text-forest px-8 py-3.5 rounded-full font-bold text-sm hover:bg-white transition-all shadow-lg"
                >
                  <span>Contact Events Team</span>
                  <ArrowRight size={16} />
                </Link>
                <Link
                  href="/services/weddings"
                  className="inline-flex items-center justify-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 text-white px-8 py-3.5 rounded-full font-bold text-sm hover:bg-white hover:text-forest transition-all"
                >
                  <span>Explore Weddings</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
