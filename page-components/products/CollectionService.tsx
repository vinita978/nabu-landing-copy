'use client'

import React from "react";
import { motion } from "framer-motion";
import Layout from "../../components/Layout";
import ProductPage from "../../components/ProductPage";
import Marquee from "../../components/Marquee";
import Link from "next/link";
import { Button } from "../../components/ui/button";
import { ArrowRight, Banknote, Bolt, Bot, CheckCircle, Clock, CreditCard, Inbox as InboxIcon, Landmark as LandmarkIcon, Link as LinkIcon, QrCode, Smartphone, Wallet, Wallet as WalletIcon } from "lucide-react";
import { Inbox, Bell, Landmark, ShieldCheck, ClipboardCheck, BarChart3 } from "lucide-react";
import Lottie from "lottie-react";
import collectionAnimationData from "../../lottie/collection.json";
import { AnimatedButton } from "@/components/ui/animated-button";

const CollectionService: React.FC = () => {
  return (
    <Layout>
      <div className="bg-white">
        <ProductPage
          title={
            <span className="relative inline-block">
              Collection Service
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
              <span className="relative">Improve receivables with automated reminders, payment links, and bank reconciliation.</span>
              <span className="pointer-events-none absolute inset-0 z-10" style={{ WebkitMaskImage: "radial-gradient(120px 120px at var(--mx,-999%) var(--my,-999%), black 48%, transparent 58%)", maskImage: "radial-gradient(120px 120px at var(--mx,-999%) var(--my,-999%), black 48%, transparent 58%)", filter: "contrast(135%) brightness(112%) drop-shadow(0 0 6px rgba(255,255,255,0.2))" }}>
                Improve receivables with automated reminders, payment links, and bank reconciliation.
              </span>
              <span className="pointer-events-none absolute inset-0 z-20">
                <span className="absolute size-20 md:size-24 rounded-full bg-white/6 border border-white/20 shadow-[0_0_18px_-6px_rgba(66,217,107,0.35)]" style={{ left: "var(--mx,-999%)", top: "var(--my,-999%)", transform: "translate(-50%, -50%)" }} />
              </span>
            </span>
          }
          heroLayout="imageTop"
          theme="dark"
          darkFrom="features"
          enableHeroAnimations
          ctaHoverGlow
          rightContent={
            <motion.div className="w-full flex justify-center" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 1, ease: "easeInOut" }}>
              <div className="relative w-44 h-44 sm:w-56 sm:h-56 md:w-64 md:h-64">
                <motion.span className="absolute -top-3 -left-3 rounded-full bg-brand-light-green/40 p-2 border border-white/30 shadow" animate={{ y: [0, -4, 0, 4, 0], rotate: [0, -6, 0, 6, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}>
                  <InboxIcon className="h-5 w-5 text-brand-green" />
                </motion.span>
                <motion.span className="absolute -top-2 -right-3 rounded-full bg-brand-light-green/40 p-2 border border-white/30 shadow" animate={{ y: [0, 4, 0, -4, 0], rotate: [0, 6, 0, -6, 0] }} transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}>
                  <LandmarkIcon className="h-5 w-5 text-brand-green" />
                </motion.span>
                <motion.span className="absolute -bottom-3 -left-2 rounded-full bg-brand-light-green/40 p-2 border border-white/30 shadow" animate={{ y: [0, -3, 0, 3, 0], rotate: [0, 4, 0, -4, 0] }} transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}>
                  <WalletIcon className="h-5 w-5 text-brand-green" />
                </motion.span>
                <motion.span className="absolute -bottom-3 -right-2 rounded-full bg-brand-light-green/40 p-2 border border-white/30 shadow" animate={{ y: [0, 3, 0, -3, 0], rotate: [0, -4, 0, 4, 0] }} transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}>
                  <ArrowRight className="h-5 w-5 text-brand-green" />
                </motion.span>
                <span className="absolute inset-0 rounded-full bg-[#42D96B]/20 blur-2xl animate-[pulse_3s_ease-in-out_infinite]"></span>
                <motion.div className="absolute inset-0 rounded-full overflow-hidden shadow-xl border-4 border-[#42D96B] flex items-center justify-center" animate={{ y: [0, -6, 0, 6, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}>
                  <Lottie animationData={collectionAnimationData} loop autoplay style={{ height: "82%", width: "82%" }} />
                </motion.div>
              </div>
            </motion.div>
          }
          features={[
            { title: "Payment Links & QR", description: "Collect via cards, UPI, and netbanking with instant confirmation.", Icon: Inbox },
            { title: "Smart Reminders", description: "Automated reminder schedules over email/SMS/WhatsApp.", Icon: Bell },
            { title: "Bank Reconciliation", description: "Match incoming payments to invoices with UTR and statement parsing.", Icon: Landmark },
            { title: "Risk Controls", description: "Limits, whitelisting, and dispute workflows.", Icon: ShieldCheck },
            { title: "Invoice Tracking", description: "Aging, partial payments, and adjustments.", Icon: ClipboardCheck },
            { title: "Collections Analytics", description: "DSO, recovery rates, and collector performance.", Icon: BarChart3 },
          ]}
          useCases={["SMB collections", "Edtech fees", "B2B invoice payments", "Subscription renewals"]}
          highlights={["Faster cash conversion", "Reduced manual follow‑ups", "Customer‑friendly experience"]}
          ctaLabel="Get Now!"
        />
        {/* Payment Methods Grid */}
        <section className="py-20 bg-gradient-to-b from-white to-neutral-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-4">
                Accept All Payment Methods
              </h2>
              <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
                Offer customers flexibility with multiple payment options for faster collections
              </p>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6"> 
              {[
                { name: "UPI", icon: Smartphone, description: "PhonePe, GPay, Paytm", color: "bg-blue-50 border-blue-200 text-blue-500" },
                { name: "Cards", icon: CreditCard, description: "Visa, Mastercard, RuPay", color: "bg-green-50 border-green-200 text-green-500" },
                { name: "Net Banking", icon: Banknote, description: "All major banks", color: "bg-purple-50 border-purple-200 text-purple-500" },
                { name: "Wallets", icon: Wallet, description: "Amazon Pay, PhonePe", color: "bg-orange-50 border-orange-200 text-orange-500" },
                { name: "QR Code", icon: QrCode, description: "Static & Dynamic QR", color: "bg-pink-50 border-pink-200 text-pink-500" },
                { name: "Payment Links", icon: LinkIcon , description: "SMS, Email, WhatsApp", color: "bg-cyan-50 border-cyan-200 text-cyan-500" }
              ].map((method, index) => (
                <motion.div
                  key={method.name}
                  className={`${method.color} rounded-xl border-2 p-6 text-center hover:shadow-lg transition-all duration-300`}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ scale: 1.05, y: -4 }}
                >
                  <div className="text-3xl mb-3 flex items-center justify-center">
                    <method.icon className="h-10 w-10 group-hover:text-brand-green transition-colors duration-300 " />
                  </div>
                  <h3 className="font-bold text-neutral-900 mb-2">
                    {method.name}
                  </h3>
                  <p className="text-sm text-neutral-600">
                    {method.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Success Metrics Dashboard */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-4">
                Real Results from Real Businesses
              </h2>
              <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
                See how our collection service transforms cash flow for growing companies
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                {  label: "Faster Collection", description: "Average reduction in Days Sales Outstanding", icon: Bolt, color: "from-green-500 to-emerald-500" },
                {  label: "Reminder Automation", description: "Automated reminders that eliminate manual follow-ups", icon: Bot, color: "from-blue-500 to-cyan-500" },
                {  label: "Payment Success", description: "Success rate with multiple payment methods", icon: CheckCircle, color: "from-purple-500 to-pink-500" },
                {  label: "Reconciliation Time", description: "Reduction in manual bank matching", icon: Clock, color: "from-orange-500 to-red-500" }
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  className="relative group"
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <div className={`absolute inset-0 bg-gradient-to-br ${stat.color} rounded-2xl opacity-10 group-hover:opacity-20 transition-opacity duration-300`} />
                  <div className="relative bg-white rounded-2xl border border-neutral-200 p-8 text-center hover:shadow-xl transition-all duration-300">
                    <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300 flex items-center justify-center">
                      <stat.icon className="h-10 w-10 group-hover:text-brand-green transition-colors duration-300 " />
                    </div>
                    <h3 className="text-xl font-bold text-neutral-900 mb-3">
                      {stat.label}
                    </h3>
                    <p className="text-sm text-neutral-600 leading-relaxed">
                      {stat.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* API Documentation Preview */}
        <section className="py-20 bg-gradient-to-b from-neutral-50 to-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-6">
                  Developer-Friendly APIs
                </h2>
                <p className="text-lg text-neutral-600 mb-8">
                  Integrate collection workflows into your existing systems with our comprehensive REST APIs and webhooks.
                </p>
                
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 rounded-full bg-brand-green flex items-center justify-center flex-shrink-0">
                      <span className="text-white text-sm font-bold">1</span>
                    </div>
                    <div>
                      <h3 className="font-bold text-neutral-900 mb-2">Create Payment Link</h3>
                      <p className="text-neutral-600 text-sm">Generate branded payment links with custom amounts and due dates</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 rounded-full bg-brand-green flex items-center justify-center flex-shrink-0">
                      <span className="text-white text-sm font-bold">2</span>
                    </div>
                    <div>
                      <h3 className="font-bold text-neutral-900 mb-2">Track Payment Status</h3>
                      <p className="text-neutral-600 text-sm">Real-time webhooks for payment confirmations and failures</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 rounded-full bg-brand-green flex items-center justify-center flex-shrink-0">
                      <span className="text-white text-sm font-bold">3</span>
                    </div>
                    <div>
                      <h3 className="font-bold text-neutral-900 mb-2">Automated Reconciliation</h3>
                      <p className="text-neutral-600 text-sm">Match payments to invoices automatically with UTR tracking</p>
                    </div>
                  </div>
                </div>
                
                
              </div>
              
              <div className="relative">
                <motion.div
                  className="bg-neutral-900 rounded-xl p-6 font-mono text-sm overflow-hidden"
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                >
                  <div className="flex items-center gap-2 mb-4">
                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                    <span className="text-neutral-400 ml-4">collection-api.js <span className="text-xs text-neutral-500">*mock</span></span>
                  </div>
                  
                  <div className="text-green-400">
                    <div className="text-blue-400">POST</div>
                    <div className="text-white">/api/v1/payment-links</div>
                    <br />
                    <div className="text-gray-400">// Create payment link</div>
                    <div className="text-white">{"{"}</div>
                    <div className="ml-4 text-blue-400">"amount"<span className="text-white">:</span> <span className="text-yellow-400">5000</span><span className="text-white">,</span></div>
                    <div className="ml-4 text-blue-400">"currency"<span className="text-white">:</span> <span className="text-green-400">"INR"</span><span className="text-white">,</span></div>
                    <div className="ml-4 text-blue-400">"customer_id"<span className="text-white">:</span> <span className="text-green-400">"cust_001"</span><span className="text-white">,</span></div>
                    <div className="ml-4 text-blue-400">"invoice_number"<span className="text-white">:</span> <span className="text-green-400">"INV-2024-001"</span><span className="text-white">,</span></div>
                    <div className="ml-4 text-blue-400">"due_date"<span className="text-white">:</span> <span className="text-green-400">"2024-02-15"</span></div>
                    <div className="text-white">{"}"}</div>
                    
                    <br />
                    <div className="text-gray-400">// Response</div>
                    <div className="text-white">{"{"}</div>
                    <div className="ml-4 text-blue-400">"payment_link_id"<span className="text-white">:</span> <span className="text-green-400">"pl_abc123"</span><span className="text-white">,</span></div>
                    <div className="ml-4 text-blue-400">"payment_url"<span className="text-white">:</span> <span className="text-green-400">"https://pay.nabu.com/pl_abc123"</span><span className="text-white">,</span></div>
                    <div className="ml-4 text-blue-400">"status"<span className="text-white">:</span> <span className="text-green-400">"active"</span></div>
                    <div className="text-white">{"}"}</div>
                  </div>
                </motion.div>
              </div>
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
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Collect faster, reconcile smarter</h2>
                <p className="mt-4 text-neutral-300 text-lg">Automate reminders and bank matching to speed up cash flow.</p>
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
        <Marquee items={["Payment Links", "UPI QR", "Reminders", "Reconciliation", "DSO", "Invoice Aging", "Recovery Rate"]} />
      </div>
    </Layout>
  );
};

export default CollectionService; 