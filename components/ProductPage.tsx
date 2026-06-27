'use client'

import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Button } from "./ui/button";
import type { LucideIcon } from "lucide-react";
import { Target, ShieldCheck, Zap, Milestone } from "lucide-react";
import {AnimatedButton} from "./ui/animated-button";

export interface ProductFeature {
  title: string;
  description: string;
  Icon: LucideIcon;
}

interface ProductPageProps {
  title: React.ReactNode;
  description: React.ReactNode;
  features: ProductFeature[];
  useCases?: string[];
  highlights?: string[];
  ctaLabel?: string;
  ctaHref?: string;
  rightImageSrc?: string;
  rightImageAlt?: string;
  rightContent?: React.ReactNode;
  /**
   * Controls the hero layout.
   * - leftRight (default): text on left, visual on right (desktop only)
   * - imageTop: visual on top, content centered beneath (all breakpoints)
   */
  heroLayout?: "leftRight" | "imageTop";
  /** Light by default; set to "dark" for black theme */
  theme?: "light" | "dark";
  /** Where dark theme should start. Defaults to 'all' (entire page). */
  darkFrom?: "all" | "features";
  /** Enable reveal animations for title/description/button in hero */
  enableHeroAnimations?: boolean;
  /** Apply a gradient glow hover effect to the CTA button */
  ctaHoverGlow?: boolean;
}

