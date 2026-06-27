'use client'

import React from "react";
import { motion } from "framer-motion";
import Layout from "../../components/Layout";
import ProductPage from "../../components/ProductPage";
import Marquee from "../../components/Marquee";
import { CalendarClock, Ticket, Building2, MapPin, BellRing, BarChart, ArrowRight, Search, Target, User, CreditCard, CheckCircle, Hospital, Sparkles, Theater, GraduationCap, Plane, Dumbbell } from "lucide-react";
import Link from "next/link";
import { Button } from "../../components/ui/button";
import Lottie from "lottie-react";
import locationAnimationData from "../../lottie/location.json";
import { AnimatedButton } from "@/components/ui/animated-button";

const BookingSoftware: React.FC = () => {
  return (
    <Layout>
      <div className="bg-white">
        <ProductPage
          title={
            <span className="relative inline-block">
              Booking Software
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
              <span className="relative">Powerful scheduling and reservations for travel, events, appointments, and resources.</span>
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
                Powerful scheduling and reservations for travel, events, appointments, and resources.
              </span>
              <span className="pointer-events-none absolute inset-0 z-20">
                <span
                  className="absolute size-20 md:size-24 rounded-full bg-white/6 border border-white/20 shadow-[0_0_18px_-6px_rgba(66,217,107,0.35)]"
                  style={{ left: "var(--mx,-999%)", top: "var(--my,-999%)", transform: "translate(-50%, -50%)" }}
                />
              </span>
            </span>
          }
          heroLayout="imageTop"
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
                  <CalendarClock className="h-5 w-5 text-brand-green" />
                </motion.span>
                <motion.span className="absolute -top-2 -right-3 rounded-full bg-brand-light-green/40 p-2 border border-white/30 shadow" animate={{ y: [0, 4, 0, -4, 0], rotate: [0, 6, 0, -6, 0] }} transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}>
                  <MapPin className="h-5 w-5 text-brand-green" />
                </motion.span>
                <motion.span className="absolute -bottom-3 -left-2 rounded-full bg-brand-light-green/40 p-2 border border-white/30 shadow" animate={{ y: [0, -3, 0, 3, 0], rotate: [0, 4, 0, -4, 0] }} transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}>
                  <Ticket className="h-5 w-5 text-brand-green" />
                </motion.span>
                <motion.span className="absolute -bottom-3 -right-2 rounded-full bg-brand-light-green/40 p-2 border border-white/30 shadow" animate={{ y: [0, 3, 0, -3, 0], rotate: [0, -4, 0, 4, 0] }} transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}>
                  <Building2 className="h-5 w-5 text-brand-green" />
                </motion.span>
                <span className="absolute inset-0 rounded-full bg-[#42D96B]/20 blur-2xl animate-[pulse_3s_ease-in-out_infinite]"></span>
                <motion.div className="absolute inset-0 rounded-full overflow-hidden shadow-xl border-4 border-[#42D96B]" animate={{ y: [0, -6, 0, 6, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}>
                  <img src="/images/booking-software.png" alt="Booking software confirmation illustration" className="absolute inset-0 w-full h-full object-cover object-center rounded-full" />
                </motion.div>
              </div>
            </motion.div>
          }
          features={[
            { title: "Smart Scheduling", description: "Buffer times, availability windows, and timezone‑aware slots.", Icon: CalendarClock },
            { title: "Ticketing & Seats", description: "Seat maps, tiers, promo codes, and check‑ins.", Icon: Ticket },
            { title: "Venue & Resource Mgmt", description: "Rooms, equipments, and capacity planning.", Icon: Building2 },
            { title: "Location & Routing", description: "Multi‑location support with maps and directions.", Icon: MapPin },
            { title: "Reminders & No‑show Control", description: "Email/SMS reminders, deposits, and cancellation policies.", Icon: BellRing },
            { title: "Reports", description: "Occupancy, revenue, and utilization analytics.", Icon: BarChart },
          ]}
          useCases={["Clinics & salons", "Tours & activities", "Conference room bookings", "Event ticketing"]}
          highlights={["Mobile friendly", "Flexible pricing", "Embed widgets and APIs"]}
          ctaLabel="See Booking Demo"
        />
        {/* Booking Flow Visualization */}
        <section className="py-20 bg-gradient-to-b from-white to-neutral-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-4">
                Streamlined Booking Flow
              </h2>
              <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
                Guide customers through a seamless booking experience from discovery to confirmation
              </p>
            </div>
            
            <div className="relative">
              <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
                {[
                  { step: "01", title: "Browse & Search", description: "Customers find services by date, location, or category", icon: Search },
                  { step: "02", title: "Select & Customize", description: "Choose time slots, add extras, apply promo codes", icon: Target },
                  { step: "03", title: "Guest Details", description: "Capture customer information and preferences", icon: User },
                  { step: "04", title: "Payment", description: "Secure payment with deposits and installments", icon: CreditCard },
                  { step: "05", title: "Confirmation", description: "Instant confirmation with calendar integration", icon: CheckCircle }
                ].map((item, index) => (
                  <motion.div
                    key={item.step}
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
                        {item.step}
                      </div>
                    </div>
                    <h3 className="text-lg font-bold text-neutral-900 mb-3">
                      {item.title}
                    </h3>
                    <p className="text-neutral-600 text-sm leading-relaxed">
                      {item.description}
                    </p>
                    
                    {/* Arrow for non-last items */}
                    {index < 4 && (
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

        {/* Industry Templates */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-4">
                Industry-Specific Templates
              </h2>
              <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
                Pre-built booking workflows tailored for different industries and use cases
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  industry: "Healthcare",
                  description: "Patient appointments with medical history and insurance",
                  features: ["Doctor schedules", "Patient records", "Insurance integration", "Reminder system"],
                  icon: Hospital,
                  color: "bg-blue-50 border-blue-200 text-blue-500"
                },
                {
                  industry: "Beauty & Wellness",
                  description: "Spa treatments, salon services with staff assignment",
                  features: ["Service duration", "Staff booking", "Package deals", "Loyalty points"],
                  icon: Sparkles,
                  color: "bg-pink-50 border-pink-200 text-pink-500"
                },
                {
                  industry: "Events & Entertainment",
                  description: "Venue bookings, event tickets with seating plans",
                  features: ["Seat selection", "Group bookings", "Event calendar", "Waitlist management"],
                  icon: Theater,
                  color: "bg-purple-50 border-purple-200 text-purple-500"
                },
                {
                  industry: "Education & Training",
                  description: "Class schedules, course enrollments with prerequisites",
                  features: ["Course catalog", "Prerequisites", "Batch management", "Progress tracking"],
                  icon: GraduationCap,
                  color: "bg-green-50 border-green-200 text-green-500"
                },
                {
                  industry: "Travel & Tourism",
                  description: "Tour bookings, hotel reservations with itineraries",
                  features: ["Multi-day tours", "Group discounts", "Guide assignment", "Weather alerts"],
                  icon: Plane,
                  color: "bg-orange-50 border-orange-200 text-orange-500"
                },
                {
                  industry: "Fitness & Sports",
                  description: "Class bookings, personal training with equipment",
                  features: ["Equipment booking", "Trainer availability", "Membership tiers", "Workout tracking"],
                  icon: Dumbbell,
                  color: "bg-cyan-50 border-cyan-200 text-cyan-500"
                }
              ].map((template, index) => (
                <motion.div
                  key={template.industry}
                  className={`${template.color} rounded-xl border-2 p-6 hover:shadow-lg transition-all duration-300`}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ scale: 1.02, y: -2 }}
                >
                  <div className="mb-4">
                    <template.icon className="h-8 w-8" />
                  </div>
                  <h3 className="font-bold text-neutral-900 mb-3">
                    {template.industry}
                  </h3>
                  <p className="text-sm text-neutral-600 mb-4 leading-relaxed">
                    {template.description}
                  </p>
                  <ul className="space-y-2">
                    {template.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-xs text-neutral-700">
                        <div className="w-1.5 h-1.5 rounded-full bg-brand-green" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Analytics Dashboard Preview */}
        <section className="py-20 bg-gradient-to-b from-neutral-50 to-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-6">
                  Real-time Analytics Dashboard
                </h2>
                <p className="text-lg text-neutral-600 mb-8">
                  Monitor booking performance, resource utilization, and revenue trends with comprehensive analytics
                </p>
                
                <div className="grid grid-cols-2 gap-6">
                  {[
                    { metric: "Occupancy Rate", value: "87%", change: "+12%", color: "text-green-600" },
                    { metric: "Revenue Growth", value: "₹2.4L", change: "+23%", color: "text-blue-600" },
                    { metric: "No-show Rate", value: "4.2%", change: "-8%", color: "text-purple-600" },
                    { metric: "Avg Booking Value", value: "₹1,840", change: "+15%", color: "text-orange-600" }
                  ].map((stat, index) => (
                    <motion.div
                      key={stat.metric}
                      className="bg-white rounded-xl p-4 border border-neutral-200 shadow-sm"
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
                  <h3 className="text-xl font-bold mb-6">Booking Dashboard <span className="text-xs text-neutral-500">*mock</span></h3>
                  
                  {/* Chart representation */}
                  <div className="mb-6">
                    <div className="flex justify-between text-sm mb-2">
                      <span>Weekly Bookings</span>
                      <span className="text-green-400">+18.5%</span>
                    </div>
                    <div className="h-32 flex items-end gap-2">
                      {[60, 45, 80, 65, 90, 75, 100].map((height, idx) => (
                        <div
                          key={idx}
                          className="bg-gradient-to-t from-brand-green to-green-400 rounded-t flex-1"
                          style={{ height: `${height}%` }}
                        />
                      ))}
                    </div>
                    <div className="flex justify-between text-xs text-neutral-400 mt-2">
                      {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => (
                        <span key={day}>{day}</span>
                      ))}
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Today's Bookings</span>
                      <span className="text-brand-green font-semibold">42</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Available Slots</span>
                      <span className="text-yellow-400 font-semibold">18</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Pending Confirmations</span>
                      <span className="text-blue-400 font-semibold">7</span>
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
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Schedule smarter with powerful bookings</h2>
                <p className="mt-4 text-neutral-300 text-lg">Manage resources, routes, and reminders in one place.</p>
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
        <Marquee items={["Appointments", "Tours", "Events", "Venues", "Rooms", "Classes", "Workshops"]} />
      </div>
    </Layout>
  );
};

export default BookingSoftware; 