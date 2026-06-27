'use client'

import React, { useState } from "react";
import Link from "next/link";
import { Mail, Github, Linkedin, ArrowUpRight } from "lucide-react";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { useToast } from "./ui/use-toast";
import { AnimatedButton } from "./ui/animated-button";

const Footer: React.FC = () => {
  const { toast } = useToast();
  const [submitting, setSubmitting] = useState(false);


  const onSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    const form = e.target as HTMLFormElement;
    const email = (new FormData(form).get("email") as string) || "";

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      toast({
        title: "Invalid email",
        description: "Please enter a valid email address.",
        variant: "destructive"
      });
      return;
    }

    setSubmitting(true);

    try {
      const response = await fetch('/api/website-notification', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          type: 'NEWSLETTER_SUBSCRIPTION',
          email: email
        }),
      });

      const responseData = await response.json();

      if (!response.ok) {
        throw new Error(responseData.error || 'Failed to subscribe');
      }

      toast({
        title: "Subscribed",
        description: "Thanks! You'll receive occasional product updates.",
      });
      form.reset();
    } catch (error) {
      console.error("Newsletter error:", error);
      toast({
        title: "Subscription failed",
        description: "Please try again later.",
        variant: "destructive"
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <footer className="relative border-t border-neutral-200 bg-white overflow-hidden">
      {/* Subtle animated SVG dots/lines background */}
      <svg className="absolute inset-0 w-full h-full opacity-[0.16]" aria-hidden>
        <defs>
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <circle cx="1" cy="1" r="1" fill="currentColor" />
          </pattern>
          <linearGradient id="pulse" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0%" stopColor="#42D96B" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#42D96B" stopOpacity="0" />
          </linearGradient>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" className="text-brand-green/20" />
        <g>
          <circle r="120" cx="-60" cy="100" fill="none" stroke="url(#pulse)" strokeWidth="2">
            <animate attributeName="r" from="80" to="160" dur="8s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="0.4;0;0.4" dur="8s" repeatCount="indefinite" />
          </circle>
          <circle r="160" cx="100%" cy="80" fill="none" stroke="url(#pulse)" strokeWidth="2">
            <animate attributeName="r" from="100" to="200" dur="10s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="0.4;0;0.4" dur="10s" repeatCount="indefinite" />
          </circle>
        </g>
        {/* slow moving lines */}
        <g opacity="0.25">
          <g>
            <line x1="-200" y1="40" x2="2000" y2="40" stroke="#42D96B" strokeWidth="1" strokeOpacity="0.4" />
            <line x1="-400" y1="120" x2="2000" y2="120" stroke="#42D96B" strokeWidth="1" strokeOpacity="0.3" />
            <line x1="-300" y1="200" x2="2000" y2="200" stroke="#42D96B" strokeWidth="1" strokeOpacity="0.25" />
            <animateTransform attributeName="transform" type="translate" from="0 0" to="120 0" dur="14s" repeatCount="indefinite" />
          </g>
        </g>
      </svg>
      <div className="relative z-[1] max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center">
              <img
                src="/logo/Light_BG.png"
                alt="Nabu"
                className="h-10 w-10 rounded-lg mr-3"
              />
              <span className="text-lg font-semibold">Nabu</span>
            </div>
            {/* <p className="mt-3 text-sm text-neutral-600">
              Building reliable fintech and software products.
            </p> */}
            <div className="mt-4 space-y-2 text-sm text-neutral-600">
              <div className="flex flex-col space-y-1">
                {/* <span className="font-medium text-neutral-900">Address:</span> */}
                <span>725, 7th Floor, SRS Tower</span>
                <span>Sector-31, Faridabad, Haryana - 121003</span>
              </div>
              <div className="flex flex-col space-y-1">
                {/* <span className="font-medium text-neutral-900">Phone:</span> */}
                <a href="tel:+919560012319" className="hover:text-neutral-900">
                  +91 9560012319
                </a>
              </div>
              <div className="flex flex-col space-y-1">
                {/* <span className="font-medium text-neutral-900">Email:</span> */}
                <a href="mailto:care@nabu.co.in" className="hover:text-neutral-900">
                  care@nabu.co.in
                </a>
              </div>
            </div>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-neutral-900">Services</h3>
            <ul className="mt-3 space-y-2 text-sm text-neutral-700">
              <li>
                <Link
                  href="/services/verification-suite"
                  className="hover:text-neutral-900"
                >
                  Verification Suite
                </Link>
              </li>
              <li>
                <Link
                  href="/services/e-vouchers"
                  className="hover:text-neutral-900"
                >
                  E-Vouchers
                </Link>
              </li>
              <li>
                <Link
                  href="/services/payout-service"
                  className="hover:text-neutral-900"
                >
                  Disbursement Service
                </Link>
              </li>
              <li>
                <Link
                  href="/services/bbps-software"
                  className="hover:text-neutral-900"
                >
                  Distribution Software
                </Link>
              </li>
            </ul>
          </div>
          {/* <div>
            <h3 className="text-sm font-semibold text-neutral-900"></h3>
            <ul className="mt-3 space-y-2 text-sm text-neutral-700">

              <li>
                <Link
                  href="/services/booking-software"
                  className="hover:text-neutral-900"
                >
                  Booking Software
                </Link>
              </li>
              <li>
                <Link
                  href="/services/smart-billing-engine"
                  className="hover:text-neutral-900"
                >
                  Smart Billing Engine
                </Link>
              </li>
              <li>
                <Link
                  href="/services/collection-service"
                  className="hover:text-neutral-900"
                >
                  Collection Service
                </Link>
              </li>
              <li>
                <Link
                  href="/services/software"
                  className="hover:text-neutral-900"
                >
                  Software Development
                </Link>
              </li>
            </ul>
          </div> */}
          <div>
            <h3 className="text-sm font-semibold text-neutral-900">Products</h3>
            <ul className="mt-3 space-y-2 text-sm text-neutral-700">
              <li>
                <Link
                  href="/shop/e-vouchers/"
                  className="hover:text-neutral-900"
                >
                  E-Vouchers
                </Link>
              </li>
              <li>
                <Link
                  href="/shop/distributions/"
                  className="hover:text-neutral-900"
                >
                  Distributions
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-neutral-900">
              Stay in the loop
            </h3>
            <p className="mt-3 text-sm text-neutral-600">
              Product updates and occasional tips. No spam.
            </p>
            <form onSubmit={onSubscribe} className="mt-3 flex gap-2">
              <Input
                name="email"
                type="email"
                placeholder="you@example.com"
                className="rounded-lg"
              />
              <AnimatedButton
                variant="brand"
                disabled={submitting}
                className="rounded-lg text-sm font-medium flex-nowrap whitespace-nowrap w-20"
                type="submit"
              >
                {submitting ? "Joining…" : "Join"}
              </AnimatedButton>
            </form>
            {/* <div className="mt-4 flex items-center gap-4 text-neutral-700">
              <a href="https://github.com/nabu-tech" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:text-neutral-900 text-sm">
                <Github className="h-4 w-4" /> GitHub
              </a>
              <a href="https://www.linkedin.com/company/nabu-tech" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:text-neutral-900 text-sm">
                <Linkedin className="h-4 w-4" /> LinkedIn
              </a>
              <a href="/contact" className="inline-flex items-center gap-1 hover:text-neutral-900 text-sm">
                <Mail className="h-4 w-4" /> Contact <ArrowUpRight className="h-3 w-3" />
              </a>
            </div> */}
          </div>
        </div>
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500">
          <p>© {new Date().getFullYear()} Nabu Technologies Pvt. Ltd. All rights reserved.</p>
          <div className="flex items-center gap-3">
            <Link href="/terms-and-conditions" className="hover:text-neutral-700">
              Terms & Conditions
            </Link>
            <span>•</span>
            <Link href="/privacy-policy" className="hover:text-neutral-700">
              Privacy Policy
            </Link>
            <span>•</span>
            <Link href="/chargeback-policy" className="hover:text-neutral-700">
              Chargeback Policy
            </Link>
            <span>•</span>
            <Link href="/refund-policy" className="hover:text-neutral-700">
              Refund Policy
            </Link>
            <span>•</span>
            <Link href="/grievance-policy" className="hover:text-neutral-700">
              Grievance Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
