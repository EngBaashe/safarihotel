"use client";

import Link from "next/link";
import { useState } from "react";
import { Utensils, ArrowRight, CheckCircle2, Sparkles, Wine } from "lucide-react";
import SectionHeading from "@/app/components/SectionHeading";

const DINING_CATEGORIES = [
  {
    id: "safari-mandi",
    title: "Safari Mandi",
    description: "Our signature aromatic rice and slow-roasted meat feast, traditionally served in a shared platter style.",
    image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=1200&q=80",
    highlights: ["Slow-roasted lamb", "Aromatic spiced rice", "Family sharing platter"],
    price: "$45 / person",
  },
  {
    id: "bush-bbq",
    title: "Bush BBQ Grill",
    description: "Open-fire grills under the African sky, featuring prime cuts and fresh seafood with native herbs.",
    image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1200&q=80",
    highlights: ["Open-fire grill", "Prime cuts & seafood", "Live cooking station"],
    price: "$55 / person",
  },
  {
    id: "fine-dining",
    title: "Fine Dining Tasting Menu",
    description: "An elegant multi-course tasting menu crafted by award-winning chefs, paired with fine wines.",
    image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1200&q=80",
    highlights: ["7-course tasting menu", "Wine pairing available", "Elegant indoor setting"],
    price: "$85 / person",
  },
  {
    id: "maasai-cuisine",
    title: "Maasai Traditional Cuisine",
    description: "Authentic local dishes inspired by Maasai heritage, featuring maize, beans, honey, and traditional preparations.",
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=80",
    highlights: ["Authentic local recipes", "Traditional cooking methods", "Cultural storytelling"],
    price: "$35 / person",
  },
  {
    id: "safari-breakfast",
    title: "Safari Breakfast",
    description: "Start your day with a lavish breakfast spread overlooking the savanna, featuring fresh fruits, eggs, and traditional breads.",
    image: "https://images.unsplash.com/photo-1533089862017-5614ec1e4b8c?auto=format&fit=crop&w=1200&q=80",
    highlights: ["Savanna view seating", "Fresh tropical fruits", "Made-to-order eggs"],
    price: "$25 / person",
  },
  {
    id: "private-dining",
    title: "Private Dining Experiences",
    description: "Bespoke in-room or private venue dining for romantic occasions or exclusive celebrations.",
    image: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1200&q=80",
    highlights: ["Custom menus", "Private chef service", "Decor & ambiance"],
    price: "From $120 / person",
  },
  {
    id: "grilled-fish",
    title: "Grilled Fresh Fish",
    description: "Freshly caught fish grilled to perfection with lemon, herbs, and indigenous spices.",
    image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=1200&q=80",
    highlights: ["Fresh daily catch", "Lemon & herb marinade", "Served with grilled vegetables"],
    price: "$40 / person",
  },
  {
    id: "lamb-chops",
    title: "Safari Lamb Chops",
    description: "Tender lamb chops marinated in traditional spices and grilled over open flames.",
    image: "https://images.unsplash.com/photo-1603360946369-dc9bb6258143?auto=format&fit=crop&w=1200&q=80",
    highlights: ["Premium lamb cuts", "Traditional spice marinade", "Open-fire grilled"],
    price: "$50 / person",
  },
  {
    id: "vegetarian-platter",
    title: "Vegetarian Safari Platter",
    description: "A vibrant mix of grilled seasonal vegetables, legumes, and traditional flatbreads.",
    image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=1200&q=80",
    highlights: ["Seasonal vegetables", "Legume stews", "Traditional flatbreads"],
    price: "$30 / person",
  },
  {
    id: "fruit-salad",
    title: "Tropical Fruit Salad",
    description: "A refreshing mix of seasonal tropical fruits, served with honey yogurt dressing.",
    image: "https://images.unsplash.com/photo-1564093497595-593b96d80180?auto=format&fit=crop&w=1200&q=80",
    highlights: ["Fresh seasonal fruits", "Honey yogurt dressing", "Healthy & refreshing"],
    price: "$18 / person",
  },
  {
    id: "coffee-ceremony",
    title: "Traditional Coffee Ceremony",
    description: "Experience the authentic Ethiopian-style coffee ceremony with freshly roasted beans.",
    image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1200&q=80",
    highlights: ["Freshly roasted beans", "Traditional brewing", "Served with popcorn"],
    price: "$15 / person",
  },
  {
    id: "sundowner-cocktails",
    title: "Sundowner Cocktails",
    description: "Handcrafted cocktails and mocktails served at sunset on the savanna deck.",
    image: "https://images.unsplash.com/photo-1536935338788-846bb9981813?auto=format&fit=crop&w=1200&q=80",
    highlights: ["Signature cocktails", "Sunset views", "Live DJ on weekends"],
    price: "$28 / person",
  },
];

const INITIAL_COUNT = 6;

export default function DiningPage() {
  const [visibleCount, setVisibleCount] = useState(INITIAL_COUNT);
  const visibleItems = DINING_CATEGORIES.slice(0, visibleCount);
  const hasMore = visibleCount < DINING_CATEGORIES.length;

  return (
    <main className="bg-cream min-h-screen pt-20 font-sans selection:bg-gold selection:text-forest">
      <section className="relative bg-forest py-24 text-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-forest/80 to-forest z-10" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-gold/15 via-transparent to-transparent z-10" />
        <div className="relative z-20 max-w-4xl mx-auto px-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-gold text-xs font-semibold tracking-[0.25em] uppercase mb-6">
            <Sparkles size={14} />
            <span>Culinary Excellence</span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-serif font-bold text-white tracking-tight mb-6">Fine Dining</h1>
          <p className="text-base sm:text-lg text-white/80 max-w-2xl mx-auto leading-relaxed">
            Savor exquisite local and international cuisine prepared by award-winning chefs using the freshest organic ingredients.
          </p>
        </div>
      </section>

      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            title="Our Dining Experiences"
            subtitle="From intimate candlelit dinners to grand bush feasts, every meal is a celebration of flavor."
            align="center"
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
            {visibleItems.map((item) => (
              <div key={item.id} className="group bg-white rounded-3xl border border-gray-200 shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col overflow-hidden">
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <div className="absolute top-3 left-3">
                    <span className="px-2.5 py-1 rounded-full bg-white/90 text-forest text-[10px] font-bold tracking-widest uppercase">
                      {item.price}
                    </span>
                  </div>
                </div>

                <div className="p-6 flex flex-col flex-1">
                  <h3 className="text-xl font-serif font-bold text-forest mb-2 group-hover:text-gold transition-colors">{item.title}</h3>
                  <p className="text-charcoal/70 text-sm leading-relaxed mb-4 flex-1">{item.description}</p>
                  <ul className="space-y-2 text-sm text-charcoal/80 border-t border-gray-100 pt-4 mb-6">
                    {item.highlights.map((h, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <CheckCircle2 size={15} className="text-gold shrink-0" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                  <Link href="/contact" className="inline-flex items-center gap-2 bg-forest text-white px-6 py-3 rounded-full font-bold text-sm hover:bg-charcoal transition-colors">
                    <span>Get Now</span>
                    <ArrowRight size={16} />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {hasMore && (
            <div className="mt-12 text-center">
              <button
                onClick={() => setVisibleCount((prev) => prev + 6)}
                className="inline-flex items-center gap-2 bg-white text-forest border border-gray-200 px-8 py-3.5 rounded-full font-bold text-sm hover:bg-forest hover:text-white hover:border-forest transition-all shadow-sm"
              >
                <span>Load More</span>
                <ArrowRight size={16} />
              </button>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