const ProductPage: React.FC<ProductPageProps> = ({
  title,
  description,
  features,
  useCases = [],
  highlights = [],
  ctaLabel = "Talk to Sales",
  ctaHref = "/contact",
  rightImageSrc,
  rightImageAlt = "",
  rightContent,
  heroLayout = "leftRight",
  theme = "light",
  darkFrom = "all",
  enableHeroAnimations = false,
  ctaHoverGlow = false,
}) => {
  const isDark = theme === "dark";
  const heroIsDark = isDark && darkFrom !== "features";
  return (
    <div className={`${heroIsDark ? "bg-neutral-900" : "bg-white"}`}>
      {/* Hero */}
      <section className={heroIsDark ? " border-white/10" : " border-neutral-200"}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          {heroLayout === "imageTop" ? (
            <>
              {/* Top visual */}
              <div className="mb-10">
                <div className="max-w-4xl mx-auto flex justify-center">
                  {rightContent ? (
                    <>{rightContent}</>
                  ) : rightImageSrc ? (
                    <img
                      src={rightImageSrc}
                      alt={rightImageAlt}
                      className="w-full h-auto"
                    />
                  ) : null}
                </div>
              </div>

              {/* Centered content */}
              {enableHeroAnimations ? (
                <motion.div
                  className="max-w-4xl mx-auto text-center"
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, amount: 0.3 }}
                  variants={{
                    hidden: { opacity: 0 },
                    show: {
                      opacity: 1,
                      transition: { staggerChildren: 0.15 }
                    }
                  }}
                >
                  {/* <motion.span
                    variants={{ hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0 } }}
                    className="inline-flex items-center rounded-lg bg-brand-light-green px-3 py-1 text-sm font-medium text-brand-green"
                  /> */}
                  <motion.h1
                    variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}
                    className={heroIsDark ? "mt-6 text-4xl sm:text-5xl font-bold tracking-tight text-white" : "mt-6 text-4xl sm:text-5xl font-bold tracking-tight text-neutral-900"}
                  >
                    {title}
                  </motion.h1>
                  <motion.div
                    variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}
                    className={heroIsDark ? "mt-4 text-neutral-300 text-lg sm:text-xl" : "mt-4 text-neutral-600 text-lg sm:text-xl"}
                  >
                    {description}
                  </motion.div>
                  <motion.div variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }} className="mt-8 flex justify-center">
                    <AnimatedButton
                      className={
                        ctaHoverGlow
                          ? "rounded-lg bg-gradient-to-r from-brand-green to-emerald-400 shadow-[0_0_0_0_rgba(66,217,107,0.45)] hover:shadow-[0_0_28px_8px_rgba(66,217,107,0.35)] transition-shadow duration-300 text-white" 
                          : "rounded-lg"
                      }
                    >
                      <Link href={ctaHref}>{ctaLabel}</Link>
                    </AnimatedButton>
                  </motion.div>
                </motion.div>
              ) : (
                <div className="max-w-4xl mx-auto text-center">
                  <h1 className={heroIsDark ? "mt-6 text-4xl sm:text-5xl font-bold tracking-tight text-white" : "mt-6 text-4xl sm:text-5xl font-bold tracking-tight text-neutral-900"}>
                    {title}
                  </h1>
                  <div className={heroIsDark ? "mt-4 text-neutral-300 text-lg sm:text-xl" : "mt-4 text-neutral-600 text-lg sm:text-xl"}>
                    {description}
                  </div>
                  <div className="mt-8 flex justify-center">
                    <AnimatedButton className="rounded-lg">
                      <Link href={ctaHref}>{ctaLabel}</Link>
                    </AnimatedButton>
                  </div>
                </div>
              )}
            </>
          ) : (
            <div className="grid lg:grid-cols-2 gap-10 items-center min-h-[60vh]">
              <div className="max-w-3xl">
                <h1 className={heroIsDark ? "mt-4 text-3xl sm:text-5xl font-bold tracking-tight text-white" : "mt-4 text-3xl sm:text-5xl font-bold tracking-tight text-neutral-900"}>
                  {title}
                </h1>
                <p className={heroIsDark ? "mt-4 text-neutral-300 text-base sm:text-lg" : "mt-4 text-neutral-600 text-base sm:text-lg"}>
                  {description}
                </p>
                <div className="mt-8">
                  <AnimatedButton className="rounded-lg">
                    <Link href={ctaHref}>{ctaLabel}</Link>
                  </AnimatedButton>
                </div>
              </div>

              {/* Right visual slot */}
              <div className="lg:block">
                <div className="group relative">
                  {rightContent ? (
                    <div className="transition-all duration-500 ease-out will-change-transform group-hover:-translate-y-1 group-hover:scale-[1.01] rounded-2xl overflow-visible">
                      {rightContent}
                    </div>
                  ) : rightImageSrc ? (
                    <div className="transition-all duration-500 ease-out will-change-transform group-hover:-translate-y-1 group-hover:scale-[1.01] rounded-2xl overflow-visible">
                      <img
                        src={rightImageSrc}
                        alt={rightImageAlt}
                        className="w-full h-auto rounded-2xl"
                      />
                    </div>
                  ) : (
                    <div className={heroIsDark ? "aspect-[4/3] rounded-2xl border-2 border-dashed border-brand-green/30 bg-neutral-800/40 flex items-center justify-center text-sm text-neutral-400 transition-all duration-300 group-hover:-translate-y-1 group-hover:scale-[1.02] group-hover:shadow-2xl" : "aspect-[4/3] rounded-2xl border-2 border-dashed border-brand-green/30 bg-gradient-to-br from-brand-light-green/20 to-white flex items-center justify-center text-sm text-neutral-500 transition-all duration-300 group-hover:-translate-y-1 group-hover:scale-[1.02] group-hover:shadow-2xl"}>
                      Add an image here — it will pop out on hover
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Features */}
      {features?.length > 0 && (
        <section className={isDark ? "relative overflow-hidden bg-neutral-900" : "border-t border-neutral-200"}>
          {isDark && (
            <div
              className="absolute top-0 left-0 right-0 h-24 pointer-events-none select-none z-0"
              aria-hidden
            >
              <svg viewBox="0 0 1768 260" className="w-full h-full" preserveAspectRatio="none">
                <g transform="translate(-22, 0) scale(1.03)">
                  <path
                    d="M1768 0 L 1768 20C1720.21 20.8262 1668.44 25.4512 1594.35 35.3316C1520.26 45.2121 1477.81 51.6342 1402.18 69.8107C1326.55 87.9873 1308.79 93.9296 1200.75 128.011C1092.7 162.092 1145.18 146.537 1028.64 180.793C912.104 215.048 853.449 224.661 768.554 233.05C683.659 241.439 597.22 241.439 485.313 237.245C373.406 233.05 347.938 230.778 294.685 225.884C241.433 220.991 185.865 216.447 141.102 209.63C96.3394 202.814 40.0001 187.434 40.0001 187.434 L 20 187.434 L 0 187.434 L 0 0 Z"
                    fill="white"
                  />
                  <path
                    d="M1748 20C1700.21 20.8262 1648.44 25.4512 1574.35 35.3316C1500.26 45.2121 1457.81 51.6342 1382.18 69.8107C1306.55 87.9873 1288.79 93.9296 1180.75 128.011C1072.7 162.092 1125.18 146.537 1008.64 180.793C892.104 215.048 833.449 224.661 748.554 233.05C663.659 241.439 577.22 241.439 465.313 237.245C353.406 233.05 327.938 230.778 274.685 225.884C221.433 220.991 165.865 216.447 121.102 209.63C76.3394 202.814 20.0001 187.434 20.0001 187.434"
                    stroke="#13d459"
                    strokeWidth="12"
                    strokeLinecap="butt"
                    fill="none"
                  />
                </g>
              </svg>
            </div>
          )}
          <div className={`relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ${isDark ? "pt-36 pb-12" : "py-12"}`}>
            <h2 className={isDark ? "text-3xl font-semibold text-white" : "text-3xl font-semibold text-neutral-900"}>Key Features</h2>
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {features.map(({ title: featureTitle, description: featureDesc, Icon }) => (
                <div
                  key={featureTitle}
                  className={isDark ? "group rounded-xl border border-white/10 bg-neutral-900/50 p-6 transition-all duration-200 will-change-transform hover:scale-[1.02] hover:bg-neutral-900/70 hover:shadow-xl hover:shadow-brand-green/5 hover:border-brand-green/30" : "group rounded-xl border border-neutral-200 p-6 transition-all duration-200 will-change-transform hover:scale-[1.02] hover:shadow-md hover:border-brand-green/10"}
                >
                  <div className="flex items-center gap-3">
                    <div className={`rounded-lg p-2 transition-colors duration-200 ${isDark ? "bg-brand-green/10 text-brand-green" : "bg-brand-light-green/30 text-brand-green"}`}>
                      <Icon className="h-5 w-5 text-brand-green" />
                    </div>
                    <h3 className={isDark ? "font-semibold text-white" : "font-semibold text-neutral-900"}>{featureTitle}</h3>
                  </div>
                  <p className={isDark ? "mt-3 text-sm text-neutral-300" : "mt-3 text-sm text-neutral-600"}>{featureDesc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Use cases and highlights */}
      {(useCases.length > 0 || highlights.length > 0) && (
        <section className={isDark ? "bg-neutral-900" : "bg-gradient-to-b from-white to-neutral-50"}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 pt-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              {/* Common Use Cases */}
              {useCases.length > 0 && (
                <div className="relative">
                  {/* Section Title with Decorative Elements */}
                  <div className="flex items-center gap-3 mb-6">
                    <div className={`p-2 rounded-xl ${isDark ? "bg-brand-green/10 text-brand-green" : "bg-brand-light-green/30 text-brand-green"}`}>
                      <Target className="h-6 w-6 text-brand-green" />
                    </div>
                    <h2 className={isDark ? "text-2xl font-bold text-white" : "text-2xl font-bold text-neutral-900"}>
                      Common use cases
                    </h2>
                  </div>
                  
                  {/* List Items */}
                  <div className="space-y-2">
                    {useCases.map((item, index) => (
                      <motion.div
                        key={item}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        viewport={{ once: true }}
                        className={`group flex items-start gap-2 p-2 rounded-xl ${
                          isDark 
                            ? "hover:bg-white/5" 
                            : "hover:bg-neutral-50"
                        } transition-all duration-200`}
                      >
                        <div className={`flex-shrink-0 p-2 rounded-lg ${
                          isDark
                            ? "bg-brand-green/10 text-brand-green group-hover:bg-brand-green/20"
                            : "bg-brand-light-green/30 text-brand-green group-hover:bg-brand-light-green"
                        } transition-colors duration-200`}>
                          <Milestone className="h-5 w-5" />
                        </div>
                        <p className={isDark ? "text-neutral-300 font-medium pt-1.5" : "text-neutral-700 font-medium pt-1.5"}>
                          {item}
                        </p>
                      </motion.div>
                    ))}
                  </div>
                </div>
              )}

              {/* Why Choose This */}
              {highlights.length > 0 && (
                <div className="relative">
                  {/* Section Title with Decorative Elements */}
                  <div className="flex items-center gap-3 mb-6">
                    <div className={`p-2 rounded-xl ${isDark ? "bg-brand-green/10 text-brand-green" : "bg-brand-light-green/30 text-brand-green"}`}>
                      <Zap className="h-6 w-6 text-brand-green" />
                    </div>
                    <h2 className={isDark ? "text-2xl font-bold text-white" : "text-2xl font-bold text-neutral-900"}>
                      Why choose Us
                    </h2>
                  </div>

                  {/* Enhanced List Items */}
                  <div className="space-y-2">
                    {highlights.map((item, index) => (
                      <motion.div
                        key={item}
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        viewport={{ once: true }}
                        className={`group flex items-start gap-4 p-2 rounded-xl ${
                          isDark 
                            ? "hover:bg-white/5" 
                            : "hover:bg-neutral-50"
                        } transition-all duration-200`}
                      >
                        <div className={`flex-shrink-0 p-2 rounded-lg ${
                          isDark
                            ? "bg-brand-green/10 text-brand-green group-hover:bg-brand-green/20"
                            : "bg-brand-light-green/30 text-brand-green group-hover:bg-brand-light-green"
                        } transition-colors duration-200`}>
                          <ShieldCheck className="h-5 w-5" />
                        </div>
                        <p className={isDark ? "text-neutral-300 font-medium pt-1.5" : "text-neutral-700 font-medium pt-1.5"}>
                          {item}
                        </p>
                      </motion.div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>
      )}
    </div>
  );
};

export default ProductPage; 