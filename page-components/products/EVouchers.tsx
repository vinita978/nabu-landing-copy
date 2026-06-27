'use client'

import React from "react";
import { motion } from "framer-motion";
import Layout from "../../components/Layout";
import ProductPage from "../../components/ProductPage";
import Marquee from "../../components/Marquee";
import { TicketPercent, Gift, Wallet, QrCode, Megaphone, BarChart3, ArrowRight, CreditCard, MessageSquare, ShoppingBag, ShoppingCart, Store, Cloud, Target, Mail, Zap, MessageCircle, Search, Camera, Facebook, Instagram } from "lucide-react";
import Link from "next/link";
import { Button } from "../../components/ui/button";
import { AnimatedButton } from "@/components/ui/animated-button";

const EVouchers: React.FC = () => {
  return (
  <Layout >
      <div className="bg-white">
        <ProductPage
          title={
            <span className="relative inline-block">
              E-Vouchers 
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
              <span className="relative">Issue, distribute, and redeem digital vouchers for promotions, loyalty rewards, and employee benefits with ease. Our system supports customizable voucher campaigns, secure delivery through multiple channels, and real-time tracking of usage. Businesses can boost customer engagement, simplify reward distribution, and gain valuable insights through detailed analytics and reporting.</span>
              <span
                className="pointer-events-none absolute inset-0 z-10"
                style={{
                  WebkitMaskImage:
                    "radial-gradient(120px 120px at var(--mx,-999%) var(--my,-999%), black 48%, transparent 58%)",
                  maskImage:
                    "radial-gradient(120px 120px at var(--mx,-999%) var(--my,-999%), black 48%, transparent 58%)",
                  filter: "contrast(135%) brightness(112%) drop-shadow(0 0 6px rgba(255,255,255,0.2))",
                }}
              >
                Issue, distribute, and redeem digital vouchers for promotions, loyalty rewards, and employee benefits with ease. Our system supports customizable voucher campaigns, secure delivery through multiple channels, and real-time tracking of usage. Businesses can boost customer engagement, simplify reward distribution, and gain valuable insights through detailed analytics and reporting.
              </span>
              <span className="pointer-events-none absolute inset-0 z-20">
                <span
                  className="absolute size-20 md:size-24 rounded-full bg-white/6 border border-white/20 shadow-[0_0_18px_-6px_rgba(66,217,107,0.35)]"
                  style={{ left: "var(--mx,-999%)", top: "var(--my,-999%)", transform: "translate(-50%, -50%)" }}
                />
              </span>
            </span>
          }
          heroLayout="leftRight"
          theme="dark"
          darkFrom="features"
          enableHeroAnimations
          ctaHoverGlow
          rightContent={
            <motion.div
              className="w-full flex justify-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 1, ease: "easeInOut" }}
            >
              <div className="relative w-44 h-44 sm:w-56 sm:h-56 md:w-64 md:h-64">
                <motion.span className="absolute -top-3 -left-3 rounded-full bg-brand-light-green/40 p-2 border border-white/30 shadow" animate={{ y: [0, -4, 0, 4, 0], rotate: [0, -6, 0, 6, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}>
                  <Gift className="h-5 w-5 text-brand-green" />
                </motion.span>
                <motion.span className="absolute -top-2 -right-3 rounded-full bg-brand-light-green/40 p-2 border border-white/30 shadow" animate={{ y: [0, 4, 0, -4, 0], rotate: [0, 6, 0, -6, 0] }} transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}>
                  <TicketPercent className="h-5 w-5 text-brand-green" />
                </motion.span>
                <motion.span className="absolute -bottom-3 -left-2 rounded-full bg-brand-light-green/40 p-2 border border-white/30 shadow" animate={{ y: [0, -3, 0, 3, 0], rotate: [0, 4, 0, -4, 0] }} transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}>
                  <Wallet className="h-5 w-5 text-brand-green" />
                </motion.span>
                <motion.span className="absolute -bottom-3 -right-2 rounded-full bg-brand-light-green/40 p-2 border border-white/30 shadow" animate={{ y: [0, 3, 0, -3, 0], rotate: [0, -4, 0, 4, 0] }} transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}>
                  <CreditCard className="h-5 w-5 text-brand-green" />
                </motion.span>
                <span className="absolute inset-0 rounded-full bg-[#42D96B]/20 blur-2xl animate-[pulse_3s_ease-in-out_infinite]"></span>
                <motion.div className="absolute inset-0 rounded-full overflow-hidden shadow-xl border-4 border-[#42D96B]" animate={{ y: [0, -6, 0, 6, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}>
                  <img src="/images/e-vouchers.png" alt="EVouchers illustration" className="absolute inset-0 w-full h-full object-cover object-center rounded-full" />
                </motion.div>
              </div>
            </motion.div>
          }
          features={[
            { title: "Voucher Issuance", description: "Create single-use or bulk vouchers with expiry, denominations, and branding.", Icon: TicketPercent },
            { title: "Multi‑channel Delivery", description: "Send via SMS, email, QR, or API; control redemption rules and limits.", Icon: Megaphone },
            { title: "Stored Balance", description: "Wallet-like balance tracking with partial redemptions and audit logs.", Icon: Wallet },
            { title: "QR & POS", description: "QR codes and POS integrations for fast, in-store or remote redemption.", Icon: QrCode },
            { title: "Gifting & Rewards", description: "Gift cards, referral codes, and cashback vouchers to drive retention.", Icon: Gift },
            { title: "Analytics", description: "Campaign performance, breakage, and cohort insights.", Icon: BarChart3 },
          ]}
          useCases={["Employee rewards", "Refund/store credit", "Partner incentives"]}
          highlights={["Fraud controls with rate limits and device checks", "Flexible APIs and dashboard", "GST-compliant invoicing"]}
          ctaLabel="Launch a Voucher Program"
        />

        {/* Pricing Tiers Section */}
        <section className="py-20 bg-gradient-to-b from-white to-neutral-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-4">
                Flexible Plans for your Voucher Program
              </h2>
              <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
                Choose the perfect plan for your voucher program scale
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Starter Plan */}
              <motion.div 
                className="relative rounded-2xl border border-neutral-200 bg-white p-8 shadow-sm hover:shadow-lg transition-all duration-300"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <div className="mb-6">
                  <h3 className="text-xl font-bold text-neutral-900">Starter</h3>
                  <p className="text-neutral-600 mt-2">Perfect for small campaigns</p>
                  
                </div>
                <ul className="space-y-3 mb-8">
                  <li className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-brand-green" />
                    <span className="text-sm text-neutral-700">Up to 1,000 vouchers/month</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-brand-green" />
                    <span className="text-sm text-neutral-700">SMS & Email delivery</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-brand-green" />
                    <span className="text-sm text-neutral-700">Basic analytics</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-brand-green" />
                    <span className="text-sm text-neutral-700">QR code generation</span>
                  </li>
                </ul>
                <Button className="w-full rounded-lg bg-neutral-900 text-white hover:bg-neutral-800">
                  Get Started
                </Button>
              </motion.div>

              {/* Professional Plan */}
              <motion.div 
                className="relative rounded-2xl border-2 border-brand-green bg-white p-8 shadow-lg hover:shadow-xl transition-all duration-300"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
              >
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <span className="bg-brand-green text-white px-4 py-1 rounded-full text-sm font-medium">
                    Most Popular
                  </span>
                </div>
                <div className="mb-6">
                  <h3 className="text-xl font-bold text-neutral-900">Professional</h3>
                  <p className="text-neutral-600 mt-2">For growing businesses</p>
                  
                </div>
                <ul className="space-y-3 mb-8">
                  <li className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-brand-green" />
                    <span className="text-sm text-neutral-700">Up to 10,000 vouchers/month</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-brand-green" />
                    <span className="text-sm text-neutral-700">Multi-channel delivery</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-brand-green" />
                    <span className="text-sm text-neutral-700">Advanced analytics & insights</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-brand-green" />
                    <span className="text-sm text-neutral-700">Custom branding</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-brand-green" />
                    <span className="text-sm text-neutral-700">API access</span>
                  </li>
                </ul>
                <Button className="w-full rounded-lg bg-brand-green text-white hover:bg-brand-green/90">
                  Start Free Trial
                </Button>
              </motion.div>

              {/* Enterprise Plan */}
              <motion.div 
                className="relative rounded-2xl border border-neutral-200 bg-white p-8 shadow-sm hover:shadow-lg transition-all duration-300"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <div className="mb-6">
                  <h3 className="text-xl font-bold text-neutral-900">Enterprise</h3>
                  <p className="text-neutral-600 mt-2">For large-scale operations</p>
                  
                </div>
                <ul className="space-y-3 mb-8">
                  <li className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-brand-green" />
                    <span className="text-sm text-neutral-700">Unlimited vouchers</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-brand-green" />
                    <span className="text-sm text-neutral-700">White-label solution</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-brand-green" />
                    <span className="text-sm text-neutral-700">Dedicated support</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-brand-green" />
                    <span className="text-sm text-neutral-700">Custom integrations</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-brand-green" />
                    <span className="text-sm text-neutral-700">SLA guarantee</span>
                  </li>
                </ul>
                <Button className="w-full rounded-lg bg-neutral-900 text-white hover:bg-neutral-800">
                  Contact Sales
                </Button>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Integration Showcase */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-4">
                Seamless Integrations
              </h2>
              <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
                Connect with your existing tools and platforms for a unified experience
              </p>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8">
              {[
                { name: "WhatsApp", logo: MessageSquare },
                { name: "Shopify", logo: ShoppingBag },
                { name: "WooCommerce", logo: ShoppingCart },
                { name: "Magento", logo: Store },
                { name: "Salesforce", logo: Cloud },
                { name: "HubSpot", logo: Target },
                { name: "Mailchimp", logo: Mail },
                { name: "Zapier", logo: Zap },
                { name: "Slack", logo: MessageCircle },
                { name: "Google Ads", logo: Search },
                { name: "Facebook", logo: Facebook },
                { name: "Instagram", logo: Camera }
              ].map((integration, index) => (
                <motion.div
                  key={integration.name}
                  className="group text-center p-6 rounded-xl border border-neutral-200 hover:border-brand-green/30 hover:shadow-lg transition-all duration-300"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  whileHover={{ y: -4 }}
                >
                  <div className="mb-3 group-hover:scale-110 transition-transform duration-300">
                    <integration.logo className="h-8 w-8 text-brand-green mx-auto" />
                  </div>
                  <h3 className="font-medium text-neutral-900 group-hover:text-brand-green transition-colors duration-300">
                    {integration.name}
                  </h3>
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
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Drive loyalty with digital vouchers</h2>
                <p className="mt-4 text-neutral-300 text-lg">Launch, distribute, and track campaigns that convert.</p>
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
        <Marquee
          items={["Gift Cards", "Promo Codes", "Employee Rewards", "Wallet Balance", "QR Redeem", "POS Integrations"]}
          reverse
        />
      </div>
    </Layout>
  );
};

export default EVouchers; 