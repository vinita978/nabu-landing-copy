import { LucideIcon } from "lucide-react";
import React from "react";

interface MarqueeProps {
  items: Array<{ label: string, icon?: LucideIcon } | string>;
  reverse?: boolean;
  /** pill (default) or circle */
  variant?: "pill" | "circle";
  /** width percentage of the marquee track, defaults to 100 */
  widthPercent?: number;
  containerWidth?: boolean;
  className?: string;
}

const Marquee: React.FC<MarqueeProps> = ({ items, reverse = false, variant = "pill", widthPercent = 80, containerWidth = false, className }) => {
  const normalized = items.map((i) => (typeof i === "string" ? { label: i } : i));
  // Repeat items to create seamless loop
  const renderItems = [...normalized, ...normalized, ...normalized];

  return (
    <div className={`border-y border-neutral-200 bg-white ${className}`} style={containerWidth ? { width: `${widthPercent}%`, margin: "0 auto" } : {}}>
      <div className="relative overflow-hidden mx-auto" style={!containerWidth ? { width: `${widthPercent}%` } : {}}>
        {/* edge fades */}
        <div className="pointer-events-none absolute left-0 top-0 h-full w-16 bg-gradient-to-r from-white to-transparent z-10" />
        <div className="pointer-events-none absolute right-0 top-0 h-full w-16 bg-gradient-to-l from-white to-transparent z-10" />
        <div
          className={`flex whitespace-nowrap ${reverse ? "animate-marquee-reverse" : "animate-marquee"}`}
          aria-hidden
        >
          {renderItems.map((item, idx) => (
            <div
              key={`${item.label}-${idx}`}
              className="px-4 py-4 text-base md:text-lg font-semibold text-neutral-800 flex items-center"
            >
              {variant === "circle" ? (
                <span className="inline-flex items-center justify-center rounded-full bg-brand-light-green/80 text-brand-green mr-6 shadow-sm w-20 h-20 md:w-24 md:h-24 text-center leading-tight px-3">
                  {item.label}
                </span>
              ) : (
                <span className="inline-flex items-center rounded-full bg-brand-light-green/70 text-brand-green px-4 py-1.5 mr-4 shadow-sm">
                  {item.icon ? <item.icon size={16} className="mr-2" /> : <span className="h-2 w-2 rounded-full bg-brand-green mr-2" />}
                  {item.label}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Marquee; 