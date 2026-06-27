"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { ChevronDown, Menu, X, User, Mail, Hotel, Store } from "lucide-react";
import { AnimatedButton } from "./ui/animated-button";
import Lottie from "lottie-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "./ui/dropdown-menu";

// Defer heavy JSON imports until needed, with a simple cache
const lottieDataCache = new Map<string, any>();
const lottieLoadPromises = new Map<string, Promise<any>>();

const loadLottie = async (name: string) => {
  switch (name) {
    case "fingerprint":
      return (await import("../lottie/fingerprint.json")) as any;
    case "bbps":
      return (await import("../lottie/bbps.json")) as any;
    case "location":
      return (await import("../lottie/location.json")) as any;
    case "user":
      return (await import("../lottie/user.json")) as any;
    case "payout":
      return (await import("../lottie/payout.json")) as any;
    case "software":
      return (await import("../lottie/software.json")) as any;
    case "collection":
      return (await import("../lottie/collection.json")) as any;
    case "voucher":
      return (await import("../lottie/voucher.json")) as any;
    case "envelope":
      return (await import("../lottie/envelope.json")) as any;
    case "wheel":
      return (await import("../lottie/wheel.json")) as any;
      
    default:
      return null as any;
  }
};

const getLottieData = (name: string): Promise<any> => {
  if (lottieDataCache.has(name)) {
    return Promise.resolve(lottieDataCache.get(name));
  }
  if (lottieLoadPromises.has(name)) {
    return lottieLoadPromises.get(name)!;
  }
  const promise = loadLottie(name).then((mod) => {
    const data = (mod as any)?.default ?? mod;
    lottieDataCache.set(name, data);
    return data;
  });
  lottieLoadPromises.set(name, promise);
  return promise;
};

// Controlled Lottie component that plays once on hover
const HoverLottie = ({
  animationKey,
  style,
  isHovered = false,
}: {
  animationKey: string;
  style: React.CSSProperties;
  isHovered?: boolean;
}) => {
  const [hasPlayed, setHasPlayed] = useState(false);
  const [animationData, setAnimationData] = useState<any | null>(null);
  const lottieRef = useRef<any>(null);

  // Start loading JSON as soon as the item is mounted
  useEffect(() => {
    let isMounted = true;
    getLottieData(animationKey).then((data) => {
      if (!isMounted) return;
      setAnimationData(data);
    });
    return () => {
      isMounted = false;
    };
  }, [animationKey]);

  useEffect(() => {
    if (isHovered && !hasPlayed) {
      setHasPlayed(true);
      const t = setTimeout(() => setHasPlayed(false), 2000);
      if (lottieRef.current) lottieRef.current.goToAndPlay(0, true);
      return () => clearTimeout(t);
    }
  }, [isHovered, hasPlayed]);

  if (!animationData) {
    return (
      <div
        style={{
          ...style,
          borderRadius: 9999,
          backgroundColor: "#f3f4f6",
          border: "1px solid #e5e7eb",
        }}
      />
    );
  }
  
  return (
    <Lottie
      lottieRef={lottieRef}
      animationData={animationData}
      style={style}
      loop={false}
      autoplay={false}
    />
  );
};

