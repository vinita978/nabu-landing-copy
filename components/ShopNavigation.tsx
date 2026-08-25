"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import ClientOnly from "./ClientOnly";
import { useVerificationCart } from "../contexts/VerificationCartContext";
import { useRouter, usePathname } from "next/navigation";
import {
  ChevronDown,
  Menu,
  X,
  User,
  Mail,
  ArrowRight,
  ShoppingBag,
  ShoppingCart,
  Ticket,
  ArrowLeft,
  CircleArrowLeft,
  PanelLeft,
  PanelLeftClose,
  Handbag,
} from "lucide-react";
import { useCart } from "../contexts/CartContext";
import { Button } from "./ui/button";
import { AnimatedButton } from "./ui/animated-button";
import Lottie from "lottie-react";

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

const ShopNavigation = () => {
  const { state } = useCart();
  const { cartItems: verificationCartItems } = useVerificationCart();
  const pathname = usePathname();
  const isVerificationPage = pathname?.includes("/verifications");
  const bagCount = isVerificationPage
    ? verificationCartItems.length
    : (state?.totalItems || 0);
  const isEvoucherPage = pathname?.includes("/e-vouchers");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProductsDropdownOpen, setIsProductsDropdownOpen] = useState(false);
  const [isCompanyDropdownOpen, setIsCompanyDropdownOpen] = useState(false);
  const [isDropdownVisible, setIsDropdownVisible] = useState(false);
  const [isCompanyDropdownVisible, setIsCompanyDropdownVisible] =
    useState(false);
  const [isClickMode, setIsClickMode] = useState(false);
  const [isCompanyClickMode, setIsCompanyClickMode] = useState(false);
  const [hoveredProductItem, setHoveredProductItem] = useState<string | null>(
    null,
  );
  const [hoveredCompanyItem, setHoveredCompanyItem] = useState<string | null>(
    null,
  );
  const router = useRouter();
  // const pathname = usePathname();
  const dropdownRef = useRef<HTMLDivElement>(null);
  const companyDropdownRef = useRef<HTMLDivElement>(null);
  const hoverTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const companyHoverTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const isActive = (path: string) => pathname === path;

  // Handle dropdown animation
  useEffect(() => {
    if (isProductsDropdownOpen) {
      setIsDropdownVisible(true);
      // Prefetch lottie data for items shown in the dropdown
      // productsItems.forEach((item) => {
      //   getLottieData(item.animationKey);
      // });
    } else {
      const timer = setTimeout(() => {
        setIsDropdownVisible(false);
      }, 300); // Match transition duration
      return () => clearTimeout(timer);
    }
  }, [isProductsDropdownOpen]);

  // Handle company dropdown animation
  useEffect(() => {
    if (isCompanyDropdownOpen) {
      setIsCompanyDropdownVisible(true);
      // Prefetch lottie data for items shown in the dropdown
      // companyItems.forEach((item) => {
      //   getLottieData(item.animationKey);
      // });
    } else {
      const timer = setTimeout(() => {
        setIsCompanyDropdownVisible(false);
      }, 300); // Match transition duration
      return () => clearTimeout(timer);
    }
  }, [isCompanyDropdownOpen]);

  // Handle click outside to close dropdown
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsProductsDropdownOpen(false);
        setIsClickMode(false);
      }
      if (
        companyDropdownRef.current &&
        !companyDropdownRef.current.contains(event.target as Node)
      ) {
        setIsCompanyDropdownOpen(false);
        setIsCompanyClickMode(false);
      }
    };

    if (isProductsDropdownOpen || isCompanyDropdownOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isProductsDropdownOpen, isCompanyDropdownOpen]);

  // Reset click mode after a delay when dropdown closes
  useEffect(() => {
    if (!isProductsDropdownOpen && isClickMode) {
      const timer = setTimeout(() => {
        setIsClickMode(false);
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [isProductsDropdownOpen, isClickMode]);

  // Reset company click mode after a delay when dropdown closes
  useEffect(() => {
    if (!isCompanyDropdownOpen && isCompanyClickMode) {
      const timer = setTimeout(() => {
        setIsCompanyClickMode(false);
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [isCompanyDropdownOpen, isCompanyClickMode]);

  // Cleanup timeout on unmount
  useEffect(() => {
    return () => {
      if (hoverTimeoutRef.current) {
        clearTimeout(hoverTimeoutRef.current);
      }
      if (companyHoverTimeoutRef.current) {
        clearTimeout(companyHoverTimeoutRef.current);
      }
    };
  }, []);

  // Handlers for dropdown interactions
  const handleDropdownToggle = () => {
    setIsClickMode(true);
    setIsProductsDropdownOpen(!isProductsDropdownOpen);
    // Close company dropdown if it's open
    if (isCompanyDropdownOpen) {
      setIsCompanyDropdownOpen(false);
      setIsCompanyClickMode(false);
    }
    // Clear any pending hover timeouts
    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current);
      hoverTimeoutRef.current = null;
    }
  };

  const handleDropdownMouseEnter = () => {
    // Only respond to hover if not in click mode
    if (!isClickMode) {
      // Close company dropdown if it's open
      if (isCompanyDropdownOpen) {
        setIsCompanyDropdownOpen(false);
        setIsCompanyClickMode(false);
      }
      if (hoverTimeoutRef.current) {
        clearTimeout(hoverTimeoutRef.current);
        hoverTimeoutRef.current = null;
      }
      setIsProductsDropdownOpen(true);
    }
  };

  const handleDropdownMouseLeave = () => {
    // Only respond to hover if not in click mode
    if (!isClickMode) {
      // Add a small delay to prevent flickering when moving between elements
      hoverTimeoutRef.current = setTimeout(() => {
        setIsProductsDropdownOpen(false);
      }, 100);
    }
  };

  // Company dropdown handlers
  const handleCompanyDropdownToggle = () => {
    setIsCompanyClickMode(true);
    setIsCompanyDropdownOpen(!isCompanyDropdownOpen);
    // Close products dropdown if it's open
    if (isProductsDropdownOpen) {
      setIsProductsDropdownOpen(false);
      setIsClickMode(false);
    }
    // Clear any pending hover timeouts
    if (companyHoverTimeoutRef.current) {
      clearTimeout(companyHoverTimeoutRef.current);
      companyHoverTimeoutRef.current = null;
    }
  };

  const handleCompanyDropdownMouseEnter = () => {
    // Only respond to hover if not in click mode
    if (!isCompanyClickMode) {
      // Close products dropdown if it's open
      if (isProductsDropdownOpen) {
        setIsProductsDropdownOpen(false);
        setIsClickMode(false);
      }
      if (companyHoverTimeoutRef.current) {
        clearTimeout(companyHoverTimeoutRef.current);
        companyHoverTimeoutRef.current = null;
      }
      setIsCompanyDropdownOpen(true);
    }
  };

  const handleCompanyDropdownMouseLeave = () => {
    // Only respond to hover if not in click mode
    if (!isCompanyClickMode) {
      // Add a small delay to prevent flickering when moving between elements
      companyHoverTimeoutRef.current = setTimeout(() => {
        setIsCompanyDropdownOpen(false);
      }, 100);
    }
  };

  const navigationItems: { name: string; href: string }[] = [
    // { name: "Home", href: "/#hero" },
    // { name: "About", href: "/#about" },
    // {name: "EVouchers", href: "/products/e-vouchers"},
    // {name: "Distribution", href: "/products/bbps-software"},
    // { name: "Products", href: "/products" },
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

  const productsItems = [
    {
      name: "Verification Suite",
      animationKey: "user",
      iconStyle: { height: 35, width: 35 },
      href: "/products/verification-suite",
      description: "Verification suite for digital businesses.",
      column: 1,
    },
    {
      name: "E-Vouchers",
      animationKey: "voucher",
      iconStyle: { height: 35, width: 35 },
      href: "/products/e-vouchers",
      description:
        "Digital voucher management system for gifts, discounts, and rewards.",
      column: 1,
    },
    {
      name: "Disbursement Service",
      animationKey: "payout",
      iconStyle: { height: 35, width: 35 },
      href: "/products/payout-service",
      description:
        "Streamlined disbursements processing for businesses and individuals.",
      column: 1,
    },
    // Column 2 (Middle)
    {
      name: "Distribution Software",
      animationKey: "bbps",
      iconStyle: { height: 30, width: 30 },
      href: "/products/bbps-software",
      description: "Recharges, bill payments, and more for utility.",
      column: 2,
    },
    {
      name: "Booking Software",
      animationKey: "location",
      iconStyle: { height: 35, width: 35 },
      href: "/products/booking-software",
      description:
        "Comprehensive booking solutions for travel, events, and appointments.",
      column: 2,
    },
    {
      name: "Smart Billing Engine",
      animationKey: "wheel",
      iconStyle: { height: 35, width: 35 },
      href: "/products/smart-billing-engine",
      description:
        "Handle recurring charges with reliable, real-time automation that scales with your business.",
      column: 2,
    },
    {
      name: "Collection Service",
      animationKey: "collection",
      iconStyle: { height: 35, width: 35 },
      href: "/products/collection-service",
      description: "Efficient collection services for digital businesses.",
      column: 3,
    },
    // Column 3 (Right)
    {
      name: "Software Development",
      animationKey: "software",
      iconStyle: { height: 35, width: 35 },
      href: "/products/software",
      description: "Custom software development for digital businesses.",
      column: 3,
    },
  ];

  const getColumnItems = (columnNumber: number) => {
    return productsItems.filter((item) => item.column === columnNumber);
  };

  const bagLink = isVerificationPage ? "/shop/verifications/cart" : "/cart";

  return (
    <nav className="sticky top-0 z-50 bg-white backdrop-blur-sm border-b border-neutral-200">
      <div className=" mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/shop/e-vouchers" className="flex items-center">
            <img
              src="/logo/Light_BG.png"
              alt="Nabu Logo"
              className="h-8 w-8 md:h-10 md:w-10 mr-3 rounded-md md:rounded-lg"
            />
            <div className="flex flex-col items-center">
              <span className="text-lg md:text-xl font-bold text-neutral-900">Nabu</span>
              <span className="text-xs md:text-sm text-neutral-400 -mt-1 tracking-widest">
                Shop
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            {/* Cart & Back to Nabu */}
            <div className="hidden md:flex items-center space-x-4">
              <Link
                href="/check-order"
                className="flex items-center px-3 py-2 text-sm font-medium text-neutral-600 hover:text-neutral-900 transition-colors"
              >
                <Ticket className="h-4 w-4" />
                <span className="ml-2">Check Order</span>
              </Link>


              <Link
                // href="/payment/status"
                href="/login"
                className="flex items-center px-3 py-2 text-sm font-medium text-neutral-600 hover:text-neutral-900 transition-colors"
              >
                <CircleArrowLeft className="h-4 w-4" />
                <span className="ml-2">Login</span>
              </Link>

              <Link
                // href="/payment/status"
                href="/register"
                className="flex items-center px-3 py-2 text-sm font-medium text-neutral-600 hover:text-neutral-900 transition-colors"
              >
                <CircleArrowLeft className="h-4 w-4" />
                <span className="ml-2">Register</span>
              </Link>


              <Link
                href={bagLink}
                className="flex items-center px-3 py-2 text-sm font-medium text-neutral-600 hover:text-neutral-900 transition-colors relative bg-brand-logo-green rounded-lg"
              >
                <Handbag className="h-4 w-4" />
                <ClientOnly>
                  {bagCount > 0 && (
                    <span className="absolute -top-1 -right-1 bg-black/70 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-semibold">
                      {bagCount}
                    </span>
                  )}
                </ClientOnly>
                <span className="ml-2">Bag</span>
              </Link>
              <Link
                href="/"
                className="text-sm text-neutral-600 flex items-center gap-1 hover:text-neutral-900 transition-colors"
              >
                <PanelLeftClose className="h-4 w-4 inline-block" /> Back to Nabu
              </Link>
            </div>
          </div>
          {/* Mobile Menu */}
          <div className="md:hidden flex items-center justify-between">
            <div className=" flex items-center space-x-3">
              <Link
                href="/check-order"
                className="flex items-center px-3 py-2 text-sm font-medium text-neutral-600 hover:text-neutral-900 transition-colors"
              >
                <Ticket className="h-4 w-4" />
                <span className="ml-2">Check Order</span>
              </Link>
              {/* <Link
              href="/payment/status"
              className="flex items-center px-3 py-2 text-sm font-medium text-neutral-600 hover:text-neutral-900 transition-colors"
            >
              <CircleArrowLeft className="h-4 w-4" />
              <span className="ml-2">Payment Status</span>
            </Link> */}
              <Link
                href={bagLink}
                className="flex items-center px-3 py-2 text-sm font-medium text-neutral-600 hover:text-neutral-900 transition-colors relative bg-brand-logo-green rounded-lg"
              >
                <Handbag className="h-4 w-4" />
                <ClientOnly>
                  {bagCount > 0 && (
                    <span className="absolute -top-1 -right-1 bg-black/70 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-semibold">
                      {bagCount}
                    </span>
                  )}
                </ClientOnly>
                <span className="ml-2">Bag</span>
              </Link>
              <Link
                href="/"
                className="text-sm text-neutral-600 flex items-center gap-1 hover:text-neutral-900 transition-colors"
              >
                <PanelLeftClose className="h-4 w-4 inline-block" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </nav >
  );
};

export default ShopNavigation;
