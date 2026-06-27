'use client'

import React from "react";
import { motion } from "framer-motion";
import Layout from "../../components/Layout";
import ProductPage from "../../components/ProductPage";
import Marquee from "../../components/Marquee";
import {
  Braces,
  Boxes,
  Cpu,
  Cloud,
  Shield,
  Rocket,
  MonitorSmartphone,
  Smartphone,
  ArrowRight,
  Search,
  Palette,
  Zap,
  FlaskConical,
  Upload,
  Wrench,
  Code,
  Database,
  Globe,
  Paintbrush,
  Activity,
  DollarSign,
  GraduationCap,
  Wifi,
  Settings,
  MessageSquare,
  ShoppingCart,
} from "lucide-react";
import Lottie from "lottie-react";
import softwareAnimationData from "../../lottie/software.json";
import userAnimationData from "../../lottie/user.json";
import envelopeAnimationData from "../../lottie/envelope.json";
import { AnimatedButton } from "@/components/ui/animated-button";
import Link from "next/link";
const SoftwareDevelopment: React.FC = () => {
  return (
    <Layout>
      <div className="bg-white">
        <ProductPage
          title={
            <span className="relative inline-block">
              Software Development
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
                const t = e.currentTarget as HTMLElement;
                const r = t.getBoundingClientRect();
                t.style.setProperty(
                  "--mx",
                  `${((e.clientX - r.left) / r.width) * 100}%`,
                );
                t.style.setProperty(
                  "--my",
                  `${((e.clientY - r.top) / r.height) * 100}%`,
                );
              }}
              onMouseLeave={(e) => {
                const t = e.currentTarget as HTMLElement;
                t.style.setProperty("--mx", `-999%`);
                t.style.setProperty("--my", `-999%`);
              }}
            >
              <span className="relative">
                Custom web, mobile, and platform engineering—from discovery and
                design to delivery and scale. We build user-centric solutions
                tailored to business needs, combining modern technologies with
                best practices in security, performance, and scalability.
              </span>
              <span
                className="pointer-events-none absolute inset-0 z-10"
                style={{
                  WebkitMaskImage:
                    "radial-gradient(120px 120px at var(--mx,-999%) var(--my,-999%), black 48%, transparent 58%)",
                  maskImage:
                    "radial-gradient(120px 120px at var(--mx,-999%) var(--my,-999%), black 48%, transparent 58%)",
                  filter:
                    "contrast(135%) brightness(112%) drop-shadow(0 0 6px rgba(255,255,255,0.2))",
                }}
              >
                Custom web, mobile, and platform engineering—from discovery and
                design to delivery and scale. We build user-centric solutions
                tailored to business needs, combining modern technologies with
                best practices in security, performance, and scalability.
              </span>
              <span className="pointer-events-none absolute inset-0 z-20">
                <span
                  className="absolute size-20 md:size-24 rounded-full bg-white/6 border border-white/20 shadow-[0_0_18px_-6px_rgba(66,217,107,0.35)]"
                  style={{
                    left: "var(--mx,-999%)",
                    top: "var(--my,-999%)",
                    transform: "translate(-50%, -50%)",
                  }}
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
                {/* Floating lottie icons around */}
                <motion.span
                  className="absolute -top-3 -left-3 rounded-full bg-white/70 p-2 border border-white/40 shadow"
                  animate={{ y: [0, -4, 0, 4, 0], rotate: [0, -6, 0, 6, 0] }}
                  transition={{
                    duration: 6,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                >
                  <Lottie
                    animationData={softwareAnimationData}
                    loop
                    autoplay
                    style={{ height: 22, width: 22 }}
                  />
                </motion.span>
                <motion.span
                  className="absolute -top-2 -right-3 rounded-full bg-white/70 p-2 border border-white/40 shadow"
                  animate={{ y: [0, 4, 0, -4, 0], rotate: [0, 6, 0, -6, 0] }}
                  transition={{
                    duration: 7,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                >
                  <Lottie
                    animationData={userAnimationData}
                    loop
                    autoplay
                    style={{ height: 22, width: 22 }}
                  />
                </motion.span>
                <motion.span
                  className="absolute -bottom-3 -left-2 rounded-full bg-white/70 p-2 border border-white/40 shadow"
                  animate={{ y: [0, -3, 0, 3, 0], rotate: [0, 4, 0, -4, 0] }}
                  transition={{
                    duration: 5.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                >
                  <Lottie
                    animationData={envelopeAnimationData}
                    loop
                    autoplay
                    style={{ height: 22, width: 22 }}
                  />
                </motion.span>
                <motion.span
                  className="absolute -bottom-3 -right-2 rounded-full bg-white/70 p-2 border border-white/40 shadow"
                  animate={{ y: [0, 3, 0, -3, 0], rotate: [0, -4, 0, 4, 0] }}
                  transition={{
                    duration: 6.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                >
                  <Lottie
                    animationData={softwareAnimationData}
                    loop
                    autoplay
                    style={{ height: 22, width: 22 }}
                  />
                </motion.span>

                <span className="absolute inset-0 rounded-full bg-[#42D96B]/20 blur-2xl animate-[pulse_3s_ease-in-out_infinite]"></span>
                <motion.div
                  className="absolute inset-0 rounded-full overflow-hidden shadow-xl border-4 border-[#42D96B]"
                  animate={{ y: [0, -6, 0, 6, 0] }}
                  transition={{
                    duration: 6,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                >
                  <img
                    src="/images/software-development.png"
                    alt="Booking software confirmation illustration"
                    className="absolute inset-0 w-full h-full object-cover object-center rounded-full"
                  />
                </motion.div>
              </div>
            </motion.div>
          }
          features={[
            {
              title: "Full‑stack Engineering",
              description:
                "React, Node, and cloud‑native services with strong TypeScript foundations.",
              Icon: Braces,
            },
            {
              title: "Modular Architecture",
              description:
                "Clean boundaries, domain‑driven design, and reusable components.",
              Icon: Boxes,
            },
            {
              title: "Scalability & Performance",
              description: "Observability, caching, and cost‑aware scaling.",
              Icon: Cpu,
            },
            {
              title: "Cloud & DevOps",
              description:
                "CI/CD, IaC, and secure deployments on major clouds.",
              Icon: Cloud,
            },
            {
              title: "Security by Default",
              description:
                "Secrets management, data protection, and threat modeling.",
              Icon: Shield,
            },
            {
              title: "Accelerated Launch",
              description:
                "Design systems, templates, and playbooks to ship faster.",
              Icon: Rocket,
            },
          ]}
          useCases={[
            "MVP to product‑market fit",
            "Platform re‑architecture",
            "B2B SaaS",
            "Internal tools",
          ]}
          highlights={[
            "Senior product engineering",
            "Clear documentation",
            "Long‑term maintainability",
          ]}
          ctaLabel="Build with Us"
        />

        {/* Service offerings  */}
        <section className="relative bg-gradient-to-b from-white via-neutral-50/30 to-white overflow-hidden">
          {/* Background decorative elements */}
          <div className="absolute inset-0 opacity-40">
            <div className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-r from-brand-green/10 to-transparent rounded-full blur-3xl" />
            <div className="absolute bottom-20 right-10 w-96 h-96 bg-gradient-to-l from-brand-green/8 to-transparent rounded-full blur-3xl" />
          </div>
          
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
            <div className="text-center mb-20">
              <motion.h2
                className="text-3xl md:text-4xl font-bold text-neutral-900 mb-6"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                Service offerings
              </motion.h2>
              <motion.p
                className="text-lg text-neutral-600 max-w-2xl mx-auto"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
              >
                End-to-end development solutions that scale with your business
              </motion.p>
            </div>

            {/* Asymmetrical staggered layout */}
            <div className="relative">
              {/* Web Development - Larger, prominent card */}
              <motion.div
                className="group relative mb-8 lg:mb-12"
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.2 }}
              >
                <div className="lg:grid lg:grid-cols-12 lg:gap-8 items-center">
                  <div className="lg:col-span-7">
                    <div className="relative overflow-hidden rounded-3xl bg-white/90 backdrop-blur-sm transition-all duration-500 group-hover:border-brand-green/50 group-hover:scale-[1.02]">
                    
                      <div className="p-8 lg:p-10">
                        <div className="flex items-center gap-5 mb-8">
                          <div className="relative">
                            <div className="rounded-2xl bg-gradient-to-br from-brand-green/20 to-brand-green/10 p-4 ring-2 ring-brand-green/20 group-hover:from-brand-green group-hover:to-emerald-500 transition-all duration-500 group-hover:ring-brand-green/40">
                              <MonitorSmartphone className="h-8 w-8 text-brand-green group-hover:text-white transition-colors duration-500" />
                            </div>
                          </div>
                          <div>
                            <h3 className="text-2xl lg:text-3xl font-bold text-neutral-900 group-hover:text-brand-green transition-colors duration-500">
                              Web Development
                            </h3>
                            <div className="w-16 h-1 bg-gradient-to-r from-brand-green to-emerald-400 rounded-full mt-2 opacity-0 group-hover:opacity-100 transition-all duration-500" />
                          </div>
                        </div>

                        <div className="mb-8">
                          <p className="text-neutral-700 text-lg leading-relaxed">
                            Modern web applications built with React, TypeScript, and
                            high-performance APIs. Focused on accessibility, responsive
                            design, and long-term maintainability.
                          </p>
                        </div>

                        {/* Enhanced feature list */}
                        <div className="space-y-4">
                          <div className="flex items-start gap-4 group/item">
                            <div className="flex-shrink-0 mt-1">
                              <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-brand-green to-emerald-500 flex items-center justify-center shadow-sm group-hover/item:scale-110 transition-transform duration-300">
                                <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                </svg>
                              </div>
                            </div>
                            <span className="font-semibold text-neutral-800 group-hover/item:text-brand-green transition-colors duration-300">
                              Design systems and component libraries
                            </span>
                          </div>
                          
                          <div className="flex items-start gap-4 group/item">
                            <div className="flex-shrink-0 mt-1">
                              <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-brand-green to-emerald-500 flex items-center justify-center shadow-sm group-hover/item:scale-110 transition-transform duration-300">
                                <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                </svg>
                              </div>
                            </div>
                            <span className="font-semibold text-neutral-800 group-hover/item:text-brand-green transition-colors duration-300">
                              Admin dashboards and internal tools
                            </span>
                          </div>
                          
                          <div className="flex items-start gap-4 group/item">
                            <div className="flex-shrink-0 mt-1">
                              <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-brand-green to-emerald-500 flex items-center justify-center shadow-sm group-hover/item:scale-110 transition-transform duration-300">
                                <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                </svg>
                              </div>
                            </div>
                            <span className="font-semibold text-neutral-800 group-hover/item:text-brand-green transition-colors duration-300">
                              E‑commerce and high‑traffic applications
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Animated gradient overlay */}
                      <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-brand-green/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
                    </div>
                  </div>
                  
                  {/* Image positioned to break out slightly */}
                  <div className="lg:col-span-5 mt-8 lg:mt-0">
                    <div className="relative lg:-ml-8">
                      <div className="relative w-full h-80 lg:h-96 overflow-hidden rounded-2xl  border-4 border-white group-hover:border-brand-green/30 transition-all duration-500">
                        <img
                          src="/images/software-development.png"
                          alt="Web development"
                          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Android Development - Smaller, offset card */}
              <motion.div
                className="group relative "
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.4 }}
              >
                <div className="lg:grid lg:grid-cols-12 lg:gap-8 items-center">
                  {/* Image positioned first on desktop */}
                  <div className="lg:col-span-5 lg:order-1 mb-8 lg:mb-0">
                    <div className="relative">
                      <div className="relative w-full h-80 lg:h-96 overflow-hidden rounded-2xl shadow-2xl border-4 border-white group-hover:border-brand-green/30 transition-all duration-500">
                        <img
                          src="/images/android-development.png"
                          alt="Android development"
                          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                        
                      </div>
                    </div>
                  </div>
                  
                  <div className="lg:col-span-7 lg:order-2">
                    <div className="relative overflow-hidden rounded-3xl backdrop-blur-sm transition-all duration-500 group-hover:border-brand-green/50 group-hover:scale-[1.02]">
                      <div className="p-8 lg:p-10">
                        <div className="flex items-center gap-5 mb-8">
                          <div className="relative">
                            <div className="rounded-2xl bg-gradient-to-br from-brand-green/20 to-brand-green/10 p-4 ring-2 ring-brand-green/20 group-hover:from-brand-green group-hover:to-emerald-500 transition-all duration-500 group-hover:ring-brand-green/40">
                              <Smartphone className="h-8 w-8 text-brand-green group-hover:text-white transition-colors duration-500" />
                            </div>
                           
                          </div>
                          <div>
                            <h3 className="text-2xl lg:text-3xl font-bold text-neutral-900 group-hover:text-brand-green transition-colors duration-500">
                              Android Development
                            </h3>
                            <div className="w-16 h-1 bg-gradient-to-r from-brand-green to-emerald-400 rounded-full mt-2 opacity-0 group-hover:opacity-100 transition-all duration-500" />
                          </div>
                        </div>

                        <div className="mb-8">
                          <p className="text-neutral-700 text-lg leading-relaxed">
                            Native Android applications using Kotlin and modern
                            architecture patterns. Built with offline-first approach,
                            secure storage, and comprehensive analytics.
                          </p>
                        </div>

                        {/* Enhanced feature list */}
                        <div className="space-y-4">
                          <div className="flex items-start gap-4 group/item">
                            <div className="flex-shrink-0 mt-1">
                              <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-brand-green to-emerald-500 flex items-center justify-center shadow-sm group-hover/item:scale-110 transition-transform duration-300">
                                <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                </svg>
                              </div>
                            </div>
                            <span className="font-semibold text-neutral-800 group-hover/item:text-brand-green transition-colors duration-300">
                              Payments, identity, and location integrations
                            </span>
                          </div>
                          
                          <div className="flex items-start gap-4 group/item">
                            <div className="flex-shrink-0 mt-1">
                              <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-brand-green to-emerald-500 flex items-center justify-center shadow-sm group-hover/item:scale-110 transition-transform duration-300">
                                <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                </svg>
                              </div>
                            </div>
                            <span className="font-semibold text-neutral-800 group-hover/item:text-brand-green transition-colors duration-300">
                              Play Store readiness and release automation
                            </span>
                          </div>
                          
                          <div className="flex items-start gap-4 group/item">
                            <div className="flex-shrink-0 mt-1">
                              <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-brand-green to-emerald-500 flex items-center justify-center shadow-sm group-hover/item:scale-110 transition-transform duration-300">
                                <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                </svg>
                              </div>
                            </div>
                            <span className="font-semibold text-neutral-800 group-hover/item:text-brand-green transition-colors duration-300">
                              Performance profiling and crash‑free stability
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Animated gradient overlay */}
                      <div className="absolute inset-0 rounded-3xl bg-gradient-to-bl from-brand-green/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Additional Services - Small Cards Grid */}
              <motion.div
                className="mt-16 lg:mt-20"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.6 }}
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
                  {[
                    {
                      title: "IoT Solutions",
                      description: "Connected devices and smart systems",
                      icon: Wifi,
                      color: "from-blue-500 to-blue-600",
                      bgColor: "bg-blue-50 hover:bg-blue-100",
                      borderColor: "border-blue-200 hover:border-blue-300",
                    },
                    {
                      title: "ERP Development",
                      description: "Enterprise resource planning systems",
                      icon: Settings,
                      color: "from-purple-500 to-purple-600",
                      bgColor: "bg-purple-50 hover:bg-purple-100",
                      borderColor: "border-purple-200 hover:border-purple-300",
                    },
                    {
                      title: "IT Consultancy",
                      description: "Strategic technology guidance",
                      icon: MessageSquare,
                      color: "from-orange-500 to-orange-600",
                      bgColor: "bg-orange-50 hover:bg-orange-100",
                      borderColor: "border-orange-200 hover:border-orange-300",
                    },
                    {
                      title: "AWS Services",
                      description: "Cloud infrastructure and deployment",
                      icon: Cloud,
                      color: "from-yellow-500 to-yellow-600",
                      bgColor: "bg-yellow-50 hover:bg-yellow-100",
                      borderColor: "border-yellow-200 hover:border-yellow-300",
                    },
                    {
                      title: "E-Commerce",
                      description: "Online stores and marketplaces",
                      icon: ShoppingCart,
                      color: "from-emerald-500 to-emerald-600",
                      bgColor: "bg-emerald-50 hover:bg-emerald-100",
                      borderColor: "border-emerald-200 hover:border-emerald-300",
                    },
                  ].map((service, index) => (
                    <motion.div
                      key={service.title}
                      className={`group relative overflow-hidden rounded-2xl border-2 ${service.borderColor} ${service.bgColor} p-6 transition-all duration-300 hover:shadow-lg hover:-translate-y-1`}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: 0.7 + index * 0.1 }}
                      whileHover={{ scale: 1.02 }}
                    >
                      {/* Icon */}
                      <div className="mb-4">
                        <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${service.color} shadow-sm group-hover:shadow-md transition-shadow duration-300`}>
                          <service.icon className="h-6 w-6 text-white" />
                        </div>
                      </div>

                      {/* Content */}
                      <div>
                        <h4 className="text-lg font-bold text-neutral-900 mb-2 group-hover:text-neutral-800 transition-colors duration-300">
                          {service.title}
                        </h4>
                        <p className="text-sm text-neutral-600 leading-relaxed group-hover:text-neutral-700 transition-colors duration-300">
                          {service.description}
                        </p>
                      </div>

                      {/* Subtle hover effect */}
                      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                      
                    </motion.div>
                  ))}
                </div>
                
                  <p className="text-neutral-600 max-w-xl mx-auto text-center mt-6">
                    And more...
                  </p>
                
              </motion.div>
            </div>
          </div>
        </section>

        {/* Development Process & Methodology */}
        <section className="py-20 bg-gradient-to-b from-neutral-50 to-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-4">
                Proven Development Process
              </h2>
              <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
                Our structured approach ensures quality delivery from concept to
                production
              </p>
            </div>

            <div className="relative">
              <div className="grid grid-cols-1 md:grid-cols-6 gap-8">
                {[
                  {
                    phase: "01",
                    title: "Discovery",
                    description:
                      "Requirements gathering, technical analysis, and project scoping",
                    icon: Search,
                    duration: "1-2 weeks",
                  },
                  {
                    phase: "02",
                    title: "Design",
                    description:
                      "UI/UX design, system architecture, and database modeling",
                    icon: Palette,
                    duration: "2-3 weeks",
                  },
                  {
                    phase: "03",
                    title: "Development",
                    description:
                      "Agile development with bi-weekly sprints and demos",
                    icon: Zap,
                    duration: "6-12 weeks",
                  },
                  {
                    phase: "04",
                    title: "Testing",
                    description:
                      "Automated testing, manual QA, and performance optimization",
                    icon: FlaskConical,
                    duration: "1-2 weeks",
                  },
                  {
                    phase: "05",
                    title: "Deployment",
                    description:
                      "Production deployment, monitoring setup, and go-live support",
                    icon: Upload,
                    duration: "1 week",
                  },
                  {
                    phase: "06",
                    title: "Maintenance",
                    description:
                      "Ongoing support, updates, and feature enhancements",
                    icon: Wrench,
                    duration: "Ongoing",
                  },
                ].map((item, index) => (
                  <motion.div
                    key={item.phase}
                    className="relative text-center"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                  >
                    <div className="relative mb-6">
                      <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-br from-brand-green to-emerald-500 flex items-center justify-center text-white shadow-lg">
                        <item.icon className="h-7 w-7" />
                      </div>
                      <div className="absolute -top-1 -right-1 w-6 h-6 bg-neutral-900 text-white rounded-full flex items-center justify-center text-xs font-bold">
                        {item.phase}
                      </div>
                    </div>
                    <h3 className="text-lg font-bold text-neutral-900 mb-2">
                      {item.title}
                    </h3>
                    <p className="text-neutral-600 text-sm leading-relaxed mb-3">
                      {item.description}
                    </p>
                    <span className="text-xs bg-brand-green/10 text-brand-green px-2 py-1 rounded-full font-medium">
                      {item.duration}
                    </span>

                    {/* Arrow for non-last items */}
                    {index < 5 && (
                      <div className="hidden md:block absolute top-8 -right-4 text-brand-green">
                        <ArrowRight className="h-5 w-5" />
                      </div>
                    )}
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Technology Stack */}
        <section className="py-20 bg-gradient-to-br from-neutral-50 via-white to-neutral-50 relative overflow-hidden">
          {/* Background decorative elements */}
          <div className="absolute inset-0 opacity-30">
            <div className="absolute top-10 left-10 w-32 h-32 bg-gradient-to-br from-brand-green/20 to-transparent rounded-full blur-2xl" />
            <div className="absolute bottom-20 right-20 w-40 h-40 bg-gradient-to-bl from-brand-green/15 to-transparent rounded-full blur-3xl" />
            <div className="absolute top-1/2 left-1/3 w-24 h-24 bg-gradient-to-r from-emerald-400/10 to-transparent rounded-full blur-xl" />
          </div>
          
          {/* Subtle geometric pattern */}
          <div className="absolute inset-0 opacity-5">
            <div className="absolute inset-0" style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%2342D96B' fill-opacity='0.4'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            }} />
          </div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-20">
              <motion.h2
                className="text-4xl font-bold bg-gradient-to-r from-neutral-900 via-neutral-800 to-neutral-900 bg-clip-text text-transparent mb-6"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                Technology Stack
              </motion.h2>
              <motion.p
                className="text-lg text-neutral-600 max-w-3xl mx-auto leading-relaxed"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
              >
                Comprehensive expertise across modern technologies and frameworks for 
                full-stack development solutions
              </motion.p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
              {[
                {
                  category: "Frontend",
                  description: "Modern, responsive user interfaces and interactive experiences",
                  technologies: [
                    { name: "React", icon: Code },
                    { name: "Vue.js", icon: Code },
                    { name: "Angular", icon: Code },
                    { name: "TypeScript", icon: Code },
                    { name: "JavaScript", icon: Code },
                    { name: "Next.js", icon: ArrowRight },
                    { name: "Tailwind CSS", icon: Paintbrush },
                    { name: "Framer Motion", icon: Activity },
                    { name: "Sass/SCSS", icon: Paintbrush },
                    { name: "Webpack", icon: Settings },
                  ],
                  gradient: "from-blue-500/10 via-indigo-500/10 to-purple-500/10",
                  borderGradient: "from-blue-500/30 to-indigo-500/30",
                  iconBg: "from-blue-500 to-indigo-600",
                },
                {
                  category: "Backend",
                  description: "Scalable server-side applications and robust architectures",
                  technologies: [
                    { name: "Node.js", icon: Cpu },
                    { name: "Python", icon: Code },
                    { name: "Java", icon: Code },
                    { name: "Go", icon: Code },
                    { name: "Rust", icon: Code },
                    { name: ".NET", icon: Code },
                    { name: "Laravel", icon: Globe },
                    { name: "Django", icon: Globe },
                    { name: "PostgreSQL", icon: Database },
                    { name: "MongoDB", icon: Database },
                    { name: "MySQL", icon: Database },
                    { name: "Redis", icon: Database },
                    { name: "GraphQL", icon: Globe },
                    { name: "Docker", icon: Boxes },
                    { name: "Kubernetes", icon: Cloud },
                  ],
                  gradient: "from-brand-green/10 via-emerald-500/10 to-green-500/10",
                  borderGradient: "from-brand-green/30 to-emerald-500/30",
                  iconBg: "from-brand-green to-emerald-600",
                },
                {
                  category: "Mobile & DevOps",
                  description: "Cross-platform mobile apps and cloud infrastructure",
                  technologies: [
                    { name: "React Native", icon: Smartphone },
                    { name: "Flutter", icon: Smartphone },
                    { name: "Kotlin", icon: Smartphone },
                    { name: "Swift", icon: Smartphone },
                    { name: "Expo", icon: Zap },
                    { name: "AWS", icon: Cloud },
                    { name: "Firebase", icon: Cloud },
                    { name: "Jenkins", icon: Settings },
                    { name: "Git", icon: Code },
                    { name: "GitHub Actions", icon: Settings },
                  ],
                  gradient: "from-purple-500/10 via-pink-500/10 to-orange-500/10",
                  borderGradient: "from-purple-500/30 to-pink-500/30",
                  iconBg: "from-purple-500 to-pink-600",
                },
              ].map((stack, index) => (
                <motion.div
                  key={stack.category}
                  className="group relative"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, delay: index * 0.2 }}
                >
                  {/* Card */}
                  <div className={`relative overflow-hidden rounded-3xl bg-gradient-to-br ${stack.gradient} backdrop-blur-sm border-2 border-transparent bg-clip-padding transition-all duration-500 group-hover:scale-[1.02] group-hover:shadow-2xl`}>
                    {/* Gradient border effect */}
                    <div className={`absolute inset-0 rounded-3xl bg-gradient-to-br ${stack.borderGradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10`} />
                    
                    {/* Card content */}
                    <div className="relative bg-white/90 backdrop-blur-sm rounded-3xl p-8 lg:p-10 h-full">
                      {/* Header */}
                      <div className="mb-8">
                        <div className="flex items-center gap-4 mb-4">
                          <div className={`rounded-2xl bg-gradient-to-br ${stack.iconBg} p-4 shadow-lg group-hover:shadow-xl transition-shadow duration-500`}>
                            <Code className="h-8 w-8 text-white" />
                          </div>
                          <div>
                            <h3 className="text-2xl lg:text-3xl font-bold text-neutral-900 group-hover:text-brand-green transition-colors duration-500">
                              {stack.category}
                            </h3>
                          </div>
                        </div>
                        <p className="text-neutral-600 text-lg leading-relaxed">
                          {stack.description}
                        </p>
                      </div>

                      {/* Technologies grid */}
                      <div className="grid grid-cols-2 gap-4">
                        {stack.technologies.map((tech, idx) => (
                          <motion.div
                            key={tech.name}
                            className="group/tech flex items-center gap-3 p-3 rounded-xl bg-white/60 hover:bg-white/90 border border-neutral-100 hover:border-brand-green/30 transition-all duration-300 hover:shadow-md"
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.4, delay: index * 0.1 + idx * 0.05 }}
                            whileHover={{ scale: 1.05, y: -2 }}
                          >
                            <div className="flex-shrink-0">
                              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-green/20 to-emerald-500/20 flex items-center justify-center group-hover/tech:from-brand-green group-hover/tech:to-emerald-500 transition-all duration-300">
                                <tech.icon className="h-4 w-4 text-brand-green group-hover/tech:text-white transition-colors duration-300" />
                              </div>
                            </div>
                            <span className="font-semibold text-neutral-800 text-sm group-hover/tech:text-brand-green transition-colors duration-300">
                              {tech.name}
                            </span>
                          </motion.div>
                        ))}
                      </div>
                    </div>

                    {/* Hover glow effect */}
                    <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-brand-green/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Bottom accent */}
            <motion.div
              className="text-center mt-16"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.8 }}
            >
              <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-brand-green/10 to-emerald-500/10 border border-brand-green/20">
                <div className="w-2 h-2 bg-brand-green rounded-full animate-pulse" />
                <span className="text-brand-green font-semibold">
                  And many more cutting-edge technologies
                </span>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Project Portfolio & Case Studies */}
        {/* <section className="py-20 bg-gradient-to-b from-neutral-50 to-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-4">
                Success Stories
              </h2>
              <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
                Real projects, real results from our development partnerships
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              {[
                {
                  title: "FinTech Payment Platform",
                  description: "Built a comprehensive payment processing platform handling ₹50Cr+ monthly volume",
                  metrics: [
                    { label: "Transaction Volume", value: "₹50Cr+/month" },
                    { label: "Success Rate", value: "99.8%" },
                    { label: "Response Time", value: "<200ms" }
                  ],
                  technologies: ["React", "Node.js", "PostgreSQL", "Redis"],
                  industry: "FinTech",
                  timeline: "8 months",
                  icon: DollarSign
                },
                {
                  title: "EdTech Learning Platform",
                  description: "Scalable e-learning platform serving 100K+ students with live streaming capabilities",
                  metrics: [
                    { label: "Active Users", value: "100K+" },
                    { label: "Course Completion", value: "85%" },
                    { label: "Uptime", value: "99.9%" }
                  ],
                  technologies: ["Next.js", "Python", "WebRTC", "AWS"],
                  industry: "Education",
                  timeline: "10 months",
                  icon: GraduationCap
                }
              ].map((project, index) => (
                <motion.div
                  key={project.title}
                  className="bg-white rounded-2xl border border-neutral-200 p-8 hover:shadow-xl transition-all duration-300"
                  initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                >
                  <div className="flex items-start gap-4 mb-6">
                    <div className="text-4xl"><project.icon className="h-10 w-10 text-brand-green" /></div>
                    <div>
                      <h3 className="text-xl font-bold text-neutral-900 mb-2">
                        {project.title}
                      </h3>
                      <div className="flex gap-2 mb-3">
                        <span className="text-xs bg-brand-green/10 text-brand-green px-2 py-1 rounded-full font-medium">
                          {project.industry}
                        </span>
                        <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full font-medium">
                          {project.timeline}
                        </span>
                      </div>
                    </div>
                  </div>
                  
                  <p className="text-neutral-600 mb-6 leading-relaxed">
                    {project.description}
                  </p>
                  
                  <div className="grid grid-cols-3 gap-4 mb-6">
                    {project.metrics.map((metric, idx) => (
                      <div key={idx} className="text-center">
                        <div className="text-lg font-bold text-brand-green">
                          {metric.value}
                        </div>
                        <div className="text-xs text-neutral-600">
                          {metric.label}
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, idx) => (
                      <span key={idx} className="text-xs bg-neutral-100 text-neutral-700 px-2 py-1 rounded font-medium">
                        {tech}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section> */}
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
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
                  Ship faster with senior engineering
                </h2>
                <p className="mt-4 text-neutral-300 text-lg">
                  From MVPs to platform re‑architecture — we build for scale.
                </p>
                <div className="mt-8 flex justify-center">
                  <Link href="/contact">
                    <AnimatedButton
                      variant="noBorder"
                      // className="text-sm sm:text-base lg:text-lg font-medium normal-case w-full xs:w-auto flex-1 xs:flex-initial justify-center"
                      onClick={() => (window.location.href = "/contact")}
                    >
                      <span className="flex items-center gap-2">
                        Contact Us <ArrowRight className="h-4 w-4" />
                      </span>
                    </AnimatedButton>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
        <Marquee
          items={[
            "React",
            "TypeScript",
            "Node.js",
            "Kotlin",
            "Jetpack",
            "CI/CD",
            "Cloud",
            "Security by Design",
          ]}
        />
      </div>
    </Layout>
  );
};

export default SoftwareDevelopment;
