'use client'

import React, { Suspense, useEffect, useRef, useState } from "react";
import Link from "next/link";
import ClientOnly from "../components/ClientOnly";

import {
  ArrowRight,
  CheckCircle,
  Zap,
  Shield,
  TrendingUp,
  Users,
  Globe,
  Handshake,
  ChartNoAxesCombined,
  ShieldCheck,
  Lightbulb,
  BookOpen,
  Plug,
  Webhook,
  Quote,
} from "lucide-react";
import { AnimatedButton } from "../components/ui/animated-button";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "../components/ui/tabs";
import { useInView, motion } from "framer-motion";
const ThreeDMarqueeLazy = React.lazy(() =>
  import("../components/ui/3d-marquee").then((m) => ({
    default: m.ThreeDMarquee,
  })),
);
import ParticleSlider from "../components/ParticleSlider";

const Index = () => {
  const stats = [
    {
      number: <ShieldCheck className="h-12 w-12" />,
      label: "Security you can rely on",
    },
    {
      number: <TrendingUp className="h-12 w-12" />,
      label: "Built for high-volume operations",
    },
    {
      number: <ChartNoAxesCombined className="h-12 w-12" />,
      label: "Designed for future scalability",
    },
    {
      number: <Handshake className="h-12 w-12" />,
      label: "Partnership beyond technology",
    },
  ];

  const proficiencies = [
    "E-Vouchers",
    "BBPS",
    "AEPS",
    "NSDL",
    "UTI",
    "Payroll",
    "Bookings",
    "Verifications",
    "Disbursements",
  ];

  // Dynamically import react-fast-marquee to keep initial bundle small
  const [MarqueeComponent, setMarqueeComponent] = useState<any>(null);
  useEffect(() => {
    let isMounted = true;
    import("react-fast-marquee").then((module) => {
      if (isMounted) setMarqueeComponent(() => module.default);
    });
    return () => {
      isMounted = false;
    };
  }, []);

  const marqueeImages = [
    "./hero/7.png",
    "./hero/7.png",
    "./hero/7.png",
    "./hero/9.png",
    "./hero/7.png",
    "./hero/7.png",
    "./hero/7.png",
    "./hero/7.png",
    "./hero/7.png",
    "./hero/7.png",
    "./hero/5.png",
    "./hero/1.png", //center
    "./hero/2.png",
    "./hero/3.png",
    "./hero/7.png",
    "./hero/7.png",
    "./hero/7.png",
    "./hero/7.png",
    "./hero/8.png",
    "./hero/6.png",
    "./hero/7.png",
    "./hero/7.png",
  ];

  const marqueeMountRef = useRef<HTMLDivElement | null>(null);
  const isHeroInView = useInView(marqueeMountRef, {
    margin: "200px 0px",
    amount: 0.2,
  });
  const [showMarquee, setShowMarquee] = useState(false);

  const apiSnippets: Record<string, { label: string; code: string }> = {
    curl: {
      label: "Curl",
      code: [
        "curl --location 'https://api.nabu.co.in/v1/customers'",
        "-H 'Content-Type: application/json'",
        "-H 'Authorization: Bearer ********'",
        "-H 'x-api-key: ********'",
        "-d '{",
        '  "firstName": "John",',
        '  "lastName": "Doe",',
        '  "email": "john.doe@example.com",',
        '  "phone": "+91XXXXXXXXXX"',
        "}'",
      ].join("\n"),
    },
    axios: {
      label: "Axios",
      code: [
        "const axios = require('axios');",
        "const data = JSON.stringify({",
        '  firstName: "John",',
        '  lastName: "Doe",',
        '  email: "john.doe@example.com",',
        '  phone: "+91XXXXXXXXXX"',
        "});",
        "",
        "const config = {",
        "  method: 'post',",
        "  maxBodyLength: Infinity,",
        "  url: 'https://api.nabu.co.in/v1/customers',",
        "  headers: {",
        "    'Content-Type': 'application/json',",
        "    'Authorization': 'Bearer ********',",
        "    'x-api-key': '********'",
        "  },",
        "  data: data",
        "};",
        "",
        "axios.request(config)",
        ".then((response) => {",
        "  console.log(JSON.stringify(response.data));",
        "})",
        ".catch((error) => {",
        "  console.error(error);",
        "});",
      ].join("\n"),
    },
    php: {
      label: "PHP",
      code: [
        "<?php",
        "$curl = curl_init();",
        "curl_setopt_array($curl, array(",
        "  CURLOPT_URL => 'https://api.nabu.co.in/v1/customers',",
        "  CURLOPT_RETURNTRANSFER => true,",
        "  CURLOPT_ENCODING => '',",
        "  CURLOPT_MAXREDIRS => 10,",
        "  CURLOPT_TIMEOUT => 0,",
        "  CURLOPT_FOLLOWLOCATION => true,",
        "  CURLOPT_HTTP_VERSION => CURL_HTTP_VERSION_1_1,",
        "  CURLOPT_CUSTOMREQUEST => 'POST',",
        "  CURLOPT_POSTFIELDS => '{",
        '  "firstName": "John",',
        '  "lastName": "Doe",',
        '  "email": "john.doe@example.com",',
        '  "phone": "+91XXXXXXXXXX"',
        "}',",
        "  CURLOPT_HTTPHEADER => array(",
        "    'Content-Type: application/json',",
        "    'Authorization: Bearer ********',",
        "    'x-api-key: ********'",
        "  ),",
        "));",
        "",
        "$response = curl_exec($curl);",
        "",
        "curl_close($curl);",
        "echo $response;",
      ].join("\n"),
    },
    java: {
      label: "Java",
      code: [
        "OkHttpClient client = new OkHttpClient().newBuilder()",
        "  .build();",
        'MediaType mediaType = MediaType.parse("application/json");',
        'RequestBody body = RequestBody.create(mediaType, "{\\n  \\"firstName\\": \\"John\\",\\n  \\"lastName\\": \\"Doe\\",\\n  \\"email\\": \\"john.doe@example.com\\",\\n  \\"phone\\": \\"+91XXXXXXXXXX\\"\\n}");',
        "Request request = new Request.Builder()",
        '  .url("https://api.nabu.co.in/v1/customers")',
        '  .method("POST", body)',
        '  .addHeader("Content-Type", "application/json")',
        '  .addHeader("Authorization", "Bearer ********")',
        '  .addHeader("x-api-key", "********")',
        "  .build();",
        "Response response = client.newCall(request).execute();",
      ].join("\n"),
    },
    python: {
      label: "Python",
      code: [
        "import http.client",
        "",
        'conn = http.client.HTTPSConnection("api.nabu.co.in")',
        'payload = "{\\n  \\\"firstName\\\": \\\"John\\\",\\n  \\\"lastName\\\": \\\"Doe\\\",\\n  \\\"email\\\": \\\"john.doe@example.com\\\",\\n  \\\"phone\\\": \\\"+91XXXXXXXXXX\\\"\\n}\"',
        "headers = {",
        "  'Content-Type': 'application/json',",
        "  'Authorization': 'Bearer ********',",
        "  'x-api-key': '********'",
        "}",
        'conn.request("POST", "/v1/customers", payload, headers)',
        "res = conn.getresponse()",
        "data = res.read()",
        'print(data.decode("utf-8"))',
      ].join("\n"),
    },
    ruby: {
      label: "Ruby",
      code: [
        'require "uri"',
        'require "json"',
        'require "net/http"',
        "",
        'url = URI("https://api.nabu.co.in/v1/customers")',
        "",
        "https = Net::HTTP.new(url.host, url.port)",
        "https.use_ssl = true",
        "",
        "request = Net::HTTP::Post.new(url)",
        'request["Content-Type"] = "application/json"',
        'request["Authorization"] = "Bearer ********"',
        'request["x-api-key"] = "********"',
        "request.body = {",
        "  firstName: 'John',",
        "  lastName: 'Doe',",
        "  email: 'john.doe@example.com',",
        "  phone: '+91XXXXXXXXXX'",
        "}.to_json",
        "",
        "response = https.request(request)",
        "puts response.read_body",
      ].join("\n"),
    },
    dotnet: {
      label: ".NET",
      code: [
        "using System;",
        "using System.Net.Http;",
        "using System.Text;",
        "using System.Threading.Tasks;",
        "",
        "class Program",
        "{",
        "    static async Task Main(string[] args)",
        "    {",
        "        using (var client = new HttpClient())",
        "        {",
        "            // Request URL",
        '            var url = "https://api.nabu.co.in/v1/customers";',
        "",
        "            // Headers",
        '            client.DefaultRequestHeaders.Add("Authorization", "Bearer ********");',
        '            client.DefaultRequestHeaders.Add("x-api-key", "********");',
        '            client.DefaultRequestHeaders.Add("Accept", "application/json");',
        "",
        "            // Request body",
        '            var json = @"{',
        '                ""firstName"": ""John"",',
        '                ""lastName"": ""Doe"",',
        '                ""email"": ""john.doe@example.com"",',
        '                ""phone"": ""+91XXXXXXXXXX""',
        '            }";',
        "",
        '            var content = new StringContent(json, Encoding.UTF8, "application/json");',
        "",
        "            // Send POST request",
        "            var response = await client.PostAsync(url, content);",
        "",
        "            // Read and display the response",
        "            var responseString = await response.Content.ReadAsStringAsync();",
        "            Console.WriteLine(responseString);",
        "        }",
        "    }",
        "}",
      ].join("\n"),
    },
    swift: {
      label: "Swift",
      code: [
        'let parameters = "{\\n  \\\"firstName\\\": \\\"John\\\",\\n  \\\"lastName\\\": \\\"Doe\\\",\\n  \\\"email\\\": \\\"john.doe@example.com\\\",\\n  \\\"phone\\\": \\\"+91XXXXXXXXXX\\\"\\n}"',
        "let postData = parameters.data(using: .utf8)",
        "",
        'var request = URLRequest(url: URL(string: "https://api.nabu.co.in/v1/customers")!,timeoutInterval: Double.infinity)',
        'request.addValue("application/json", forHTTPHeaderField: "Content-Type")',
        'request.addValue("Bearer ********", forHTTPHeaderField: "Authorization")',
        'request.addValue("********", forHTTPHeaderField: "x-api-key")',
        "",
        'request.httpMethod = "POST"',
        "request.httpBody = postData",
        "",
        "let task = URLSession.shared.dataTask(with: request) { data, response, error in ",
        "  guard let data = data else {",
        "    print(String(describing: error))",
        "    return",
        "  }",
        "  print(String(data: data, encoding: .utf8)!)",
        "}",
        "",
        "task.resume()",
      ].join("\n"),
    },
  };
  const [activeLang, setActiveLang] = useState<string>("curl");
  const [copied, setCopied] = useState(false);
  const getActiveLines = () => apiSnippets[activeLang]?.code.split("\n") ?? [];
  const copyApiSnippet = () => {
    const text = apiSnippets[activeLang]?.code ?? "";
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1200);
    });
  };

  useEffect(() => {
    if (isHeroInView) setShowMarquee(true);
  }, [isHeroInView]);

  // Handle hash scrolling on page load
  useEffect(() => {
    const handleHashScroll = () => {
      const hash = window.location.hash;
      if (hash) {
        const sectionId = hash.substring(1); // Remove the #
        const element = document.getElementById(sectionId);
        if (element) {
          // Add a small delay to ensure the page is fully rendered
          setTimeout(() => {
            element.scrollIntoView({ behavior: "smooth" });
          }, 100);
        }
      }
    };

    // Handle initial page load with hash
    handleHashScroll();

    // Handle hash changes (for back/forward navigation)
    window.addEventListener('hashchange', handleHashScroll);

    return () => {
      window.removeEventListener('hashchange', handleHashScroll);
    };
  }, []);

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section id="hero" className="relative overflow-hidden min-h-[100dvh] flex items-center">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-20 pt-[0!important]">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-12 items-center">
            <div className="space-y-4 sm:space-y-6 lg:space-y-8 order-2 lg:order-1 w-full">
              <div className="space-y-3 sm:space-y-4 lg:space-y-6">
                <div className="inline-flex items-center px-3 py-1.5 sm:px-4 sm:py-2 bg-brand-logo-green rounded-full text-xs sm:text-sm font-medium text-black">
                  <Zap className="h-3 w-3 sm:h-4 sm:w-4 mr-1.5 sm:mr-2 flex-shrink-0" />
                  <span className="whitespace-nowrap">Trusted by businesses</span>
                </div>
                <h1 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-neutral-900 leading-tight break-words">
                  Smart & Powerful{" "}
                  <span className="text-brand-green">Software Solutions</span>{" "}
                  for Digital Businesses
                </h1>
                <p className="text-sm sm:text-base lg:text-lg text-neutral-600 leading-relaxed max-w-full lg:max-w-2xl">
                  Nabu provides smart technological solutions that boost
                  efficiency, drive innovation, and give you a competitive edge.
                  From tools to transform operations to scalable platforms, we
                  shape digital businesses.
                </p>
              </div>

              <div className="flex flex-col xs:flex-row gap-3 sm:gap-4 w-full">
                <AnimatedButton
                  variant="primary"
                  className="text-sm sm:text-base lg:text-lg font-medium normal-case w-full xs:w-auto flex-1 xs:flex-initial justify-center"
                  onClick={() => (window.location.href = "/contact")}
                >
                  <span className="flex items-center justify-center gap-2">
                    Explore More <ArrowRight className="h-4 w-4 flex-shrink-0" />
                  </span>
                </AnimatedButton>
                <AnimatedButton
                  variant="secondary"
                  className="text-sm sm:text-base lg:text-lg font-medium normal-case w-full xs:w-auto flex-1 xs:flex-initial justify-center"
                  onClick={() => (window.location.href = "/contact")}
                >
                  Contact Us
                </AnimatedButton>
              </div>

              <div className="flex flex-col xs:flex-row xs:flex-wrap gap-2 xs:gap-3 sm:gap-4 lg:gap-6 text-xs sm:text-sm text-neutral-600">
                <div className="flex items-center">
                  <CheckCircle className="h-3 w-3 xs:h-4 xs:w-4 sm:h-5 sm:w-5 text-brand-green mr-1.5 sm:mr-2 flex-shrink-0" />
                  <span className="whitespace-nowrap">Scales with your business</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="h-3 w-3 xs:h-4 xs:w-4 sm:h-5 sm:w-5 text-brand-green mr-1.5 sm:mr-2 flex-shrink-0" />
                  <span className="whitespace-nowrap">SLA-backed</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="h-3 w-3 xs:h-4 xs:w-4 sm:h-5 sm:w-5 text-brand-green mr-1.5 sm:mr-2 flex-shrink-0" />
                  <span className="whitespace-nowrap">Human support, not bots</span>
                </div>
              </div>
            </div>

            {/* 3D Marquee */}
            <div className="relative order-1 lg:order-2 w-full" ref={marqueeMountRef}>
              <div className="relative z-10 rounded-2xl p-1 sm:p-2 dark:bg-neutral-800 min-h-[220px] xs:min-h-[250px] sm:min-h-[300px] lg:min-h-[360px] overflow-hidden">
                {showMarquee ? (
                  <Suspense fallback={<div className="h-[220px] xs:h-[250px] sm:h-[300px] lg:h-[430px] w-full" />}>
                    <ThreeDMarqueeLazy
                      images={marqueeImages}
                      className="h-[220px] xs:h-[250px] sm:h-[300px] lg:h-[430px] w-full scale-100"
                    />
                  </Suspense>
                ) : (
                  <div className="h-[220px] xs:h-[250px] sm:h-[300px] lg:h-[430px] w-full" />
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white overflow-hidden pt-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-4">
              Built for modern{" "}
              <span className="relative text-brand-green">
                Businesses
                <svg
                      className="absolute -bottom-2 left-0 w-full h-3 text-brand-green/30"
                      viewBox="0 0 200 12"
                      fill="currentColor"
                    >
                      <path d="M0,8 Q50,0 100,4 T200,6 L200,12 L0,12 Z" />
                    </svg>
              </span>
            </h2>
            <p className="text-xl text-neutral-600 max-w-3xl mx-auto leading-relaxed">
              From startups to enterprises, we deliver software that scales with
              you.
            </p>
          </motion.div>

          {/* Desktop: Single row of 3 cards, Mobile: Horizontal scroll */}
          <div className="hidden lg:grid lg:grid-cols-3 gap-8 mb-12">
            {[
              {
                icon: Zap,
                title: "Want to accelerate your growth?",
                description:
                  "Leverage smart, scalable software solutions that adapt to your needs — from startups to enterprises.",
                delay: 0,
              },
              {
                icon: ShieldCheck,
                title: "Searching for reliability you can trust?",
                description:
                  "Our SLA-backed systems and robust security ensure your operations never skip a beat.",
                delay: 0.1,
              },
              {
                icon: Globe,
                title: "Ready to expand?",
                description:
                  "Easily scale across markets with tools designed for seamless integrations.",
                delay: 0.2,
              },
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: feature.delay }}
                viewport={{ once: true }}
                whileHover={{
                  y: -8,
                  transition: { duration: 0.3, ease: "easeOut" },
                }}
                className="group relative rounded-3xl border border-neutral-200 bg-neutral-50 p-8 transition-all duration-300 hover:shadow-xl hover:shadow-black/5 hover:border-brand-green/20"
              >
                <motion.div
                  whileHover={{
                    scale: 1.1,
                    rotate: [0, -5, 5, 0],
                    transition: { duration: 0.4 },
                  }}
                  className="bg-brand-light-green text-brand-green w-16 h-16 flex items-center justify-center rounded-2xl mb-6 transition-all duration-300 group-hover:bg-brand-green group-hover:text-white"
                >
                  <feature.icon className="h-8 w-8" />
                </motion.div>
                <h3 className="text-xl font-semibold text-neutral-900 mb-3 leading-tight">
                  {feature.title}
                </h3>
                <p className="text-neutral-600 leading-relaxed">
                  {feature.description}
                </p>
                {/* Subtle glow effect on hover */}
                <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-r from-transparent via-brand-green/5 to-transparent"></div>
              </motion.div>
            ))}
          </div>

          {/* Mobile: Horizontal scroll carousel */}
          <div className="lg:hidden mb-12">
            <div className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide">
              {[
                {
                  icon: Zap,
                  title: "Want to accelerate your growth?",
                  description:
                    "Leverage smart, scalable software solutions that adapt to your needs — from startups to enterprises.",
                },
                {
                  icon: ShieldCheck,
                  title: "Searching for reliability you can trust?",
                  description:
                    "Our SLA-backed systems and robust security ensure your operations never skip a beat.",
                },
                {
                  icon: Globe,
                  title: "Ready to expand?",
                  description:
                    "Easily scale across markets with tools designed for seamless integrations.",
                },
              ].map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="group flex-shrink-0 w-80 rounded-3xl border border-neutral-200 bg-neutral-50 p-6 snap-center transition-all duration-300 hover:shadow-lg hover:border-brand-green/20"
                >
                  <motion.div
                    whileHover={{
                      scale: 1.1,
                      rotate: [0, -5, 5, 0],
                      transition: { duration: 0.4 },
                    }}
                    className="bg-brand-light-green text-brand-green w-14 h-14 flex items-center justify-center rounded-2xl mb-4 transition-all duration-300 group-hover:bg-brand-green group-hover:text-white"
                  >
                    <feature.icon className="h-7 w-7" />
                  </motion.div>
                  <h3 className="text-lg font-semibold text-neutral-900 mb-2 leading-tight">
                    {feature.title}
                  </h3>
                  <p className="text-neutral-600 text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Supporting highlights - Enhanced design */}
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: Lightbulb,
                title: "Stay ahead with innovation",
                description:
                  "Constant updates and feature upgrades keep you future-ready.",
                delay: 0.3,
              },
              {
                icon: Shield,
                title: "Security at every layer",
                description:
                  "End-to-end encryption and fraud prevention for peace of mind.",
                delay: 0.4,
              },
              {
                icon: Handshake,
                title: "A partner, not just a platform",
                description:
                  "24/7 support and a team invested in your success.",
                delay: 0.5,
              },
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: feature.delay }}
                viewport={{ once: true }}
                whileHover={{
                  y: -4,
                  transition: { duration: 0.3, ease: "easeOut" },
                }}
                className="group relative rounded-3xl border border-neutral-200 bg-white p-6 md:p-8 transition-all duration-300 hover:shadow-lg hover:shadow-black/5 hover:border-brand-green/20"
              >
                <motion.div
                  whileHover={{
                    scale: 1.1,
                    rotate: [0, -3, 3, 0],
                    transition: { duration: 0.3 },
                  }}
                  className="bg-brand-light-green text-brand-green w-14 h-14 flex items-center justify-center rounded-2xl mb-4 transition-all duration-300 group-hover:bg-brand-green group-hover:text-white"
                >
                  <feature.icon className="h-7 w-7" />
                </motion.div>
                <h4 className="text-lg font-semibold text-neutral-900 mb-3 leading-tight">
                  {feature.title}
                </h4>
                <p className="text-neutral-600 leading-relaxed">
                  {feature.description}
                </p>
                {/* Subtle glow effect on hover */}
                <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-r from-transparent via-brand-green/5 to-transparent"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Proficiencies */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-4">
            <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-4">
              Our Proficiencies
            </h2>
          </div>
          <div className="relative opacity-90">
            <ClientOnly fallback={<div className="py-4 h-16 bg-gradient-to-r from-transparent via-gray-100/10 to-transparent animate-pulse rounded" />}>
              {MarqueeComponent ? (
                <MarqueeComponent
                  speed={50}
                  direction="right"
                  className="py-4 overflow-hidden"
                  gradient={true}
                >
                  {proficiencies.map((item) => (
                    <span
                      key={item}
                      className="mx-8 text-neutral-800 text-lg md:text-xl font-semibold tracking-wide"
                    >
                      {item}
                    </span>
                  ))}
                </MarqueeComponent>
              ) : null}
            </ClientOnly>
          </div>
        </div>
      </section>

      {/* Divider wave + API section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-neutral-900 via-neutral-900 to-neutral-800 text-white pt-32">
        {/* Subtle Nabu logo watermark - reduced opacity and integrated into headline area */}
        <div className="absolute top-20 right-10 w-80 h-80 z-40 scale-110 -rotate-6 opacity-20">
          {/* <ParticleSlider color="#ffffff" /> */}
        </div>
        {/* Decorative green wave lines on top + white mask to curve the dark section start */}
        <div
          className="absolute top-0 left-0 right-0 h-32 pointer-events-none select-none"
          aria-hidden
        >
          <svg
            viewBox="0 0 1768 260"
            className="w-full h-full"
            preserveAspectRatio="none"
          >
            <g transform="translate(-22, 0) scale(1.03)">
              {/* White top mask that carves the dark section to follow the exact curve */}
              <path
                d="M1768 0 L 1768 20C1720.21 20.8262 1668.44 25.4512 1594.35 35.3316C1520.26 45.2121 1477.81 51.6342 1402.18 69.8107C1326.55 87.9873 1308.79 93.9296 1200.75 128.011C1092.7 162.092 1145.18 146.537 1028.64 180.793C912.104 215.048 853.449 224.661 768.554 233.05C683.659 241.439 597.22 241.439 485.313 237.245C373.406 233.05 347.938 230.778 294.685 225.884C241.433 220.991 185.865 216.447 141.102 209.63C96.3394 202.814 40.0001 187.434 40.0001 187.434 L 20 187.434 L 0 187.434 L 0 0 Z"
                fill="white"
              />
              {/* Solid green accent line from provided path */}
              <path
                d="M1748 20C1700.21 20.8262 1648.44 25.4512 1574.35 35.3316C1500.26 45.2121 1457.81 51.6342 1382.18 69.8107C1306.55 87.9873 1288.79 93.9296 1180.75 128.011C1072.7 162.092 1125.18 146.537 1008.64 180.793C892.104 215.048 833.449 224.661 748.554 233.05C663.659 241.439 577.22 241.439 465.313 237.245C353.406 233.05 327.938 230.778 274.685 225.884C221.433 220.991 165.865 216.447 121.102 209.63C76.3394 202.814 20.0001 187.434 20.0001 187.434"
                stroke="#13d459"
                strokeWidth="20"
                strokeLinecap="butt"
                fill="none"
              />
            </g>
          </svg>
        </div>

        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          {/* Powerful Headline */}
          <div className="max-w-5xl">
            <h2 className="text-5xl md:text-6xl font-extrabold tracking-tight text-white leading-tight">
              APIs Built for Developers Who Build the Future
            </h2>
            <div className="mt-4 text-2xl md:text-3xl font-bold tracking-tight">
              <span className="text-brand-green">
                &lt;built by developers, for developers&gt; 
              </span>
            </div>
            <p className="mt-6 text-neutral-300 text-md max-w-4xl leading-relaxed">
              From first line of code to scale — we've got your back. Clean
              APIs, modern standards, and battle-tested reliability that grows
              with your vision.
            </p>
          </div>

          {/* Enhanced feature cards with better spacing and hover effects */}
          <div className="mt-16 grid md:grid-cols-3 gap-8">
            <div className="group rounded-2xl border border-white/10 bg-neutral-800/40 p-8 transition-all duration-300 hover:bg-neutral-800/60 hover:border-brand-green/30 hover:shadow-xl hover:shadow-brand-green/5 hover:-translate-y-1 cursor-pointer">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-xl bg-brand-green/10 group-hover:bg-brand-green/20 transition-colors duration-300">
                    <Plug className="h-6 w-6 text-brand-green" />
                  </div>
                  <h3 className="text-xl font-semibold text-white">
                    Plug & Play Integrations
                  </h3>
                </div>
              </div>
              <p className="text-neutral-300 leading-relaxed">
                Popular SDKs, plugins, and server integrations.
                <br />
                Get started in minutes, not hours.
              </p>
            </div>
            <div className="group rounded-2xl border border-white/10 bg-neutral-800/40 p-8 transition-all duration-300 hover:bg-neutral-800/60 hover:border-brand-green/30 hover:shadow-xl hover:shadow-brand-green/5 hover:-translate-y-1 cursor-pointer">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-xl bg-brand-green/10 group-hover:bg-brand-green/20 transition-colors duration-300">
                    <BookOpen className="h-6 w-6 text-brand-green" />
                  </div>
                  <h3 className="text-xl font-semibold text-white">
                    Crystal-Clear API Docs
                  </h3>
                </div>
              </div>
              <p className="text-neutral-300 leading-relaxed">
                Comprehensive guides to ship with confidence.
                <br />
                Interactive examples and real-world use cases.
              </p>
            </div>
            <div className="group rounded-2xl border border-white/10 bg-neutral-800/40 p-8 transition-all duration-300 hover:bg-neutral-800/60 hover:border-brand-green/30 hover:shadow-xl hover:shadow-brand-green/5 hover:-translate-y-1 cursor-pointer">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-xl bg-brand-green/10 group-hover:bg-brand-green/20 transition-colors duration-300">
                    <Webhook className="h-6 w-6 text-brand-green" />
                  </div>
                  <h3 className="text-xl font-semibold text-white">
                    Instant Webhooks
                  </h3>
                </div>
              </div>
              <p className="text-neutral-300 leading-relaxed">
                Real-time notifications for critical events.
                <br />
                Never miss important updates or transactions.
              </p>
            </div>
          </div>

          {/* Code sandbox with improved hierarchy */}
          <div className="mt-16 sm:mt-20 lg:mt-24 grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16 items-start">
            <div className="order-2 lg:order-2">
              {/* Code block header */}
              <div className="mb-4 sm:mb-6">
                {/* <h3 className="text-2xl font-bold text-white mb-2">Customer Creation API — Example</h3> */}
                <p className="text-white/80 text-sm sm:text-base">
                  * See how easy it is to integrate with our RESTful API
                </p>
              </div>
              <div className="rounded-xl sm:rounded-2xl bg-gradient-to-br from-neutral-800/80 to-neutral-900/80 border border-white/20 shadow-2xl overflow-hidden backdrop-blur-sm">
                <div className="flex items-center justify-between px-3 sm:px-4 lg:px-5 py-3 sm:py-4 border-b border-white/10 bg-neutral-800/40">
                  <div className="flex items-center gap-2 sm:gap-3">
                    <div className="flex gap-1 sm:gap-1.5">
                      <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-red-500/60"></div>
                      <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-yellow-500/60"></div>
                      <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-green-500/60"></div>
                    </div>
                    <span className="text-xs sm:text-sm text-neutral-400 font-mono">
                      api.nabu.co.in
                    </span>
                  </div>
                </div>
                <div className="px-3 sm:px-4 lg:px-5 py-3">
                  <Tabs
                    value={activeLang}
                    onValueChange={setActiveLang}
                    className="w-full"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4 mb-4">
                      {/* Mobile: Scrollable TabsList */}
                      <div className="overflow-x-auto scrollbar-hide rounded-lg">
                        <TabsList className="bg-neutral-700/50 p-1 h-auto gap-0.5 sm:gap-1 text-white/80 rounded-lg flex-nowrap min-w-max">
                          <TabsTrigger
                            value="curl"
                            className="px-2 sm:px-3 py-1.5 sm:py-2 rounded-md data-[state=active]:bg-brand-green/20 data-[state=active]:text-brand-green transition-all duration-200 text-xs sm:text-sm whitespace-nowrap"
                          >
                            Curl
                          </TabsTrigger>
                          <TabsTrigger
                            value="axios"
                            className="px-2 sm:px-3 py-1.5 sm:py-2 rounded-md data-[state=active]:bg-brand-green/20 data-[state=active]:text-brand-green transition-all duration-200 text-xs sm:text-sm whitespace-nowrap"
                          >
                            Axios
                          </TabsTrigger>
                          <TabsTrigger
                            value="php"
                            className="px-2 sm:px-3 py-1.5 sm:py-2 rounded-md data-[state=active]:bg-brand-green/20 data-[state=active]:text-brand-green transition-all duration-200 text-xs sm:text-sm whitespace-nowrap"
                          >
                            PHP
                          </TabsTrigger>
                          <TabsTrigger
                            value="java"
                            className="px-2 sm:px-3 py-1.5 sm:py-2 rounded-md data-[state=active]:bg-brand-green/20 data-[state=active]:text-brand-green transition-all duration-200 text-xs sm:text-sm whitespace-nowrap"
                          >
                            Java
                          </TabsTrigger>
                          <TabsTrigger
                            value="python"
                            className="px-2 sm:px-3 py-1.5 sm:py-2 rounded-md data-[state=active]:bg-brand-green/20 data-[state=active]:text-brand-green transition-all duration-200 text-xs sm:text-sm whitespace-nowrap"
                          >
                            Python
                          </TabsTrigger>
                          <TabsTrigger
                            value="ruby"
                            className="px-2 sm:px-3 py-1.5 sm:py-2 rounded-md data-[state=active]:bg-brand-green/20 data-[state=active]:text-brand-green transition-all duration-200 text-xs sm:text-sm whitespace-nowrap"
                          >
                            Ruby
                          </TabsTrigger>
                          <TabsTrigger
                            value="dotnet"
                            className="px-2 sm:px-3 py-1.5 sm:py-2 rounded-md data-[state=active]:bg-brand-green/20 data-[state=active]:text-brand-green transition-all duration-200 text-xs sm:text-sm whitespace-nowrap"
                          >
                            .NET
                          </TabsTrigger>
                          <TabsTrigger
                            value="swift"
                            className="px-2 sm:px-3 py-1.5 sm:py-2 rounded-md data-[state=active]:bg-brand-green/20 data-[state=active]:text-brand-green transition-all duration-200 text-xs sm:text-sm whitespace-nowrap"
                          >
                            Swift
                          </TabsTrigger>
                        </TabsList>
                      </div>
                      <div className="flex items-center gap-3 justify-end sm:justify-start">
                        <span className="text-xs text-brand-green/60 font-medium">
                          More...
                        </span>
                      </div>
                    </div>

                    <TabsContent
                      value="curl"
                      className="m-0 max-h-[280px] sm:max-h-[320px] overflow-y-auto"
                    >
                      <div className="px-2 sm:px-4 py-3 sm:py-4 font-mono text-xs sm:text-sm leading-6 sm:leading-7 overflow-x-auto bg-neutral-900/50 rounded-lg">
                        <div className="relative text-neutral-300">
                          {getActiveLines().map((line, idx) => (
                            <div
                              key={idx}
                              className="grid grid-cols-[auto,1fr] gap-x-2 sm:gap-x-4 hover:bg-white/5 px-1 sm:px-2 py-0.5 rounded transition-colors duration-150"
                            >
                              <span className="text-neutral-500 select-none text-right pr-1 sm:pr-2 text-xs leading-6 sm:leading-7 min-w-[1.5rem]">
                                {idx + 1}
                              </span>
                              <span className="whitespace-pre text-brand-logo-green/80 font-medium break-all sm:break-normal">
                                {line}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </TabsContent>

                    <TabsContent
                      value="axios"
                      className="m-0 max-h-[280px] sm:max-h-[320px] overflow-y-auto"
                    >
                      <div className="px-2 sm:px-4 py-3 sm:py-4 font-mono text-xs sm:text-sm leading-6 sm:leading-7 overflow-x-auto bg-neutral-900/50 rounded-lg">
                        <div className="relative text-neutral-300">
                          {getActiveLines().map((line, idx) => (
                            <div
                              key={idx}
                              className="grid grid-cols-[auto,1fr] gap-x-2 sm:gap-x-4 hover:bg-white/5 px-1 sm:px-2 py-0.5 rounded transition-colors duration-150"
                            >
                              <span className="text-neutral-500 select-none text-right pr-1 sm:pr-2 text-xs leading-6 sm:leading-7 min-w-[1.5rem]">
                                {idx + 1}
                              </span>
                              <span className="whitespace-pre text-brand-logo-green/80 font-medium break-all sm:break-normal">
                                {line}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </TabsContent>

                    <TabsContent
                      value="php"
                      className="m-0 max-h-[280px] sm:max-h-[320px] overflow-y-auto"
                    >
                      <div className="px-2 sm:px-4 py-3 sm:py-4 font-mono text-xs sm:text-sm leading-6 sm:leading-7 overflow-x-auto bg-neutral-900/50 rounded-lg">
                        <div className="relative text-neutral-300">
                          {getActiveLines().map((line, idx) => (
                            <div
                              key={idx}
                              className="grid grid-cols-[auto,1fr] gap-x-2 sm:gap-x-4 hover:bg-white/5 px-1 sm:px-2 py-0.5 rounded transition-colors duration-150"
                            >
                              <span className="text-neutral-500 select-none text-right pr-1 sm:pr-2 text-xs leading-6 sm:leading-7 min-w-[1.5rem]">
                                {idx + 1}
                              </span>
                              <span className="whitespace-pre text-brand-logo-green/80 font-medium break-all sm:break-normal">
                                {line}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </TabsContent>

                    <TabsContent
                      value="java"
                      className="m-0 max-h-[280px] sm:max-h-[320px] overflow-y-auto"
                    >
                      <div className="px-2 sm:px-4 py-3 sm:py-4 font-mono text-xs sm:text-sm leading-6 sm:leading-7 overflow-x-auto bg-neutral-900/50 rounded-lg">
                        <div className="relative text-neutral-300">
                          {getActiveLines().map((line, idx) => (
                            <div
                              key={idx}
                              className="grid grid-cols-[auto,1fr] gap-x-2 sm:gap-x-4 hover:bg-white/5 px-1 sm:px-2 py-0.5 rounded transition-colors duration-150"
                            >
                              <span className="text-neutral-500 select-none text-right pr-1 sm:pr-2 text-xs leading-6 sm:leading-7 min-w-[1.5rem]">
                                {idx + 1}
                              </span>
                              <span className="whitespace-pre text-brand-logo-green/80 font-medium break-all sm:break-normal">
                                {line}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </TabsContent>

                    <TabsContent
                      value="python"
                      className="m-0 max-h-[280px] sm:max-h-[320px] overflow-y-auto"
                    >
                      <div className="px-2 sm:px-4 py-3 sm:py-4 font-mono text-xs sm:text-sm leading-6 sm:leading-7 overflow-x-auto bg-neutral-900/50 rounded-lg">
                        <div className="relative text-neutral-300">
                          {getActiveLines().map((line, idx) => (
                            <div
                              key={idx}
                              className="grid grid-cols-[auto,1fr] gap-x-2 sm:gap-x-4 hover:bg-white/5 px-1 sm:px-2 py-0.5 rounded transition-colors duration-150"
                            >
                              <span className="text-neutral-500 select-none text-right pr-1 sm:pr-2 text-xs leading-6 sm:leading-7 min-w-[1.5rem]">
                                {idx + 1}
                              </span>
                              <span className="whitespace-pre text-brand-logo-green/80 font-medium break-all sm:break-normal">
                                {line}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </TabsContent>

                    <TabsContent
                      value="ruby"
                      className="m-0 max-h-[280px] sm:max-h-[320px] overflow-y-auto"
                    >
                      <div className="px-2 sm:px-4 py-3 sm:py-4 font-mono text-xs sm:text-sm leading-6 sm:leading-7 overflow-x-auto bg-neutral-900/50 rounded-lg">
                        <div className="relative text-neutral-300">
                          {getActiveLines().map((line, idx) => (
                            <div
                              key={idx}
                              className="grid grid-cols-[auto,1fr] gap-x-2 sm:gap-x-4 hover:bg-white/5 px-1 sm:px-2 py-0.5 rounded transition-colors duration-150"
                            >
                              <span className="text-neutral-500 select-none text-right pr-1 sm:pr-2 text-xs leading-6 sm:leading-7 min-w-[1.5rem]">
                                {idx + 1}
                              </span>
                              <span className="whitespace-pre text-brand-logo-green/80 font-medium break-all sm:break-normal">
                                {line}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </TabsContent>

                    <TabsContent
                      value="dotnet"
                      className="m-0 max-h-[280px] sm:max-h-[320px] overflow-y-auto"
                    >
                      <div className="px-2 sm:px-4 py-3 sm:py-4 font-mono text-xs sm:text-sm leading-6 sm:leading-7 overflow-x-auto bg-neutral-900/50 rounded-lg">
                        <div className="relative text-neutral-300">
                          {getActiveLines().map((line, idx) => (
                            <div
                              key={idx}
                              className="grid grid-cols-[auto,1fr] gap-x-2 sm:gap-x-4 hover:bg-white/5 px-1 sm:px-2 py-0.5 rounded transition-colors duration-150"
                            >
                              <span className="text-neutral-500 select-none text-right pr-1 sm:pr-2 text-xs leading-6 sm:leading-7 min-w-[1.5rem]">
                                {idx + 1}
                              </span>
                              <span className="whitespace-pre text-brand-logo-green/80 font-medium break-all sm:break-normal">
                                {line}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </TabsContent>

                    <TabsContent
                      value="swift"
                      className="m-0 max-h-[280px] sm:max-h-[320px] overflow-y-auto"
                    >
                      <div className="px-2 sm:px-4 py-3 sm:py-4 font-mono text-xs sm:text-sm leading-6 sm:leading-7 overflow-x-auto bg-neutral-900/50 rounded-lg">
                        <div className="relative text-neutral-300">
                          {getActiveLines().map((line, idx) => (
                            <div
                              key={idx}
                              className="grid grid-cols-[auto,1fr] gap-x-2 sm:gap-x-4 hover:bg-white/5 px-1 sm:px-2 py-0.5 rounded transition-colors duration-150"
                            >
                              <span className="text-neutral-500 select-none text-right pr-1 sm:pr-2 text-xs leading-6 sm:leading-7 min-w-[1.5rem]">
                                {idx + 1}
                              </span>
                              <span className="whitespace-pre text-brand-logo-green/80 font-medium break-all sm:break-normal">
                                {line}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </TabsContent>
                  </Tabs>
                </div>
              </div>
            </div>

            <div className="order-1 lg:order-1">
              <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-6 sm:mb-8 text-white">
                Technology That Speaks Your Language
              </h3>
              <ul className="space-y-4 sm:space-y-6">
                <li className="flex items-start gap-3 sm:gap-4">
                  <div className="p-1.5 sm:p-2 rounded-lg bg-brand-green/10 flex-shrink-0">
                    <Users className="h-5 w-5 sm:h-6 sm:w-6 text-brand-green" />
                  </div>
                  <div>
                    <p className="text-neutral-200 text-base sm:text-lg leading-relaxed">
                      <span className="font-semibold text-white">For All</span>{" "}
                      – Works for developers, startups, and enterprise teams.
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3 sm:gap-4">
                  <div className="p-1.5 sm:p-2 rounded-lg bg-brand-green/10 flex-shrink-0">
                    <Handshake className="h-5 w-5 sm:h-6 sm:w-6 text-brand-green" />
                  </div>
                  <div>
                    <p className="text-neutral-200 text-base sm:text-lg leading-relaxed">
                      <span className="font-semibold text-white">
                        Seamless Connections
                      </span>{" "}
                      – Integrate with popular platforms and frameworks.
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3 sm:gap-4">
                  <div className="p-1.5 sm:p-2 rounded-lg bg-brand-green/10 flex-shrink-0">
                    <TrendingUp className="h-5 w-5 sm:h-6 sm:w-6 text-brand-green" />
                  </div>
                  <div>
                    <p className="text-neutral-200 text-base sm:text-lg leading-relaxed">
                      <span className="font-semibold text-white">
                        Scale Without Limits
                      </span>{" "}
                      – Flexible APIs built to grow with your business.
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3 sm:gap-4">
                  <div className="p-1.5 sm:p-2 rounded-lg bg-brand-green/10 flex-shrink-0">
                    <Lightbulb className="h-5 w-5 sm:h-6 sm:w-6 text-brand-green" />
                  </div>
                  <div>
                    <p className="text-neutral-200 text-base sm:text-lg leading-relaxed">
                      <span className="font-semibold text-white">
                        Developer-First
                      </span>{" "}
                      – Clean APIs, modern standards, easy debugging.
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3 sm:gap-4">
                  <div className="p-1.5 sm:p-2 rounded-lg bg-brand-green/10 flex-shrink-0">
                    <BookOpen className="h-5 w-5 sm:h-6 sm:w-6 text-brand-green" />
                  </div>
                  <div>
                    <p className="text-neutral-200 text-base sm:text-lg leading-relaxed">
                      <span className="font-semibold text-white">
                        Clear Documentation
                      </span>{" "}
                      – Step-by-step guides so anyone can get started.
                    </p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* About Section - Editorial Style */}
      <section className="relative overflow-hidden" id="about">
        <div className="relative max-w-8xl pt-24 pb-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Asymmetrical Layout - 70/30 split */}
          <div className="grid lg:grid-cols-10 gap-16 items-center">
            {/* Dominant text area - 70% */}
            <div className="lg:col-span-7 space-y-12">
              {/* Main Headlines */}
              <div className="space-y-6">
                <h1 className="tracking-tight text-4xl md:text-5xl lg:text-6xl font-bold text-neutral-900 leading-tight">
                  We Don't Just Build{" "}
                  <span className="text-brand-green relative">
                    Software
                    <svg
                      className="absolute -bottom-2 left-0 w-full h-3 text-brand-green/30"
                      viewBox="0 0 200 12"
                      fill="currentColor"
                    >
                      <path d="M0,8 Q50,0 100,4 T200,6 L200,12 L0,12 Z" />
                    </svg>
                  </span>
                  , We Shape Digital{" "}
                  <span className="italic font-light">Futures</span>
                </h1>

                <p className="text-xl lg:text-2xl text-neutral-600 font-light leading-relaxed max-w-4xl">
                  Every line of code tells a story of{" "}
                  <span className="text-neutral-900 font-medium">
                    transformation
                  </span>
                </p>
              </div>

              {/* Mission Statement Callout */}
              <div className="relative">
                <div className="absolute -left-6 top-0 w-1 h-full bg-brand-logo-green rounded-full"></div>
                <div className="pl-8 py-8 bg-white/60 backdrop-blur-sm shadow-lg rounded-2xl border border-neutral-200 bg-white p-6 md:p-8">
                  <Quote className="h-8 w-8 text-brand-green mb-4" />
                  <p className="text-lg lg:text-xl text-neutral-800 font-medium leading-relaxed">
                    "We believe the best software feels invisible—powerful
                    enough to transform businesses, simple enough to empower
                    everyone who uses it."
                  </p>
                </div>
              </div>
            </div>

            {/* Supporting visual accent - 30% */}
            <div className="lg:col-span-3 relative">
              <div className="relative h-[400px]">
                <ClientOnly fallback={<div className="w-full h-full bg-gradient-to-br from-green-400/20 to-green-600/20 rounded-lg animate-pulse" />}>
                  <ParticleSlider color="#13d459" />
                </ClientOnly>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-brand-green mb-2 flex items-center justify-center">
                  {stat.number}
                </div>
                <div className="text-neutral-400">{stat.label}</div>
              </div>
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
                Designed to accelerate your business
              </h2>
              <p className="mt-6 text-lg md:text-xl text-neutral-300">
                Choose Nabu for solutions that work harder to convert and boost
                your bottom line.
              </p>
              <div className="mt-10 flex justify-center">
                <Link href="/contact">
                  <AnimatedButton
                    variant="noBorder"
                    // className="text-lg font-medium normal-case border-0 text-black"
                    onClick={() => (window.location.href = "/contact")}
                  >
                    <span className="flex items-center gap-2">
                      {" "}
                      Contact Us <ArrowRight className="h-4 w-4" />
                    </span>
                  </AnimatedButton>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;
