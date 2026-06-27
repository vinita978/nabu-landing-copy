'use client'

import React from "react";
import { motion } from "framer-motion";
import Layout from "../../components/Layout";
import ProductPage from "../../components/ProductPage";
import Marquee from "../../components/Marquee";
import { Repeat, Calculator, Coins as CoinsIcon, AlertTriangle, ReceiptIndianRupee, BarChart3, ArrowRight, RefreshCw, BarChart, TrendingUp, Target } from "lucide-react";
import Link from "next/link";
import { Button } from "../../components/ui/button";
import Lottie from "lottie-react";
import wheelAnimationData from "../../lottie/wheel.json";
import { AnimatedButton } from "@/components/ui/animated-button";

const SmartBillingEngine: React.FC = () => {
  return (
    <Layout>
      <div className="bg-white">
        <ProductPage
          title={
            <span className="relative inline-block">
              Smart Billing Engine
              <svg className="absolute -bottom-2 left-0 w-full h-3 text-brand-green/30" viewBox="0 0 200 12" fill="currentColor" aria-hidden>
                <path d="M0,8 Q50,0 100,4 T200,6 L200,12 L0,12 Z" />
              </svg>
            </span>
          }
          description={
            <span
              className="relative inline-block group overflow-hidden"
              onMouseMove={(e) => {
                const t = e.currentTarget as HTMLElement;
                const r = t.getBoundingClientRect();
                t.style.setProperty("--mx", `${((e.clientX - r.left) / r.width) * 100}%`);
                t.style.setProperty("--my", `${((e.clientY - r.top) / r.height) * 100}%`);
              }}
              onMouseLeave={(e) => {
                const t = e.currentTarget as HTMLElement;
                t.style.setProperty("--mx", `-999%`);
                t.style.setProperty("--my", `-999%`);
              }}
            >
              <span className="relative">Automate recurring billing with proration, tax handling, dunning, and real-time analytics. Our system streamlines subscription management, reduces revenue leakage, and ensures compliance with global tax regulations.</span>
              <span className="pointer-events-none absolute inset-0 z-10" style={{ WebkitMaskImage: "radial-gradient(120px 120px at var(--mx,-999%) var(--my,-999%), black 48%, transparent 58%)", maskImage: "radial-gradient(120px 120px at var(--mx,-999%) var(--my,-999%), black 48%, transparent 58%)", filter: "contrast(135%) brightness(112%) drop-shadow(0 0 6px rgba(255,255,255,0.2))" }}>
              Automate recurring billing with proration, tax handling, dunning, and real-time analytics. Our system streamlines subscription management, reduces revenue leakage, and ensures compliance with global tax regulations.
              </span>
              <span className="pointer-events-none absolute inset-0 z-20">
                <span className="absolute size-20 md:size-24 rounded-full bg-white/6 border border-white/20 shadow-[0_0_18px_-6px_rgba(66,217,107,0.35)]" style={{ left: "var(--mx,-999%)", top: "var(--my,-999%)", transform: "translate(-50%, -50%)" }} />
              </span>
            </span>
          }
          heroLayout="leftRight"
          theme="dark"
          darkFrom="features"
          enableHeroAnimations
          ctaHoverGlow
          rightContent={
            <motion.div className="w-full flex justify-center" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 1, ease: "easeInOut" }}>
              <div className="relative w-44 h-44 sm:w-56 sm:h-56 md:w-64 md:h-64">
                <motion.span className="absolute -top-3 -left-3 rounded-full bg-brand-light-green/40 p-2 border border-white/30 shadow" animate={{ y: [0, -4, 0, 4, 0], rotate: [0, -6, 0, 6, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}>
                  <Repeat className="h-5 w-5 text-brand-green" />
                </motion.span>
                <motion.span className="absolute -top-2 -right-3 rounded-full bg-brand-light-green/40 p-2 border border-white/30 shadow" animate={{ y: [0, 4, 0, -4, 0], rotate: [0, 6, 0, -6, 0] }} transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}>
                  <Calculator className="h-5 w-5 text-brand-green" />
                </motion.span>
                <motion.span className="absolute -bottom-3 -left-2 rounded-full bg-brand-light-green/40 p-2 border border-white/30 shadow" animate={{ y: [0, -3, 0, 3, 0], rotate: [0, 4, 0, -4, 0] }} transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}>
                  <CoinsIcon className="h-5 w-5 text-brand-green" />
                </motion.span>
                <motion.span className="absolute -bottom-3 -right-2 rounded-full bg-brand-light-green/40 p-2 border border-white/30 shadow" animate={{ y: [0, 3, 0, -3, 0], rotate: [0, -4, 0, 4, 0] }} transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}>
                  <AlertTriangle className="h-5 w-5 text-brand-green" />
                </motion.span>
                <span className="absolute inset-0 rounded-full bg-[#42D96B]/20 blur-2xl animate-[pulse_3s_ease-in-out_infinite]"></span>
                <motion.div className="absolute inset-0 rounded-full overflow-hidden shadow-xl border-4 border-[#42D96B] flex items-center justify-center" animate={{ y: [0, -6, 0, 6, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}>
                  <Lottie animationData={wheelAnimationData} loop autoplay style={{ height: "80%", width: "80%" }} />
                </motion.div>
              </div>
            </motion.div>
          }
          features={[
            { title: "Subscriptions & Plans", description: "Tiered, metered, and add‑on pricing with proration.", Icon: Repeat },
            { title: "Tax & Invoicing", description: "GST rules, HSN/SAC codes, and digital invoices.", Icon: ReceiptIndianRupee },
            { title: "Usage Metering", description: "Collect usage events and rate them accurately.", Icon: Calculator },
            { title: "Revenue Recovery", description: "Smart retries, dunning emails, and payment link fallbacks.", Icon: AlertTriangle },
            { title: "Multiple Payment Methods", description: "Cards, UPI, netbanking, and mandates.", Icon: CoinsIcon },
            { title: "Dashboards", description: "MRR, churn, cohort, and receivables analytics.", Icon: BarChart3 },
          ]}
          useCases={["SaaS subscriptions", "Memberships", "IoT usage billing", "Telecom/utility metering"]}
          highlights={["Reduce revenue leakage", "Developer‑first APIs", "Compliant invoicing"]}
          ctaLabel="Get Billing Setup"
        />
        {/* Billing Models Showcase */}
        <section className="py-20 bg-gradient-to-b from-white to-neutral-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-4">
                Flexible Billing Models
              </h2>
              <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
                Support any business model with our comprehensive billing engine
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { model: "Subscription", description: "Monthly, annual, or custom cycles", icon: RefreshCw, examples: ["SaaS", "Media", "Memberships"] },
                { model: "Usage-Based", description: "Pay per API call, transaction, or usage", icon: BarChart, examples: ["APIs", "Cloud", "Telecom"] },
                { model: "Tiered", description: "Volume-based pricing with tiers", icon: TrendingUp, examples: ["Enterprise", "Storage", "Seats"] },
                { model: "Hybrid", description: "Combination of multiple models", icon: Target, examples: ["Freemium", "Credits", "Overage"] }
              ].map((billing, index) => (
                <motion.div
                  key={billing.model}
                  className="bg-white rounded-xl border border-neutral-200 p-6 hover:shadow-lg transition-all duration-300"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ y: -4 }}
                >
                  <div className="mb-4 text-center">
                    <billing.icon className="h-8 w-8 text-brand-green mx-auto" />
                  </div>
                  <h3 className="text-xl font-bold text-neutral-900 mb-3 text-center">
                    {billing.model}
                  </h3>
                  <p className="text-sm text-neutral-600 mb-4 text-center">
                    {billing.description}
                  </p>
                  <div className="space-y-1">
                    {billing.examples.map((example, idx) => (
                      <div key={idx} className="text-xs bg-neutral-100 text-neutral-700 px-2 py-1 rounded text-center">
                        {example}
                      </div>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Revenue Tracking Dashboard */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-6">
                  Real-time Revenue Analytics <span className="text-xs text-neutral-500">*mock</span>
                </h2>
                <p className="text-lg text-neutral-600 mb-8">
                  Track key metrics and make data-driven decisions with comprehensive billing analytics
                </p>
                
                <div className="grid grid-cols-2 gap-6">
                  {[
                    { metric: "MRR", value: "₹24.5L", change: "+18.2%", color: "text-green-600" },
                    { metric: "ARPU", value: "₹2,840", change: "+12.5%", color: "text-blue-600" },
                    { metric: "Churn Rate", value: "3.2%", change: "-1.8%", color: "text-purple-600" },
                    { metric: "LTV", value: "₹89,200", change: "+22.1%", color: "text-orange-600" }
                  ].map((stat, index) => (
                    <motion.div
                      key={stat.metric}
                      className="bg-neutral-50 rounded-xl p-4 border border-neutral-200"
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                    >
                      <div className="text-sm text-neutral-600 mb-1">{stat.metric}</div>
                      <div className="text-xl font-bold text-neutral-900 mb-1">{stat.value}</div>
                      <div className={`text-sm font-semibold ${stat.color}`}>{stat.change}</div>
                    </motion.div>
                  ))}
                </div>
              </div>
              
              <motion.div
                className="relative"
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <div className="bg-neutral-900 rounded-2xl p-8 text-white">
                  <h3 className="text-xl font-bold mb-6">Billing Dashboard</h3>
                  
                  {/* Chart representation */}
                  <div className="mb-6">
                    <div className="flex justify-between text-sm mb-2">
                      <span>Revenue Trend</span>
                      <span className="text-green-400">+15.3%</span>
                    </div>
                    <div className="h-32 flex items-end gap-2">
                      {[40, 65, 45, 80, 70, 95, 85, 100].map((height, idx) => (
                        <div
                          key={idx}
                          className="bg-gradient-to-t from-brand-green to-green-400 rounded-t"
                          style={{ height: `${height}%`, width: '12%' }}
                        />
                      ))}
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Active Subscriptions</span>
                      <span className="text-brand-green font-semibold">8,642</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Failed Payments</span>
                      <span className="text-red-400 font-semibold">23</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Pending Invoices</span>
                      <span className="text-yellow-400 font-semibold">156</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="relative overflow-hidden rounded-3xl p-10 sm:p-12 md:p-16 text-center bg-neutral-900 text-white shadow-xl">
              <div aria-hidden className="pointer-events-none absolute inset-0" style={{ backgroundImage: "repeating-radial-gradient(circle at center, rgba(255,255,255,0.06) 0, rgba(255,255,255,0.06) 1px, rgba(0,0,0,0) 1px, rgba(0,0,0,0) 120px)" }} />
              <div className="pointer-events-none absolute inset-4 rounded-2xl border border-dashed border-white/20" />
              <div className="relative">
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Bill smarter, reduce revenue leakage</h2>
                <p className="mt-4 text-neutral-300 text-lg">Subscriptions, retries, and analytics ready to plug in.</p>
                <div className="mt-8 flex justify-center">
                  <Link href="/contact">
                  <AnimatedButton
                  variant="noBorder"
                  // className="text-sm sm:text-base lg:text-lg font-medium normal-case w-full xs:w-auto flex-1 xs:flex-initial justify-center"
                  onClick={() => (window.location.href = "/contact")}
                >
                  <span className="flex items-center gap-2">Contact Us <ArrowRight className="h-4 w-4" /></span>
                </AnimatedButton>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
        <Marquee items={["MRR", "ARPU", "Churn", "Proration", "Dunning", "Invoices", "Usage Rating"]} reverse />
      </div>
    </Layout>
  );
};

export default SmartBillingEngine; 