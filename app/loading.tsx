import { Compass, Sparkles } from "lucide-react";

export default function Loading() {
  return (
    <main className="bg-cream min-h-screen flex flex-col items-center justify-center p-6 selection:bg-gold selection:text-forest">
      <div className="relative flex flex-col items-center text-center space-y-6 max-w-sm mx-auto">
        
        {/* Animated Compass Loader */}
        <div className="relative flex items-center justify-center w-24 h-24">
          <div className="absolute inset-0 rounded-full border-2 border-forest/10 border-t-gold animate-spin" />
          <div className="w-16 h-16 rounded-full bg-forest text-gold flex items-center justify-center shadow-lg shadow-forest/10">
            <Compass size={28} className="animate-pulse" />
          </div>
        </div>

        {/* Branding & Status */}
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-forest/5 text-forest text-[10px] font-bold tracking-[0.25em] uppercase border border-forest/10">
            <Sparkles size={12} className="text-gold" />
            <span>Safari Hotel & Sanctuaries</span>
          </div>
          
          <h2 className="text-xl font-serif font-bold text-forest tracking-wide animate-pulse">
            Preparing Your Experience...
          </h2>
        </div>

        {/* Subtle Indicator */}
        <p className="text-xs text-charcoal/50 font-medium tracking-wider uppercase">
          Curating Wilderness Luxury
        </p>

      </div>
    </main>
  );
}