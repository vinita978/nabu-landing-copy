'use client'

import * as React from "react";
import { useState, useEffect, useRef } from "react";
import Layout from "../components/Layout";
import {
  ArrowRight,
  CheckCircle,
  Zap,
  Shield,
  TrendingUp,
  Smartphone,
  Lock,
  Clock,
  DollarSign,
  Wifi,
  Lightbulb,
  Handshake,
  BarChart3,
  AlertCircle,
  ChevronRight,
  Send,
  Radio,
  Droplets,
  Flame,
  Gauge,
  ShieldCheck,
  Tv,
  IdCard,
  CardSim,
  PhoneCall,
  Bolt,
  Globe,
  Car,
} from "lucide-react";
import { Button } from "../components/ui/button";
import { AnimatedButton } from "../components/ui/animated-button";
import { Card } from "../components/ui/card";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import Marquee from "@/components/Marquee";


const HEADER_HEIGHT = 64.67;



const HeroBg = () => {
  const bgIcons = [
    ShieldCheck,
    IdCard,
    Wifi,
    Tv,
    Flame,
    Droplets,
    PhoneCall,
    Zap
  ];

  const range = (n: number) => [...Array(n).keys()];

  const shuffle = (a: Array<any>) => {
    const array = [...a];
    for (let i = array.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
        ;[array[i], array[j]] = [array[j], array[i]]
    }
    return array;
  }

  const multipliedIcons = React.useMemo(
    () => range(20).flatMap(() => [...bgIcons]),
    []
  );

  const rows = React.useMemo(
    () => shuffle(range(35)),
    []
  );

  const output = (
    <div className="absolute inset-0 overflow-hidden pointer-events-none bg-white">
      <div className="w-full h-full opacity-10">
        {rows.map((row, idx) => (
          <div style={{ animationDuration: "150s" }} className={`flex w-max gap-6 mb-6 ${idx % 2 === 0 ? "animate-marquee" : "animate-marquee-reverse"}`} key={idx}>
            {multipliedIcons.slice(row).map((Icon, i) => (
              <Icon
                key={`${row}-${i}`}
                size={40}
                strokeWidth={1.5}
                className="text-emerald-500"
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );

  return output;
}



const Distributions = () => {
  const utilities = [
    { category: "Electricity", icon: Zap, description: "Power bill payments with instant confirmation" },
    { category: "Telecom", icon: PhoneCall, description: "Mobile recharge and postpaid bill payments" },
    { category: "Water", icon: Droplets, description: "Municipal water bill settlements" },
    { category: "Gas", icon: Flame, description: "LPG cylinder bookings and bill payments" },
    { category: "DTH", icon: Tv, description: "Direct-to-home recharge services" },
    { category: "Broadband", icon: Wifi, description: "Internet service provider bill payments" },
    { category: "Fastag", icon: IdCard, description: "Highway toll prepaid wallet recharge" },
    { category: "Insurance", icon: ShieldCheck, description: "Premium payments for all insurance types" }
  ];

  const marqueeItems = [
    { label: "Insurance", icon: ShieldCheck },
    { label: "Fastag", icon: IdCard },
    { label: "Broadband", icon: Wifi },
    { label: "DTH", icon: Tv },
    { label: "Gas", icon: Flame },
    { label: "Water", icon: Droplets },
    { label: "Telecom", icon: PhoneCall },
    { label: "Electricity", icon: Zap },
  ]

  const features = [
    {
      icon: Clock,
      title: "Pay in Seconds",
      description: "No more waiting. Your transactions are processed instantly with real-time confirmations.",
      delay: 0,
    },
    {
      icon: Zap,
      title: "Fast onboarding",
      description: "Start paying bills in minutes with a simple and hassle-free onboarding process.",
      delay: 0.1,
    },
    {
      icon: Smartphone,
      title: "Any Device, Anytime",
      description: "Manage from your phone, tablet, or desktop. Seamless experience across all platforms.",
      delay: 0.2,
    },
    {
      icon: TrendingUp,
      title: "Track Everything",
      description: "View audit history, due dates, and get smart reminders to never miss a bill.",
      delay: 0.3,
    },
    {
      icon: Lock,
      title: "Secure Transactions",
      description: "Built to ensure your transactions stay protected every step of the way.",
      delay: 0.4,
    },
    {
      icon: Handshake,
      title: "24/7 Support",
      description: "Issues? Our support team is always available to help you get back on track.",
      delay: 0.5,
    },
  ];

  return (
    <Layout>
      <div className="w-full bg-white">
        {/* ===== HERO SECTION ===== */}
        <section style={{ marginTop: `-${HEADER_HEIGHT}px` }} className="relative min-h-screen flex items-center justify-center overflow-hidden bg-white">
          <HeroBg />
          <div className="rounded-[500px] max-w-7xl m-auto px-4 sm:px-6 lg:px-8 w-full relative z-10 py-3">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center space-y-8"
            >
              {/* Badge */}
              <Marquee className="shadow-[0px_0px_35px_30px_#ffffff] px-2 relative z-21" items={marqueeItems} widthPercent={70} containerWidth={true} reverse />

              {/* Main headline */}
              <div className="space-y-5 relative z-20 mb-5">
                <h1 className="bg-white shadow-[0px_0px_35px_30px_#ffffff] px-2 w-fit m-auto text-5xl/[1.25] sm:text-6xl/[1.25] md:text-7xl/[1.25] font-bold text-neutral-900">
                  Stop<span className="text-brand-green"> Worrying</span> About <span className="text-brand-green">Bills</span>
                </h1>
                <p className="bg-white shadow-[0px_-4px_35px_30px_#ffffff] text-xl/[1.5] sm:text-2xl/[1.5] text-neutral-600 max-w-3xl mx-auto">
                  Pay all your bills from one platform, faster than ever. Electricity, water, telecom, gas, and more.
                </p>
              </div>

              {/* CTA Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.5 }}
                className="flex flex-col xs:flex-row gap-4 justify-center items-center relative z-10 bg-white shadow-[0px_0px_35px_30px_#ffffff] mx-auto w-fit"
              >
                <AnimatedButton
                  variant="primary"
                  className="text-lg font-medium px-8 py-4 w-full xs:w-auto"
                  onClick={() => window.open(`${process.env.NEXT_PUBLIC_RETAILER_SIGNUP_URL}`, "_blank", "noopener,noreferrer")}
                >
                  <span className="flex items-center justify-center gap-2">
                    Sign Up <ArrowRight className="w-5 h-5" />
                  </span>
                </AnimatedButton>
                <AnimatedButton
                  variant="secondary"
                  className="text-lg font-medium px-8 py-4 w-full xs:w-auto"
                  onClick={() => window.open(`${process.env.NEXT_PUBLIC_RETAILER_LOGIN_URL}`, "_blank", "noopener,noreferrer")}
                >
                  Retailer Login
                </AnimatedButton>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* ===== UTILITIES SHOWCASE ===== */}
        <section className="py-20 bg-neutral-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold text-neutral-900 mb-4">
                <span className="text-brand-green">Simplify</span> your monthly chores
              </h2>
              <p className="text-xl text-neutral-600 max-w-2xl mx-auto">
                {/* Your bills, all in one place. Supporting all major providers across the country. */}
                One platform for all your needs - less hassle, more time back in your day.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-4 px-3 xs:px-0 gap-6">
              {utilities.map((item, index) => (
                <motion.div
                  key={index}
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
                  </div>
                  <h3 className="text-xl font-bold text-neutral-900 mb-3">
                    {item.category}
                  </h3>
                  <p className="text-neutral-600 text-sm px-3 xs:px-1 leading-relaxed">
                    {item.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ===== FEATURES SECTION ===== */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold text-neutral-900 mb-4">
                Why Choose Us?
              </h2>
              <p className="text-xl text-neutral-600 max-w-2xl mx-auto">
                Experience the easiest way to manage all your chores in one place
              </p>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 lg:mb-12">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: feature.delay }}
                  viewport={{ once: true }}
                  whileHover={{
                    y: -8,
                    transition: { duration: 0.3, ease: "easeInOut" },
                  }}
                  className="group relative rounded-3xl border border-neutral-200 bg-neutral-50 p-8 hover:shadow-xl hover:shadow-black/5 hover:border-brand-green/20 transition-all"
                >
                  <div className="flex items-center gap-4 mb-6">
                    <motion.div
                      whileHover={{
                        scale: 1.15,
                        rotate: [0, -5, 5, 0],
                        transition: { duration: 0.4 },
                      }}
                      className="bg-brand-light-green flex-shrink-0 text-brand-green w-16 h-16 flex items-center justify-center rounded-2xl group-hover:bg-brand-green group-hover:text-white transition-all"
                    >
                      <feature.icon className="w-8 h-8" />
                    </motion.div>
                    <h3 className="text-xl font-semibold text-neutral-900">
                      {feature.title}
                    </h3>
                  </div>
                  <p className="text-neutral-600 leading-relaxed">{feature.description}</p>
                  <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity bg-gradient-to-r from-transparent via-brand-green/5 to-transparent"></div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="relative overflow-hidden rounded-3xl p-10 sm:p-14 md:p-20 text-center shadow-xl bg-neutral-900">
              {/* Background decorative rings */}
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0"
                style={{
                  backgroundImage:
                    "repeating-radial-gradient(circle at center, rgba(255,255,255,0.05) 0, rgba(255,255,255,0.05) 1px, rgba(0,0,0,0) 1px, rgba(0,0,0,0) 110px)",
                }}
              />
              {/* Dashed border effect */}
              <div
                aria-hidden
                className="pointer-events-none absolute inset-4 rounded-2xl border border-dashed border-white/30"
              />
              <div className="max-w-4xl mx-auto">
                <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
                  Ready to Pay Bills Easily?
                </h2>
                <p className="mt-6 text-lg md:text-xl text-neutral-300">
                  Join other retailers in saving time and staying on top of your bills.
                </p>
                <div className="mt-10 flex flex-col w-min xs:w-auto mx-auto xs:flex-row gap-4 justify-center items-center">
                  <AnimatedButton
                    variant="primary"
                    className="text-lg font-medium px-7 py-4 w-full xs:w-auto"
                    onClick={() => window.open(`${process.env.NEXT_PUBLIC_RETAILER_SIGNUP_URL}`, "_blank", "noopener,noreferrer")}
                  >
                    <span className="flex items-center justify-center gap-2">
                      Sign Up <ArrowRight className="w-5 h-5" />
                    </span>
                  </AnimatedButton>
                  <AnimatedButton
                    variant="noBorder"
                    className="text-lg font-medium px-7 py-4 w-full xs:w-auto"
                    onClick={() => window.open(`${process.env.NEXT_PUBLIC_RETAILER_LOGIN_URL}`, "_blank", "noopener,noreferrer")}
                  >
                    Retailer Login
                  </AnimatedButton>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default Distributions;
