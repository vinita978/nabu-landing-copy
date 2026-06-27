'use client'

import React from "react";
import { motion } from "framer-motion";
import Layout from "../../components/Layout";
import ProductPage from "../../components/ProductPage";
import Marquee from "../../components/Marquee";
import Link from "next/link";
import { Button } from "../../components/ui/button";
import { ArrowRight, Users as UsersIcon, Receipt as ReceiptIcon, Clock4 as ClockIcon } from "lucide-react";
import { Banknote, Users, Receipt, Clock4, ShieldCheck, CheckCircle2, CheckCircle, BarChart, Search, MapPin, FileText, Building2, Zap, Clock, Trophy, UserCheck, Shield, Lock, ClipboardList } from "lucide-react";
import Lottie from "lottie-react";
import payoutAnimationData from "../../lottie/payout.json";
import { AnimatedButton } from "@/components/ui/animated-button";
const DisbursementService: React.FC = () => {
  return (
    <Layout>
      <div className="bg-white">
        <ProductPage
          title={
            <span className="relative inline-block">
              Disbursement Service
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
              <span className="relative">Streamline payouts for salaries, refunds, vendor payments, and incentives with automated reconciliation.</span>
              <span className="pointer-events-none absolute inset-0 z-10" style={{ WebkitMaskImage: "radial-gradient(120px 120px at var(--mx,-999%) var(--my,-999%), black 48%, transparent 58%)", maskImage: "radial-gradient(120px 120px at var(--mx,-999%) var(--my,-999%), black 48%, transparent 58%)", filter: "contrast(135%) brightness(112%) drop-shadow(0 0 6px rgba(255,255,255,0.2))" }}>
                Streamline payouts for salaries, refunds, vendor payments, and incentives with automated reconciliation.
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
                  <UsersIcon className="h-5 w-5 text-brand-green" />
                </motion.span>
                <motion.span className="absolute -top-2 -right-3 rounded-full bg-brand-light-green/40 p-2 border border-white/30 shadow" animate={{ y: [0, 4, 0, -4, 0], rotate: [0, 6, 0, -6, 0] }} transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}>
                  <UsersIcon className="h-5 w-5 text-brand-green" />
                </motion.span>
                <motion.span className="absolute -bottom-3 -left-2 rounded-full bg-brand-light-green/40 p-2 border border-white/30 shadow" animate={{ y: [0, -3, 0, 3, 0], rotate: [0, 4, 0, -4, 0] }} transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}>
                  <ReceiptIcon className="h-5 w-5 text-brand-green" />
                </motion.span>
                <motion.span className="absolute -bottom-3 -right-2 rounded-full bg-brand-light-green/40 p-2 border border-white/30 shadow" animate={{ y: [0, 3, 0, -3, 0], rotate: [0, -4, 0, 4, 0] }} transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}>
                  <ClockIcon className="h-5 w-5 text-brand-green" />
                </motion.span>
                <span className="absolute inset-0 rounded-full bg-[#42D96B]/20 blur-2xl animate-[pulse_3s_ease-in-out_infinite]"></span>
                <motion.div className="absolute inset-0 rounded-full overflow-hidden shadow-xl border-4 border-[#42D96B]" animate={{ y: [0, -6, 0, 6, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}>
                  <img src="/images/disbursement.png" alt="Disbursement service illustration" className="absolute inset-0 w-full h-full object-cover object-center rounded-full" />
                </motion.div>
              </div>
            </motion.div>
          }
          features={[
            { title: "Bulk & Scheduled Payouts", description: "Upload files or call APIs to pay thousands in one go with schedules and approvals.", Icon: Users },
            { title: "Bank & UPI Rails", description: "IMPS/NEFT/RTGS and UPI transfers with status webhooks.", Icon: Banknote },
            { title: "Reconciliation", description: "Automated matching, UTR tracking, and ledger exports.", Icon: Receipt },
            { title: "Retries & Queues", description: "Smart retries and pending queues for failed or timed‑out transactions.", Icon: Clock4 },
            { title: "Maker‑Checker", description: "User roles, limits, and approvals to control risk.", Icon: ShieldCheck },
            { title: "Compliance", description: "Payout policies, audit trails, and GST-ready reports.", Icon: CheckCircle2 },
          ]}
          useCases={["Salary & stipend payouts", "Marketplace seller settlements", "Insurance claim disbursals", "Refunds & cashbacks"]}
          highlights={["Reduce ops overhead", "Real‑time visibility on statuses", "Secure, compliant workflows"]}
          ctaLabel="Start Payouts"
        />
        {/* Beneficiary Management Section */}
        <section className="py-20 bg-gradient-to-b from-white to-neutral-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-4">
                Advanced Beneficiary Management
              </h2>
              <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
                Streamline payouts with intelligent beneficiary verification and management
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                { title: "Auto Verification", description: "Penny drop verification for new beneficiaries", icon: CheckCircle, color: "bg-green-50 border-green-200 text-green-500" },
                { title: "Bulk Import/Export", description: "CSV upload for thousands of beneficiaries", icon: BarChart, color: "bg-blue-50 border-blue-200 text-blue-500" },
                { title: "Duplicate Detection", description: "Smart algorithms to prevent duplicate entries", icon: Search, color: "bg-purple-50 border-purple-200 text-purple-500" },
                { title: "Status Tracking", description: "Active, blocked, and pending verification states", icon: MapPin, color: "bg-orange-50 border-orange-200 text-orange-500" },
                { title: "History & Audit", description: "Complete transaction history per beneficiary", icon: FileText, color: "bg-pink-50 border-pink-200 text-pink-500" },
                { title: "Bank Validation", description: "IFSC verification and bank name matching", icon: Building2, color: "bg-cyan-50 border-cyan-200 text-cyan-500" }
              ].map((feature, index) => (
                <motion.div
                  key={feature.title}
                  className={`${feature.color} rounded-xl border-2 p-6 hover:shadow-lg transition-all duration-300`}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ scale: 1.02, y: -2 }}
                >
                  <div className="mb-4">
                    <feature.icon className="h-8 w-8" />
                  </div>
                  <h3 className="font-bold text-neutral-900 mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-neutral-600 leading-relaxed">
                    {feature.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Settlement Timeline */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-4">
                Settlement Timeline
              </h2>
              <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
                Choose the right settlement mode based on urgency and cost
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { 
                  mode: "IMPS", 
                  time: "Instant", 
                  description: "24x7 instant transfers", 
                  icon: Zap,
                  gradient: "from-yellow-500 to-orange-500 text-yellow-500",
                  features: ["Available 24x7", "Up to ₹2 lakh", "Instant confirmation"]
                },
                { 
                  mode: "NEFT", 
                  time: "30 minutes", 
                  description: "Next available NEFT batch", 
                  icon: Clock,
                  gradient: "from-blue-500 to-cyan-500 text-blue-500",
                  features: ["Working hours only", "No upper limit", "Batch processing"]
                },
                { 
                  mode: "RTGS", 
                  time: "30 minutes", 
                  description: "Real-time gross settlement", 
                  icon: Trophy,
                  gradient: "from-purple-500 to-pink-500 text-purple-500",
                  features: ["Minimum ₹2 lakh", "High value transfers", "Real-time processing"]
                }
              ].map((settlement, index) => (
                <motion.div
                  key={settlement.mode}
                  className="relative group"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                >
                  <div className={`absolute inset-0 bg-gradient-to-br ${settlement.gradient} rounded-2xl opacity-10 group-hover:opacity-20 transition-opacity duration-300`} />
                  <div className="relative bg-white rounded-2xl border-2 border-neutral-200 p-8 text-center hover:shadow-xl transition-all duration-300">
                    <div className={`mb-4 group-hover:scale-110 transition-transform duration-300 ${settlement.gradient}`}>
                      <settlement.icon className="h-10 w-10 mx-auto" />
                    </div>
                    <h3 className="text-2xl font-bold text-neutral-900 mb-2">
                      {settlement.mode}
                    </h3>
                    <div className={`text-lg font-semibold bg-gradient-to-r ${settlement.gradient} bg-clip-text text-transparent mb-1`}>
                      {settlement.time}
                    </div>
                    
                    <p className="text-sm text-neutral-600 mb-6">
                      {settlement.description}
                    </p>
                    <ul className="space-y-2">
                      {settlement.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center gap-2 text-sm text-neutral-700">
                          <div className="w-1.5 h-1.5 rounded-full bg-brand-green" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Security Features */}
        <section className="py-20 bg-gradient-to-b from-neutral-50 to-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-4">
                Enterprise-Grade Security
              </h2>
              <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
                Multi-layered security controls to protect your disbursements
              </p>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-8">
                {[
                  {
                    title: "Maker-Checker Workflow",
                    description: "Multi-level approval process with role-based permissions and transaction limits",
                    icon: UserCheck
                  },
                  {
                    title: "Real-time Fraud Detection",
                    description: "AI-powered monitoring for unusual patterns and velocity checks",
                    icon: Shield
                  },
                  {
                    title: "Encrypted Data Storage",
                    description: "AES-256 encryption for all sensitive beneficiary and transaction data",
                    icon: Lock
                  },
                  {
                    title: "Audit Trail",
                    description: "Immutable logs of all actions with user tracking and timestamps",
                    icon: ClipboardList
                  }
                ].map((security, index) => (
                  <motion.div
                    key={security.title}
                    className="flex items-start gap-4"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                  >
                    <div className="flex-shrink-0">
                      <security.icon className="h-8 w-8 text-brand-green" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-neutral-900 mb-2">
                        {security.title}
                      </h3>
                      <p className="text-neutral-600 leading-relaxed">
                        {security.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
              
              <motion.div
                className="relative"
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <div className="bg-neutral-900 rounded-2xl p-8 text-white">
                  <h3 className="text-xl font-bold mb-6">Security Dashboard</h3>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center p-3 bg-neutral-800 rounded-lg">
                      <span className="text-sm">Active Sessions</span>
                      <span className="text-green-400 font-semibold">24</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-neutral-800 rounded-lg">
                      <span className="text-sm">Pending Approvals</span>
                      <span className="text-yellow-400 font-semibold">7</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-neutral-800 rounded-lg">
                      <span className="text-sm">Failed Attempts</span>
                      <span className="text-red-400 font-semibold">0</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-neutral-800 rounded-lg">
                      <span className="text-sm">Security Score</span>
                      <span className="text-brand-green font-semibold">98%</span>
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
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Payouts at scale with total control</h2>
                <p className="mt-4 text-neutral-300 text-lg">Automate reconciliation and track every UTR in real time.</p>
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
        <Marquee items={["IMPS", "NEFT", "RTGS", "UPI", "UTR Tracking", "Maker‑Checker", "Status Webhooks"]} />
      </div>
    </Layout>
  );
};

export default DisbursementService; 