'use client'

import React from "react";
import { motion } from "framer-motion";
import Layout from "../../components/Layout";
import ProductPage from "../../components/ProductPage";
import Marquee from "../../components/Marquee";
import { IdCard, ShieldCheck, Fingerprint, FileText, CheckCircle2, Server, Coins, CreditCard, ReceiptIndianRupee, ArrowRight, CarFront, TicketsPlane, Vote, Banknote, Video, UserRound, Landmark, Target, Crosshair, CircleAlert, Zap } from "lucide-react";
import Link from "next/link";
import { Button } from "../../components/ui/button";
import Lottie from "lottie-react";
import fingerprintAnimationData from "../../lottie/fingerprint.json";
import { AnimatedButton } from "@/components/ui/animated-button";

const VerificationSuite: React.FC = () => {
  return (
    <Layout>
      <div className="bg-white">
        <ProductPage
          title={
            <span className="relative inline-block">
              Verification Suite
              <svg
                className="absolute -bottom-2 left-0 w-full h-3 text-brand-green/30"
                viewBox="0 0 200 12"
                fill="currentColor"
                aria-hidden
              >
                <path d="M0,8 Q50,0 100,4 T200,6 L200,12 L0,12 Z" />
              </svg>
            </span>
          }
          description={
            <span
              className="relative inline-block group overflow-hidden"
              onMouseMove={(e) => {
                const target = e.currentTarget as HTMLElement;
                const rect = target.getBoundingClientRect();
                const x = ((e.clientX - rect.left) / rect.width) * 100;
                const y = ((e.clientY - rect.top) / rect.height) * 100;
                target.style.setProperty("--mx", `${x}%`);
                target.style.setProperty("--my", `${y}%`);
              }}
              onMouseLeave={(e) => {
                const target = e.currentTarget as HTMLElement;
                target.style.setProperty("--mx", `-999%`);
                target.style.setProperty("--my", `-999%`);
              }}
            >
              {/* Base text (always visible; no color change on hover) */}
              <span className="relative">
                Identity verification for digital businesses: KYC, document checks, fraud prevention, and ongoing monitoring.
              </span>
                {/* Clarity/contrast overlay revealed only under lens */}
                <span
                  className="pointer-events-none absolute inset-0 z-10"
                  style={{
                    WebkitMaskImage:
                      "radial-gradient(120px 120px at var(--mx,-999%) var(--my,-999%), black 48%, transparent 58%)",
                    maskImage:
                      "radial-gradient(120px 120px at var(--mx,-999%) var(--my,-999%), black 48%, transparent 58%)",
                    filter: "contrast(5000%) brightness(2000%) drop-shadow(0 0 6px rgba(255,255,255,0.2))",
                  }}
                >
                  Identity verification for digital businesses: KYC, document checks, fraud prevention, and ongoing monitoring.
                </span>
              {/* Lens gloss */}
              <span className="pointer-events-none absolute inset-0 z-20">
                <span
                  className="absolute size-20 md:size-24 rounded-full bg-white/6 border border-white/20 shadow-[0_0_18px_-6px_rgba(66,217,107,0.35)]"
                  style={{ left: "var(--mx,-999%)", top: "var(--my,-999%)", transform: "translate(-50%, -50%)", willChange: "transform" }}
                />
              </span>
            </span>
          }
          heroLayout="imageTop"
          theme="light"
          darkFrom="features"
          rightContent={
            <motion.div
              className="w-full flex justify-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 1, ease: "easeInOut" }}
            >
              <div className="relative w-44 h-44 sm:w-56 sm:h-56 md:w-64 md:h-64">
                {/* Floating icons around */}
                <motion.span
                  className="absolute -top-3 -left-3 sm:-top-4 sm:-left-4 rounded-full bg-brand-light-green/40 p-2 backdrop-blur-sm border border-white/30 shadow"
                  animate={{ y: [0, -4, 0, 4, 0], rotate: [0, -6, 0, 6, 0] }}
                  transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                >
                  <ReceiptIndianRupee className="h-4 w-4 sm:h-5 sm:w-5 text-brand-green" />
                </motion.span>
                <motion.span
                  className="absolute -top-2 -right-3 sm:-top-3 sm:-right-4 rounded-full bg-brand-light-green/40 p-2 backdrop-blur-sm border border-white/30 shadow"
                  animate={{ y: [0, 4, 0, -4, 0], rotate: [0, 6, 0, -6, 0] }}
                  transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
                >
                  <CreditCard className="h-4 w-4 sm:h-5 sm:w-5 text-brand-green" />
                </motion.span>
                <motion.span
                  className="absolute -bottom-3 -left-2 sm:-bottom-4 sm:-left-3 rounded-full bg-brand-light-green/40 p-2 backdrop-blur-sm border border-white/30 shadow"
                  animate={{ y: [0, -3, 0, 3, 0], rotate: [0, 4, 0, -4, 0] }}
                  transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
                >
                  <Coins className="h-4 w-4 sm:h-5 sm:w-5 text-brand-green" />
                </motion.span>
                <motion.span
                  className="absolute -bottom-3 -right-2 sm:-bottom-4 sm:-right-3 rounded-full bg-brand-light-green/40 p-2 backdrop-blur-sm border border-white/30 shadow"
                  animate={{ y: [0, 3, 0, -3, 0], rotate: [0, -4, 0, 4, 0] }}
                  transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
                >
                  <IdCard className="h-4 w-4 sm:h-5 sm:w-5 text-brand-green" />
                </motion.span>
                <span className="absolute inset-0 rounded-full bg-[#42D96B]/20 blur-2xl animate-[pulse_3s_ease-in-out_infinite]"></span>
                <motion.div
                  className="absolute inset-0 rounded-full overflow-hidden shadow-xl border-4 border-[#42D96B]"
                  animate={{ y: [0, -6, 0, 6, 0] }}
                  transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                >
                  <img
                    src="/images/verification-suite.png"
                    alt="Verification suite illustration"
                    className="absolute inset-0 w-full h-full object-cover object-center rounded-full"
                  />
                </motion.div>
              </div>
            </motion.div>
          }
          enableHeroAnimations
          ctaHoverGlow
          features={[
            {
              title: "KYC & AML",
              description: "Customer onboarding with simplified KYC, risk scoring, and AML watchlist screening.",
              Icon: ShieldCheck,
            },
            {
              title: "Document Verification",
              description: "Validate PAN, Aadhaar mask/VID, passports, and licenses with liveness and selfie checks.",
              Icon: FileText,
            },
            {
              title: "Biometric Authentication",
              description: "Fingerprint/face matches and liveness detection to stop spoofing and account takeovers.",
              Icon: Fingerprint,
            },
            {
              title: "Sanctions & PEP",
              description: "Screen against sanctions, PEP, and adverse media sources with automated re-checks.",
              Icon: IdCard,
            },
            {
              title: "Decisioning APIs",
              description: "Deterministic workflows with webhooks, audit logs, and configurable review queues.",
              Icon: Server,
            },
            {
              title: "Compliance Ready",
              description: "Policy-aligned templates and secure storage to help meet RBI and data privacy guidelines.",
              Icon: CheckCircle2,
            },
          ]}
          useCases={[
            "Fintech onboarding and loan KYC",
            "Gig workforce identity verification",
            "Merchant screening for marketplaces",
            "Periodic KYC refresh and re-verification",
          ]}
          highlights={[
            "Reduce onboarding drop-offs with fast, accurate checks",
            "Lower fraud and chargebacks with proactive screening",
            "APIs and dashboard for both automated and manual review",
          ]}
          ctaLabel="Request Demo"
        />

        {/* Accuracy Metrics */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-4">
                Industry-Leading Accuracy
              </h2>
              <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
                Our powerful verification delivers exceptional accuracy across all verification types
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { metric: "Overall Accuracy", value: "High", description: "Across all verification types", icon: <Crosshair className="h-7 w-7" />, color: "from-green-500 to-emerald-500 text-green-500" },
                { metric: "False Positive Rate", value: "Lowest", description: "Minimal legitimate rejections", icon: <CircleAlert className="h-7 w-7" />, color: "from-blue-500 to-cyan-500 text-blue-500" },
                { metric: "Processing Speed", value: "Lightning", description: "Average verification time", icon: <Zap className="h-7 w-7" />, color: "from-purple-500 to-pink-500 text-purple-500" },
                { metric: "Fraud Detection", value: "Best ", description: "Suspicious document identification", icon: <ShieldCheck className="h-7 w-7" />, color: "from-orange-500 to-red-500 text-orange-500" }
              ].map((stat, index) => (
                <motion.div
                  key={stat.metric}
                  className="relative group"
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  {/* <div className={`absolute inset-0 bg-gradient-to-br ${stat.color} rounded-2xl opacity-10 group-hover:opacity-20 transition-opacity duration-300`} /> */}
                  <div className="relative bg-white rounded-2xl border border-neutral-200 p-8 text-center hover:shadow-xl transition-all duration-300 h-full">
                    <div className={`text-4xl mb-4 group-hover:scale-110 transition-transform duration-300 flex items-center justify-center ${stat.color}`}>
                      {stat.icon}
                    </div>
                    <div className={`text-4xl font-bold bg-gradient-to-br ${stat.color} bg-clip-text text-transparent mb-2`}>
                      {stat.value}
                    </div>
                    <h3 className="text-xl font-bold text-neutral-900 mb-3">
                      {stat.metric}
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
        
        {/* Verification Types Showcase */}
        <section className="py-20 bg-gradient-to-b from-white to-neutral-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-4">
                Comprehensive Verification Types
              </h2>
              <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
                Support multiple document types and verification methods for complete identity assurance
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { type: "Aadhaar", description: "Masked KYC with OTP verification", icon: <IdCard className="h-7 w-7 " /> },
                { type: "PAN Card", description: "Real-time verification with income tax data", icon: <IdCard className="h-7 w-7" /> },
                { type: "Driving License", description: "State RTO integration for license verification", icon: <CarFront className="h-7 w-7" /> },
                { type: "Passport", description: "MEA database verification for authenticity", icon: <TicketsPlane className="h-7 w-7" /> },
                { type: "Voter ID", description: "Election Commission database verification", icon: <Vote className="h-7 w-7" /> },
                { type: "Bank Account", description: "Penny drop and account holder verification", icon: <Landmark className="h-7 w-7" /> },
                { type: "Face Match", description: "Biometric face matching with liveness", icon: <UserRound className="h-7 w-7" /> },
                { type: "Video KYC", description: "Live video verification with AI assistance", icon: <Video className="h-7 w-7" /> }
              ].map((verification, index) => (
                <motion.div
                  key={verification.type}
                  className="group relative rounded-3xl border border-neutral-200 bg-neutral-50 p-8 transition-all duration-300 hover:shadow-xl hover:shadow-black/5 hover:border-brand-green/20"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                  whileHover={{
                    y: -8,
                    transition: { duration: 0.3, ease: "easeOut" },
                  }}
                >
                  <motion.div
                    whileHover={{
                      scale: 1.1,
                      rotate: [0, -5, 5, 0],
                      transition: { duration: 0.4 },
                    }}
                    className="bg-brand-light-green text-brand-green w-16 h-16 flex items-center justify-center rounded-2xl mb-6 transition-all duration-300 group-hover:bg-brand-green group-hover:text-white"
                  >
                    <div className="text-3xl group-hover:text-white">
                      {verification.icon}
                    </div>
                  </motion.div>
                  <h3 className="text-xl font-semibold text-neutral-900 mb-3 leading-tight">
                    {verification.type}
                  </h3>
                  <p className="text-neutral-600 leading-relaxed mb-4">
                    {verification.description}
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
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Verify identities with confidence</h2>
                <p className="mt-4 text-neutral-300 text-lg">Fast KYC, document checks, liveness and ongoing monitoring — all in one suite.</p>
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
          items={[
            "Aadhaar Masked KYC",
            "PAN Verification",
            "Liveness Detection",
            "PEP Screening",
            "Watchlist Checks",
            "OCR & Face Match",
          ]}
        />
      </div>
    </Layout>
  );
};

export default VerificationSuite; 