const Navigation = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isDropdownVisible, setIsDropdownVisible] = useState(false);
  const [isClickMode, setIsClickMode] = useState(false);
  const [dropdownContent, setDropdownContent] = useState<
    "services" | "products"
  >("services");
  const [hoveredProductItem, setHoveredProductItem] = useState<string | null>(
    null,
  );
  const router = useRouter();
  const pathname = usePathname();
  const dropdownRef = useRef<HTMLDivElement>(null);
  const hoverTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const isActive = (path: string) => pathname === path;

  // Handle dropdown animation
  useEffect(() => {
    if (isDropdownOpen) {
      setIsDropdownVisible(true);
    } else {
      const timer = setTimeout(() => {
        setIsDropdownVisible(false);
      }, 300); // Match transition duration
      return () => clearTimeout(timer);
    }
  }, [isDropdownOpen]);

  // Handle click outside to close dropdown
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsDropdownOpen(false);
        setIsClickMode(false);
      }
    };

    if (isDropdownOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isDropdownOpen]);

  // Reset click mode after a delay when dropdown closes
  useEffect(() => {
    if (!isDropdownOpen && isClickMode) {
      const timer = setTimeout(() => {
        setIsClickMode(false);
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [isDropdownOpen, isClickMode]);

  // Cleanup timeout on unmount
  useEffect(() => {
    return () => {
      if (hoverTimeoutRef.current) {
        clearTimeout(hoverTimeoutRef.current);
      }
    };
  }, []);

  // Handlers for dropdown interactions
  const handleServicesHover = () => {
    // Only respond to hover if not in click mode
    if (!isClickMode) {
      if (hoverTimeoutRef.current) {
        clearTimeout(hoverTimeoutRef.current);
        hoverTimeoutRef.current = null;
      }
      setDropdownContent("services");
      setIsDropdownOpen(true);
    } else if (isDropdownOpen) {
      // If dropdown is already open in click mode, just change content
      setDropdownContent("services");
    }
  };

  const handleProductsHover = () => {
    // Only respond to hover if not in click mode
    if (!isClickMode) {
      if (hoverTimeoutRef.current) {
        clearTimeout(hoverTimeoutRef.current);
        hoverTimeoutRef.current = null;
      }
      setDropdownContent("products");
      setIsDropdownOpen(true);
    } else if (isDropdownOpen) {
      // If dropdown is already open in click mode, just change content
      setDropdownContent("products");
    }
  };

  const handleServicesClick = () => {
    setIsClickMode(true);
    if (isDropdownOpen && dropdownContent === "services") {
      setIsDropdownOpen(false);
    } else {
      setDropdownContent("services");
      setIsDropdownOpen(true);
    }
    // Clear any pending hover timeouts
    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current);
      hoverTimeoutRef.current = null;
    }
  };

  const handleProductsClick = () => {
    setIsClickMode(true);
    if (isDropdownOpen && dropdownContent === "products") {
      setIsDropdownOpen(false);
    } else {
      setDropdownContent("products");
      setIsDropdownOpen(true);
    }
    // Clear any pending hover timeouts
    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current);
      hoverTimeoutRef.current = null;
    }
  };

  const handleDropdownMouseLeave = () => {
    // Only respond to hover if not in click mode
    if (!isClickMode) {
      // Add a small delay to prevent flickering when moving between elements
      hoverTimeoutRef.current = setTimeout(() => {
        setIsDropdownOpen(false);
      }, 100);
    }
  };

  const navigationItems = [
    { name: "Home", href: "/#hero" },
    { name: "About", href: "/#about" },
    // {name: "EVouchers", href: "/services/e-vouchers"},
    // {name: "Distribution", href: "/services/bbps-software"},
    // { name: "services", href: "/services" },
  ];

  const scrollToSection = (sectionId: string) => {
    // Use a small timeout to ensure any re-renders are complete
    setTimeout(() => {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    }, 50);
  };

  const handleNavClick = (href: string) => {
    if (href.startsWith("/#")) {
      const sectionId = href.substring(2); // Remove "/#" to get section id
      const currentPath = pathname;

      if (currentPath === "/") {
        // Already on homepage, just scroll directly
        console.log("Scrolling to section:", sectionId); // Debug log

        // Update URL first
        window.history.pushState(null, "", href);

        // Then scroll with a slight delay
        scrollToSection(sectionId);
      } else {
        // Navigate to homepage with hash
        router.push(href);
        // Scrolling will be handled by the Index component's useEffect
      }
    } else if (href.startsWith("#")) {
      // Handle regular anchor links with smooth scrolling (for same page)
      scrollToSection(href.substring(1));
    } else {
      // Handle regular navigation
      router.push(href);
    }
  };

  const servicesItems = [
    {
      name: "Verification Suite",
      animationKey: "user",
      iconStyle: { height: 35, width: 35 },
      href: "/services/verification-suite",
      description: "Verification suite for digital businesses.",
      column: 1,
    },
    {
      name: "E-Vouchers",
      animationKey: "voucher",
      iconStyle: { height: 35, width: 35 },
      href: "/services/e-vouchers",
      description:
        "Digital voucher management system for gifts, discounts, and rewards.",
      column: 1,
    },
    {
      name: "Disbursement Service",
      animationKey: "payout",
      iconStyle: { height: 35, width: 35 },
      href: "/services/payout-service",
      description:
        "Streamlined disbursements processing for businesses and individuals.",
      column: 1,
    },
    // Column 2 (Middle)
    {
      name: "Distribution Software",
      animationKey: "bbps",
      iconStyle: { height: 30, width: 30 },
      href: "/services/bbps-software",
      description: "Recharges, bill payments, and more for utility.",
      column: 2,
    },
    {
      name: "Booking Software",
      animationKey: "location",
      iconStyle: { height: 35, width: 35 },
      href: "/services/booking-software",
      description:
        "Comprehensive booking solutions for travel, events, and appointments.",
      column: 2,
    },
    {
      name: "Smart Billing Engine",
      animationKey: "wheel",
      iconStyle: { height: 35, width: 35 },
      href: "/services/smart-billing-engine",
      description:
        "Handle recurring charges with reliable, real-time automation that scales with your business.",
      column: 2,
    },
    {
      name: "Collection Service",
      animationKey: "collection",
      iconStyle: { height: 35, width: 35 },
      href: "/services/collection-service",
      description: "Efficient collection services for digital businesses.",
      column: 3,
    },
    // Column 3 (Right)
    {
      name: "Software Development",
      animationKey: "software",
      iconStyle: { height: 35, width: 35 },
      href: "/services/software",
      description: "Custom software development for digital businesses.",
      column: 3,
    },
  ];

  const getColumnItems = (columnNumber: number) => {
    return servicesItems.filter((item) => item.column === columnNumber);
  };


  const LoginDropdown = (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <AnimatedButton variant="brand" className="text-sm font-medium normal-case">
          <span className="flex items-center gap-1">Login <ChevronDown size={18} /></span>
        </AnimatedButton>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuItem asChild>
          <Link className="cursor-pointer" href={`${process.env.NEXT_PUBLIC_MERCHANT_LOGIN_URL}`} target="_blank" rel="noopener noreferrer"><Hotel className="h-4 w-4 mr-2" /> Merchant Login</Link>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild>
          <Link className="cursor-pointer" href={`${process.env.NEXT_PUBLIC_RETAILER_LOGIN_URL}`} target="_blank" rel="noopener noreferrer"><Store className="h-4 w-4 mr-2" /> Retailer Login</Link>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );


  return (
    <nav className="sticky top-0 z-50 bg-white backdrop-blur-sm border-b border-neutral-200">
      {/* Unified Dropdown Content */}
      <div
        className={`absolute left-0 right-0 top-16 w-screen h-screen bg-black/20 z-20 transition-all duration-500 ease-out overflow-hidden ${isDropdownOpen ? "mt-0 max-h-[1000px]" : " max-h-0"
          }`}
      >
        <div
          className="bg-white rounded-b-2xl transition-all duration-500 ease-in-out"
          onMouseLeave={handleDropdownMouseLeave}
        >
          {isDropdownVisible && (
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="py-6">
                {dropdownContent === "services" ? (
                  // Services Content
                  <div className="grid grid-cols-3 gap-6">
                    {/* Column 1 */}
                    <div className="space-y-4">
                      {getColumnItems(1).map((item) => (
                        <Link
                          key={item.name}
                          href={item.href}
                          className="flex items-start p-3 rounded-lg hover:bg-gray-50 transition-all duration-200 group"
                          onMouseEnter={() => setHoveredProductItem(item.name)}
                          onMouseLeave={() => setHoveredProductItem(null)}
                        >
                          <div className="flex-shrink-0 mr-2">
                            <HoverLottie
                              animationKey={item.animationKey}
                              style={item.iconStyle}
                              isHovered={hoveredProductItem === item.name}
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <span className="block font-semibold text-gray-900 group-hover:text-brand-green transition-colors text-sm leading-tight">
                              {item.name}
                            </span>
                            <span className="block text-xs text-gray-500 mt-1 leading-relaxed line-clamp-2">
                              {item.description}
                            </span>
                          </div>
                        </Link>
                      ))}
                    </div>

                    {/* Column 2 */}
                    <div className="space-y-4">
                      {getColumnItems(2).map((item) => (
                        <Link
                          key={item.name}
                          href={item.href}
                          className="flex items-start p-3 rounded-lg hover:bg-gray-50 transition-all duration-200 group"
                          onMouseEnter={() => setHoveredProductItem(item.name)}
                          onMouseLeave={() => setHoveredProductItem(null)}
                        >
                          <div className="flex-shrink-0 mr-2">
                            <HoverLottie
                              animationKey={item.animationKey}
                              style={item.iconStyle}
                              isHovered={hoveredProductItem === item.name}
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <span className="block font-semibold text-gray-900 group-hover:text-brand-green transition-colors text-sm leading-tight">
                              {item.name}
                            </span>
                            <span className="block text-xs text-gray-500 mt-1 leading-relaxed line-clamp-2">
                              {item.description}
                            </span>
                          </div>
                        </Link>
                      ))}
                    </div>

                    {/* Column 3 */}
                    <div className="space-y-4">
                      {getColumnItems(3).map((item) => (
                        <Link
                          key={item.name}
                          href={item.href}
                          className="flex items-start p-3 rounded-lg hover:bg-gray-50 transition-all duration-200 group"
                          onMouseEnter={() => setHoveredProductItem(item.name)}
                          onMouseLeave={() => setHoveredProductItem(null)}
                        >
                          <div className="flex-shrink-0 mr-2">
                            <HoverLottie
                              animationKey={item.animationKey}
                              style={item.iconStyle}
                              isHovered={hoveredProductItem === item.name}
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <span className="block font-semibold text-gray-900 group-hover:text-brand-green transition-colors text-sm leading-tight">
                              {item.name}
                            </span>
                            <span className="block text-xs text-gray-500 mt-1 leading-relaxed line-clamp-2">
                              {item.description}
                            </span>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                ) : (
                  // Products Mega Dropdown Content
                  <div className="flex flex-1 items-center justify-center gap-4">
                    <Link
                      href="/shop/e-vouchers"
                      className="flex items-start p-4 rounded-lg transition-all duration-200 group bg-brand-logo-green flex-1 text-black"
                      onMouseEnter={() => setHoveredProductItem("e-vouchers")}
                      onMouseLeave={() => setHoveredProductItem(null)}
                    >
                      <div className="flex-shrink-0 mr-4">
                        <div className="w-12 h-12 rounded-lg flex items-center justify-center bg-white transition-colors">
                          <HoverLottie
                            animationKey="voucher"
                            style={{ height: 32, width: 32 }}
                            isHovered={hoveredProductItem === "e-vouchers"}
                          />
                        </div>
                      </div>
                      <div className="flex-1 text-black">
                        <h3 className="font-semibold transition-colors text-base mb-1">
                          E-Vouchers
                        </h3>
                        <p className="text-sm leading-relaxed">
                          Digital Gift Cards Shop.
                        </p>
                      </div>
                    </Link>

                    <Link
                      href="/shop/distributions"
                      className="flex items-start p-4 rounded-lg transition-all duration-200 group bg-brand-logo-green flex-1"
                      onMouseEnter={() =>
                        setHoveredProductItem("distributions")
                      }
                      onMouseLeave={() => setHoveredProductItem(null)}
                    >
                      <div className="flex-shrink-0 mr-4">
                        <div className="w-12 h-12 rounded-lg flex items-center justify-center bg-white transition-colors">
                          <HoverLottie
                            animationKey="bbps"
                            style={{ height: 32, width: 32 }}
                            isHovered={hoveredProductItem === "distributions"}
                          />
                        </div>
                      </div>
                      <div className="flex-1 text-black">
                        <h3 className="font-semibold transition-colors text-base mb-1">
                          Distributions
                        </h3>
                        <p className="text-sm leading-relaxed">
                          Recharges, bill payments, and utility destination.
                        </p>
                      </div>
                    </Link>

                    <Link
                      href="/shop/verifications"
                      className="flex items-start p-4 rounded-lg transition-all duration-200 group bg-brand-logo-green flex-1 text-black"
                      onMouseEnter={() => setHoveredProductItem("verifications")}
                      onMouseLeave={() => setHoveredProductItem(null)}
                    >
                      <div className="flex-shrink-0 mr-4">
                        <div className="w-12 h-12 rounded-lg flex items-center justify-center bg-white transition-colors">
                          <HoverLottie
                            animationKey="fingerprint"
                            style={{ height: 32, width: 32 }}
                            isHovered={hoveredProductItem === "verifications"}
                          />
                        </div>
                      </div>
                      <div className="flex-1 text-black">
                        <h3 className="font-semibold transition-colors text-base mb-1">
                          Verifications
                        </h3>
                        <p className="text-sm leading-relaxed">
                            Aadhaar, PAN, and other verification services in one place.
                        </p>
                      </div>
                    </Link>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <img
              src="/logo/Light_BG.png"
              alt="Nabu Logo"
              className="h-10 w-10 mr-3 rounded-lg"
            />
            <span className="text-xl font-bold text-neutral-900">Nabu</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            <button
              key={"home"}
              onClick={() => handleNavClick("/#hero")}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${isActive("/#hero")
                ? "text-brand-green bg-brand-light-green"
                : "text-neutral-600 hover:text-neutral-900 hover:bg-neutral-100"
                }`}
            >
              Home
            </button>
            <button
              key={"about"}
              onClick={() => handleNavClick("/#about")}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${isActive("/#about")
                ? "text-brand-green bg-brand-light-green"
                : "text-neutral-600 hover:text-neutral-900 hover:bg-neutral-100"
                }`}
            >
              About
            </button>

            {/* Unified Dropdown Navigation */}
            <div ref={dropdownRef} className="flex items-center">
              {/* Services Button */}
              <button
                onClick={handleServicesClick}
                onMouseEnter={handleServicesHover}
                onMouseLeave={handleServicesHover}
                className={`flex items-center px-3 py-2 rounded-lg text-sm font-medium transition-colors ${isDropdownOpen && dropdownContent === "services"
                  ? "text-neutral-900 bg-neutral-100"
                  : "text-neutral-600 hover:text-neutral-900 hover:bg-neutral-100"
                  }`}
              >
                Services
                <ChevronDown
                  className={`ml-1 h-4 w-4 transition-transform ${isDropdownOpen && dropdownContent === "services"
                    ? "rotate-180"
                    : ""
                    }`}
                />
              </button>

              {/* Products Button */}
              <button
                onClick={handleProductsClick}
                onMouseEnter={handleProductsHover}
                className={`flex items-center px-3 py-2 rounded-lg text-sm font-medium transition-colors ${isDropdownOpen && dropdownContent === "products"
                  ? "text-neutral-900 bg-neutral-100"
                  : "text-neutral-600 hover:text-neutral-900 hover:bg-neutral-100"
                  }`}
              >
                Products
                <ChevronDown
                  className={`ml-1 h-4 w-4 transition-transform ${isDropdownOpen && dropdownContent === "products"
                    ? "rotate-180"
                    : ""
                    }`}
                />
              </button>
            </div>
            {/* <Link
              to="/shop"
              className="flex items-center px-3 py-2 text-sm font-medium text-neutral-600 hover:text-neutral-900 transition-colors"
            >
              Shop
              <Ticket className="h-4 w-4 ml-2" />
            </Link> */}
          </div>

          {/* Contact & Login */}
          <div className="hidden md:flex items-center space-x-4">
            <Link
              href="/contact"
              className="flex items-center px-3 py-2 text-sm font-medium text-neutral-600 hover:text-neutral-900 transition-colors"
            >
              Contact Us
              <Mail className="h-4 w-4 ml-2" />
            </Link>
            {/* <AnimatedButton
              variant="brand"
              className="text-sm font-medium normal-case"
              onClick={() =>
                window.open(
                  `${process.env.NEXT_PUBLIC_DASHBOARD_URL}`,
                  "_blank",
                )
              }
            >
              <span className="flex items-center gap-2">
                {" "}
                Login <User className="h-4 w-4" />
              </span>
            </AnimatedButton> */}
            {/* <AnimatedButton
              variant="brand"
              className="text-sm font-medium normal-case"
              onClick={() =>
                window.open(
                  `${process.env.NEXT_PUBLIC_DASHBOARD_URL}`,
                  "_blank",
                )
              }
            >
              <span className="flex items-center gap-2">
                {" "}
                Login <User className="h-4 w-4" />
              </span>
            </AnimatedButton> */}

            {/* Login Dropdown button */}
            {LoginDropdown}
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center space-x-2 md:hidden">
            {/* <AnimatedButton
              variant="brand"
              className="text-sm font-medium normal-case "
              onClick={() =>
                window.open(
                  `${process.env.NEXT_PUBLIC_DASHBOARD_URL}`,
                  "_blank",
                )
              }
            >
              <span className="flex items-center gap-2">
                {" "}
                Login <User className="h-4 w-4" />
              </span>
            </AnimatedButton> */}

            {/* Login Dropdown button */}
            {LoginDropdown}


            <button
              className="md:hidden p-2 rounded-lg text-neutral-600 hover:text-neutral-900 hover:bg-neutral-100"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        // <div className="md:hidden bg-black/20 fixed top-0 left-0 w-full h-full py-4">
        <div className="md:hidden border-t border-neutral-200 py-4 max-h-[100vh] overflow-auto bg-white">
          <div className="space-y-2">
            {navigationItems.map((item) =>
              item.href.startsWith("#") || item.href.startsWith("/#") ? (
                <button
                  key={item.name}
                  onClick={() => {
                    handleNavClick(item.href);
                    setIsMobileMenuOpen(false);
                  }}
                  className={`block w-full text-left px-3 pb-2 rounded-lg text-sm font-medium transition-colors ${isActive(item.href)
                    ? "text-brand-green bg-brand-light-green"
                    : "text-neutral-600 hover:text-neutral-900 hover:bg-neutral-100"
                    }`}
                >
                  {item.name}
                </button>
              ) : (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`block px-3 py-2 rounded-lg text-sm font-medium transition-colors ${isActive(item.href)
                    ? "text-brand-green bg-brand-light-green"
                    : "text-neutral-600 hover:text-neutral-900 hover:bg-neutral-100"
                    }`}
                >
                  {item.name}
                </Link>
              ),
            )}

            {/* Mobile services Section */}
            <div className="space-y-2">
              <div className="px-3 pb-2 text-sm font-medium text-neutral-900">
                Services
              </div>
              {servicesItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center px-6 py-1 text-sm text-neutral-600 hover:text-neutral-900 hover:bg-neutral-100 rounded-lg transition-colors"
                  onMouseEnter={() => setHoveredProductItem(item.name)}
                  onMouseLeave={() => setHoveredProductItem(null)}
                >
                  <HoverLottie
                    animationKey={item.animationKey}
                    style={{ ...item.iconStyle, height: 28, width: 28 }}
                    isHovered={hoveredProductItem === item.name}
                  />
                  <div className="ml-3">
                    <div className="font-medium text-neutral-900">
                      {item.name}
                    </div>
                  </div>
                </Link>
              ))}
            </div>

            {/* Mobile Products Section */}
            <div className="space-y-2">
              <div className="px-3 py-2 text-sm font-medium text-neutral-900">
                Products
              </div>
              <Link
                href="/shop/e-vouchers"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center px-6 py-1 text-sm text-neutral-600 hover:text-neutral-900 hover:bg-neutral-100 rounded-lg transition-colors"
                onMouseEnter={() => setHoveredProductItem("e-vouchers-mobile")}
                onMouseLeave={() => setHoveredProductItem(null)}
              >
                <HoverLottie
                  animationKey="voucher"
                  style={{ height: 28, width: 28 }}
                  isHovered={hoveredProductItem === "e-vouchers-mobile"}
                />
                <div className="ml-3">
                  <div className="font-medium text-neutral-900">
                    E-Vouchers Shop
                  </div>
                </div>
              </Link>
              <Link
                href="/shop/distributions"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center px-6 py-1 text-sm text-neutral-600 hover:text-neutral-900 hover:bg-neutral-100 rounded-lg transition-colors"
                onMouseEnter={() =>
                  setHoveredProductItem("distributions-mobile")
                }
                onMouseLeave={() => setHoveredProductItem(null)}
              >
                <HoverLottie
                  animationKey="bbps"
                  style={{ height: 28, width: 28 }}
                  isHovered={hoveredProductItem === "distributions-mobile"}
                />
                <div className="ml-3">
                  <div className="font-medium text-neutral-900">
                    Distributions
                  </div>
                </div>
              </Link>
               <Link
                href="/shop/verifications"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center px-6 py-1 text-sm text-neutral-600 hover:text-neutral-900 hover:bg-neutral-100 rounded-lg transition-colors"
                onMouseEnter={() => setHoveredProductItem("e-verifications-mobile")}
                onMouseLeave={() => setHoveredProductItem(null)}
              >
                <HoverLottie
                  animationKey="verify"
                  style={{ height: 28, width: 28 }}
                  isHovered={hoveredProductItem === "e-verifications-mobile"}
                />
                <div className="ml-3">
                  <div className="font-medium text-neutral-900">
                    E-Verification Shop
                  </div>
                </div>
              </Link>
            </div>

            <div className="border-t border-neutral-200 pt-4 space-y-2 flex justify-between gap-2 items-center px-4">
              {/* <Link
                href={`${process.env.NEXT_PUBLIC_DASHBOARD_URL}`}
                target="_blank"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center px-3 py-2 text-sm flex-1 font-medium bg-brand-logo-green text-black hover:bg-brand-green/90 rounded-lg transition-colors"
              >
                <User className="h-4 w-4 mr-2" />
                Login
              </Link> */}


              {/* Login Dropdown button */}
              {LoginDropdown}


              <AnimatedButton
                variant="secondary"
                className="text-sm font-medium normal-case flex-1"
                onClick={() =>
                  window.open(
                    `${process.env.NEXT_PUBLIC_DASHBOARD_URL}`,
                    "_blank",
                  )
                }
              >
                <span className="flex items-center gap-2">
                  {" "}
                  Contact Us <Mail className="h-4 w-4" />
                </span>
              </AnimatedButton>
            </div>
          </div>
        </div>
        // </div>
      )}
    </nav>
  );
};

export default Navigation;
