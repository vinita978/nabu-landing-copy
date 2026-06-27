'use client'

import React from "react";
import { motion } from "framer-motion";
import Layout from "../../components/Layout";
import ProductPage from "../../components/ProductPage";
import Marquee from "../../components/Marquee";
import Link from "next/link";
import { Button } from "../../components/ui/button";
import { ArrowRight } from "lucide-react";
import { Cable, SmartphoneNfc, Zap, CreditCard, Shield, Settings2, Bolt, Smartphone, Droplets, Flame, Tv, Globe, Car, ShieldCheck, Search, CheckCircle, Wallet, FileText, Trophy, Lock, CreditCard as CardIcon, Building2 } from "lucide-react";
import Lottie from "lottie-react";
import bbpsAnimationData from "../../lottie/bbps.json";
import { AnimatedButton } from "@/components/ui/animated-button";

const BbpsSoftware: React.FC = () => {
  return (
    <Layout>
      <div className="bg-white">
        <ProductPage
          title={
            <span className="relative inline-block">
              Distribution Software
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
              <span className="relative">A powerful distribution software that enables seamless recharges, bill payments, and utility services across BBPS, while streamlining agent and retailer workflows. It ensures secure transactions, real-time settlements, and transparent reporting, empowering networks to scale efficiently and deliver reliable services to customers.</span>
              <span className="pointer-events-none absolute inset-0 z-10" style={{ WebkitMaskImage: "radial-gradient(120px 120px at var(--mx,-999%) var(--my,-999%), black 48%, transparent 58%)", maskImage: "radial-gradient(120px 120px at var(--mx,-999%) var(--my,-999%), black 48%, transparent 58%)", filter: "contrast(135%) brightness(112%) drop-shadow(0 0 6px rgba(255,255,255,0.2))" }}>
              A powerful distribution software that enables seamless recharges, bill payments, and utility services across BBPS, while streamlining agent and retailer workflows. It ensures secure transactions, real-time settlements, and transparent reporting, empowering networks to scale efficiently and deliver reliable services to customers.  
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
                  <ArrowRight className="h-5 w-5 text-brand-green rotate-90" />
                </motion.span>
                <motion.span className="absolute -top-2 -right-3 rounded-full bg-brand-light-green/40 p-2 border border-white/30 shadow" animate={{ y: [0, 4, 0, -4, 0], rotate: [0, 6, 0, -6, 0] }} transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}>
                  <ArrowRight className="h-5 w-5 text-brand-green" />
                </motion.span>
                <motion.span className="absolute -bottom-3 -left-2 rounded-full bg-brand-light-green/40 p-2 border border-white/30 shadow" animate={{ y: [0, -3, 0, 3, 0], rotate: [0, 4, 0, -4, 0] }} transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}>
                  <ArrowRight className="h-5 w-5 text-brand-green -rotate-90" />
                </motion.span>
                <motion.span className="absolute -bottom-3 -right-2 rounded-full bg-brand-light-green/40 p-2 border border-white/30 shadow" animate={{ y: [0, 3, 0, -3, 0], rotate: [0, -4, 0, 4, 0] }} transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}>
                  <ArrowRight className="h-5 w-5 text-brand-green" />
                </motion.span>
                <span className="absolute inset-0 rounded-full bg-[#42D96B]/20 blur-2xl animate-[pulse_3s_ease-in-out_infinite]"></span>
                <motion.div className="absolute inset-0 rounded-full overflow-hidden shadow-xl border-4 border-[#42D96B]" animate={{ y: [0, -6, 0, 6, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}>
                  <img src="/images/distribution-service.png" alt="BBPS software illustration" className="absolute inset-0 w-full h-full object-cover object-center rounded-full" />
                </motion.div>
              </div>
            </motion.div>
          }
          features={[
            { title: "BBPS Ready", description: "Bill fetch, validation, and payments for electricity, DTH, water, broadband, and more.", Icon: Cable },
            { title: "Prepaid Recharges", description: "Mobile, DTH, data card recharges with instant confirmations.", Icon: SmartphoneNfc },
            { title: "High Availability", description: "Queueing, retries, and failover to keep transactions consistent.", Icon: Zap },
            { title: "Agent/Retailer Portal", description: "Hierarchies, commissions, and balance management.", Icon: Settings2 },
            { title: "Multiple Providers", description: "Switch between service providers with routing rules and SLAs.", Icon: CreditCard },
            { title: "Secure & Compliant", description: "Role-based access, audit logs, and data privacy controls.", Icon: Shield },
          ]}
          useCases={["Utility billers", "Retail agent networks", "Fintech aggregators"]}
          highlights={["Scalable microservices", "Actionable dashboards", "Webhooks and APIs"]}
          ctaLabel="Explore Distribution Platform"
        />
        {/* Biller Categories Section */}
        <section className="py-20 bg-gradient-to-b from-white to-neutral-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-4">
                Complete BBPS Ecosystem
              </h2>
              <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
                Connect with 20,000+ billers across all major categories for seamless payments
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { category: "Electricity", icon: Bolt, description: "Power bill payments with instant confirmation", highlight: false },
                { category: "Telecom", icon: Smartphone, description: "Mobile recharge and postpaid bill payments", highlight: false },
                { category: "Water", icon: Droplets, description: "Municipal water bill settlements", highlight: false },
                { category: "Gas", icon: Flame, description: "LPG cylinder bookings and bill payments", highlight: false },
                { category: "DTH", icon: Tv, description: "Direct-to-home recharge services", highlight: false },
                { category: "Broadband", icon: Globe, description: "Internet service provider bill payments", highlight: false },
                { category: "Fastag", icon: Car, description: "Highway toll prepaid wallet recharge", highlight: false },
                { category: "Insurance", icon: ShieldCheck, description: "Premium payments for all insurance types", highlight: false }
              ].map((item, index) => (
                <motion.div
                  key={item.category}
                  className={`group relative overflow-hidden rounded-2xl p-6 hover:shadow-xl transition-all duration-300 ${
                    item.highlight 
                      ? 'bg-brand-green/5 border-2 border-brand-green' 
                      : 'bg-white border border-neutral-200'
                  }`}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ y: -4 }}
                >
                  <div className="relative">
                    <div className={`mb-4 w-12 h-12 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 ${
                      item.highlight 
                        ? 'bg-brand-green text-white' 
                        : 'bg-brand-green/10 text-brand-green'
                    }`}>
                      <item.icon className="h-6 w-6" />
                    </div>
                    <h3 className="text-lg font-semibold text-neutral-900 mb-2">
                      {item.category}
                    </h3>
                    <p className="text-sm text-neutral-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Transaction Flow Diagram */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-4">
                How It Works
              </h2>
              <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
                Simple 4-step process for seamless bill payments and recharges
              </p>
            </div>
            
            <div className="relative">
              {/* Flow Steps */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                {[
                  { step: "01", title: "Bill Fetch", description: "Customer enters biller details, system fetches outstanding amount", icon: Search },
                  { step: "02", title: "Validation", description: "Verify customer details and validate bill amount", icon: CheckCircle },
                  { step: "03", title: "Payment", description: "Process payment through multiple payment modes", icon: Wallet },
                  { step: "04", title: "Confirmation", description: "Instant confirmation and receipt generation", icon: FileText }
                ].map((item, index) => (
                  <motion.div
                    key={item.step}
                    className="relative text-center"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.2 }}
                  >
                    <div className="relative mb-8">
                      <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-brand-green to-emerald-500 flex items-center justify-center text-white shadow-lg">
                        <item.icon className="h-8 w-8" />
                      </div>
                      <div className="absolute -top-2 -right-2 w-8 h-8 bg-neutral-900 text-white rounded-full flex items-center justify-center text-sm font-bold">
                        {item.step}
                      </div>
                    </div>
                    <h3 className="text-xl font-bold text-neutral-900 mb-3">
                      {item.title}
                    </h3>
                    <p className="text-neutral-600 text-sm leading-relaxed">
                      {item.description}
                    </p>
                    
                    {/* Arrow for non-last items */}
                    {index < 3 && (
                      <div className="hidden md:block absolute top-10 -right-4 text-brand-green">
                        <ArrowRight className="h-6 w-6" />
                      </div>
                    )}
                  </motion.div>
                ))}
              </div>
              
              {/* Connecting line for mobile */}
              <div className="md:hidden absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-brand-green via-brand-green to-transparent transform -translate-x-1/2 opacity-20" />
            </div>
          </div>
        </section>

        {/* Compliance & Certifications */}
        <section className="py-20 bg-gradient-to-b from-neutral-50 to-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-4">
                Certified & Compliant
              </h2>
              <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
                Built with industry-standard security and compliance frameworks
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { name: "BBPS Certified", description: "Official NPCI BBPS certification", badge: Trophy, color: "border-yellow-300 bg-yellow-50" },
                { name: "ISO 27001", description: "Information security management", badge: Lock, color: "border-blue-300 bg-blue-50" },
                { name: "PCI DSS", description: "Payment card industry standards", badge: CardIcon, color: "border-green-300 bg-green-50" },
                { name: "RBI Guidelines", description: "Reserve Bank of India compliant", badge: Building2, color: "border-purple-300 bg-purple-50" }
              ].map((cert, index) => (
                <motion.div
                  key={cert.name}
                  className={`rounded-xl border-2 ${cert.color} p-6 text-center hover:shadow-lg transition-all duration-300`}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                >
                  <div className="mb-4">
                    <cert.badge className="h-10 w-10 mx-auto text-neutral-700" />
                  </div>
                  <h3 className="font-bold text-neutral-900 mb-2">
                    {cert.name}
                  </h3>
                  <p className="text-sm text-neutral-600">
                    {cert.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="relative overflow-hidden rounded-3xl p-10 sm:p-12 md:p-16 text-center bg-neutral-900 text-white shadow-xl">
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0"
                style={{
                  backgroundImage:
                    "repeating-radial-gradient(circle at center, rgba(255,255,255,0.06) 0, rgba(255,255,255,0.06) 1px, rgba(0,0,0,0) 1px, rgba(0,0,0,0) 120px)",
                }}
              />
              <div className="pointer-events-none absolute inset-4 rounded-2xl border border-dashed border-white/20" />
              <div className="relative">
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Scale bill payments with BBPS</h2>
                <p className="mt-4 text-neutral-300 text-lg">Offer reliable recharges and utilities across providers.</p>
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
        <Marquee items={["Electricity", "DTH", "Water", "Broadband", "Gas", "Fastag", "Mobile Prepaid"]} reverse />
      </div>
    </Layout>
  );
};

export default BbpsSoftware; 