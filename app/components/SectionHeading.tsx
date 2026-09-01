import React from "react";

interface SectionHeadingProps {
  /** Optional luxury category tag above title (e.g., "EXCLUSIVITY & COMFORT") */
  eyebrow?: string;
  /** Main section title */
  title: string;
  /** Secondary narrative subtitle text */
  subtitle?: string;
  /** Alignment of heading content */
  align?: "left" | "center" | "right";
  /** Invert colors for dark/forest backgrounds */
  light?: boolean;
  /** Show signature luxury gold accent line */
  accent?: boolean;
  /** Additional custom Tailwind container classes */
  className?: string;
}

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
  light = false,
  accent = true,
  className = "",
}: SectionHeadingProps) {
  const alignmentStyles = {
    left: "text-left items-start",
    center: "text-center items-center mx-auto",
    right: "text-right items-end ml-auto",
  };

  const dividerAlignment = {
    left: "justify-start",
    center: "justify-center",
    right: "justify-end",
  };

  return (
    <div
      className={`flex flex-col mb-12 lg:mb-16 max-w-3xl ${alignmentStyles[align]} ${className}`}
    >
      {/* Luxury Eyebrow / Pre-header Tag */}
      {eyebrow && (
        <span
          className={`text-xs font-bold tracking-[0.25em] uppercase font-sans mb-3 block ${
            light ? "text-gold" : "text-gold"
          }`}
        >
          {eyebrow}
        </span>
      )}

      {/* Main Section Title */}
      <h2
        className={`font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.15] mb-3 ${
          light ? "text-white" : "text-forest"
        }`}
      >
        {title}
      </h2>

      {/* Signature Gold Accent Line */}
      {accent && (
        <div
          className={`flex items-center gap-1.5 my-2 w-full ${dividerAlignment[align]}`}
          aria-hidden="true"
        >
          <span className="h-[2px] w-12 bg-gold/80 rounded-full" />
          <span className="w-1.5 h-1.5 rounded-full bg-gold" />
          <span className="h-[2px] w-4 bg-gold/40 rounded-full" />
        </div>
      )}

      {/* Subtitle / Description */}
      {subtitle && (
        <p
          className={`text-base sm:text-lg leading-relaxed mt-3 font-sans font-normal ${
            light ? "text-cream/80" : "text-charcoal/70"
          } ${align === "center" ? "max-w-2xl" : "max-w-xl"}`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}