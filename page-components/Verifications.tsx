"use client";

import React, { useEffect, useMemo, useState } from "react";
import ShopNavigation from "../components/ShopNavigation";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Badge } from "../components/ui/badge";
import { useVerificationCart } from "../contexts/VerificationCartContext";
import { useToast } from "../hooks/use-toast";


import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";


import {
  Search,
  ShoppingBag,
  ShoppingCart,
  Star,
  TrendingUp,
  Tag,
  Info,
} from "lucide-react";


type VerificationCategory = {
  title: string;
  services: VerificationService[];
};

type VerificationService = {
  id: string;
  name: string;
  desc: string;
  price: string;
  popular?: boolean;
};

const formatPercent = (basisPoints?: number): string => {
  if (!basisPoints && basisPoints !== 0) return "0";
  const percent = basisPoints / 100;
  return Number.isInteger(percent) ? String(percent) : percent.toFixed(1);
};

const rupee = (n: number | string) => {
  const num = typeof n === "string" ? Number(n) : n;
  if (Number.isNaN(num)) return String(n);
  return num.toLocaleString("en-IN");
};

const getBrandColors = () => ({
  bg: "from-gray-700 to-gray-800",
  accent: "bg-gray-100",
  text: "text-white",
});



const getCategoryIcon = (category: string) => {
  const cat = category.toLowerCase();
  if (cat.includes("food") || cat.includes("restaurant")) return ShoppingBag;
  return Tag;
};

// ==================== STATIC DATA (All your services) ====================
const verificationCategories: VerificationCategory[] = [
  {
    title: "Asset Verification",
    services: [
      { id: "aadhaar_demographic", name: "Aadhar Demographic", desc: "Verify name, DOB, gender & address", price: "12", popular: true },
      { id: "driving_license", name: "Driving License Verification", desc: "Instant validation of driving license details", price: "15" },
      { id: "offline_aadhaar_kyc", name: "Offline Aadhar KYC", desc: "Secure offline Aadhaar-based KYC", price: "18" },
      { id: "passport_verification", name: "Passport Verification", desc: "Complete passport data and authenticity check", price: "25" },
      { id: "rc_verification", name: "RC Verification", desc: "Vehicle Registration Certificate verification", price: "20" },
      { id: "uan_verification_plus", name: "UAN Verification Plus", desc: "Universal Account Number verification with details", price: "14" },
      { id: "vehicle_challan", name: "Vehicle Challan Lookup", desc: "Check pending traffic challans on any vehicle", price: "10" },
      { id: "voter_id", name: "Voter ID Verification", desc: "EPIC number and voter card validation", price: "16" },
    ]
  },
  {
    title: "Business Verification",
    services: [
      { id: "fssai", name: "FSSAI Verification", desc: "Food Safety and Standards Authority of India check", price: "22" },
      { id: "lei", name: "LEI Verification", desc: "Legal Entity Identifier validation", price: "30" },
      { id: "mca_match", name: "MCA Match", desc: "Ministry of Corporate Affairs company matching", price: "28" },
      { id: "udyam_msme", name: "Udyam / MSME Verification", desc: "MSME/Udyam registration verification", price: "19" },
    ]
  },
  {
    title: "Digital KYC",
    services: [
      { id: "digilocker", name: "DigiLocker", desc: "Access and verify documents through DigiLocker", price: "35" },
      { id: "face_liveliness", name: "Face Liveliness", desc: "Advanced facial biometric liveness detection", price: "45", popular: true },
    ]
  },
  {
    title: "Financial Verification",
    services: [
      { id: "bank_vpa", name: "Bank Account & VPA Verification", desc: "Verify bank account and UPI VPA details", price: "8" },
      { id: "credit_report", name: "Credit Report", desc: "Pull credit score and report summary", price: "50" },
      { id: "ifsc_lookup", name: "IFSC Lookup", desc: "Instant IFSC code and bank branch details", price: "5" },
    ]
  },
  {
    title: "Location Services",
    services: [
      { id: "ip_lookup", name: "IP Lookup", desc: "Get location and ISP details from IP address", price: "7" },
      { id: "pincode_lookup", name: "PIN Code Lookup", desc: "Detailed information by PIN code", price: "6" },
      { id: "reverse_geocoding", name: "Reverse Geocoding", desc: "Convert coordinates to accurate address", price: "12" },
    ]
  },
  {
    title: "Mobile Based Verification",
    services: [
      { id: "mobile_to_uan", name: "Mobile to UAN", desc: "Link mobile number with UAN", price: "15" },
      { id: "mobile_to_address", name: "Mobile to Address", desc: "Get address details linked with mobile", price: "18" },
      { id: "mobile_to_name", name: "Mobile to Name", desc: "Fetch name against mobile number", price: "10" },
      { id: "mobile_to_profile", name: "Mobile to Profile", desc: "Detailed mobile number profile", price: "20" },
      { id: "mobile_to_upi", name: "Mobile to UPI VPA", desc: "Verify UPI VPA linked with mobile", price: "12" },
    ]
  },
  {
    title: "Tax Data Verification",
    services: [
      { id: "aadhaar_pan_link", name: "Aadhar PAN Linking Status", desc: "Check if Aadhaar is linked with PAN", price: "8" },
      { id: "gstin_basic", name: "GSTIN Verification", desc: "Basic GSTIN validation", price: "15" },
      { id: "gstin_plus", name: "GSTIN Verification Plus", desc: "Detailed GSTIN verification", price: "25" },
      { id: "pan_basic", name: "PAN Verification", desc: "PAN card basic verification", price: "10" },
      { id: "pan_plus", name: "PAN Verification Plus", desc: "Detailed PAN verification with name match", price: "18" },
      { id: "tan_plus", name: "TAN Verification Plus", desc: "Tax Deduction Account Number verification", price: "22" },
    ]
  },
  {
    title: "Other Services",
    services: [
      { id: "criminal_check", name: "Criminal Check", desc: "Basic criminal record verification", price: "60" },
      { id: "din_validation", name: "DIN Validation & Director Search", desc: "Director Identification Number check", price: "30" },
      { id: "gst_filing", name: "GST with Filing", desc: "GST verification with latest filing status", price: "35" },
      { id: "video_kyc", name: "Video KYC", desc: "Live video-based KYC verification", price: "80", popular: true },
      { id: "ecourts", name: "Ecourts CNR Search", desc: "Court case status via CNR number", price: "25" },
      { id: "electricity_bill", name: "Electricity Bill Details", desc: "Fetch electricity bill information", price: "15" },
      { id: "aadhaar_esign", name: "Aadhaar E-sign", desc: "Aadhaar-based electronic signature", price: "30" },
      { id: "ocr_service", name: "OCR", desc: "Optical Character Recognition for documents", price: "20" },
    ]
  },
];

const Verifications: React.FC = () => {
  // const { addItem } = useCart();
  const { addItem } = useVerificationCart();
  const { toast } = useToast();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [apiData, setApiData] = useState<VerificationCategory[]>([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<string>("all");

  // Load Static Data
  const loadStaticRewards = () => {
    setLoading(true);

    setTimeout(() => {
      const mapped = (verificationCategories);
      setApiData(mapped);
      setLoading(false);
      console.log(`✅ Loaded ${mapped.length} services`);
    }, 600);
  };

  useEffect(() => {
    loadStaticRewards();
  }, []);

  const categories = useMemo(() => {
    const categoryTitles = verificationCategories.map(cat => cat.title);
    return ["all", ...categoryTitles];
  }, []);

  const filtered = useMemo(() => {
    let result = verificationCategories;

    // Step 1: Search Filter 
    if (search.trim() !== "") {
      const searchTerm = search.toLowerCase().trim();

      result = result
        .map((category) => {
          const matchingServices = category.services.filter((service) =>
            service.name.toLowerCase().includes(searchTerm) ||
            service.desc.toLowerCase().includes(searchTerm)
          );

          return {
            ...category,
            services: matchingServices
          };
        })
        .filter((category) => category.services.length > 0);
    }
    if (category !== "all") {
      result = result.filter((cat) => 
        cat.title.toLowerCase() === category.toLowerCase()
      );
    }
    return result;
  }, [category, search]);


  const handleAddToCart = (service: VerificationService, categoryTitle?: string) => {
    const cartItem = {
      id: service.id,
      name: service.name,
      desc: service.desc,
      price: service.price,
      type: "verification"as const,
      category: categoryTitle || "Other Services"
    };
    console.log(cartItem.id)
    const result = addItem(cartItem);

    // Success ya Failure check karna zaroori hai
    if (result.success) {
      toast({
        title: "Added to Bag!",
        description: `${service.name} - ₹${service.price}`,
      });
    } else {
      toast({
        title: "Failed to add",
        description: result.message || "Something went wrong",
        variant: "destructive"
      });
    }
  }
  return (
    <>
      <ShopNavigation />
      <div className="w-full min-h-screen bg-neutral-50">
        <div className="p-8">
          <div className="flex items-center space-x-3 mb-2">
            <ShoppingBag className="w-8 h-8 text-neutral-900" />
            <h1 className="text-3xl md:text-4xl font-bold text-neutral-900">
              Verification Services
            </h1>
          </div>
          <p className="text-neutral-600 text-lg">
            Instant API-based verifications • Fast • Reliable • Affordable
          </p>
        </div>

        <div className="px-8 pb-8 space-y-6">
          {/* Search & Filter */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
              <Input
                placeholder="Search verification services..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={category} onValueChange={setCategory}>
              <SelectTrigger className="w-full md:w-[220px]">
                <SelectValue placeholder="All Categories" />
              </SelectTrigger>
              <SelectContent>
                {categories.map((c) => {
                  const Icon = c === "all" ? Tag : getCategoryIcon(c);
                  return (
                    <SelectItem key={c} value={c}>
                      <div className="flex items-center space-x-2">
                        <Icon className="w-4 h-4" />
                        <span>{c === "all" ? "All Categories" : c}</span>
                      </div>
                    </SelectItem>
                  );
                })}
              </SelectContent>
            </Select>
          </div>

          {loading ? (
            <div className="w-full min-h-[50vh] flex items-center justify-center">
              <div className="text-center">
                <div className="animate-spin w-12 h-12 border-4 border-neutral-200 border-t-blue-600 rounded-full mx-auto mb-4"></div>
                <p className="text-lg font-medium">Loading Verification Services...</p>
              </div>
            </div>
          ) : (
            <div className="space-y-10">
              {filtered.map((category) => (
                <div key={category.title}>

                  {/* 🔥 Styled Category Heading */}
                  <div className="mb-6 flex items-center justify-between">

                    {/* Left Side */}
                    <div className="flex items-center gap-3">

                      {/* Icon Box */}
                      <div className="p-2 rounded-xl bg-emerald-100 shadow-sm">
                        <ShoppingBag className="w-5 h-5 text-emerald-600" />
                      </div>

                      {/* Title + Subtitle */}
                      <div>
                        <h2 className="text-2xl font-bold text-neutral-900">
                          {category.title}
                        </h2>
                        <p className="text-sm text-neutral-500">
                          Explore verification services
                        </p>
                      </div>
                    </div>

                    {/* Right Side Badge */}
                    <Badge className="bg-emerald-100 text-emerald-700 px-3 py-1 text-sm">
                      {category.services.length} Services
                    </Badge>
                  </div>

                  {/* Gradient Line */}
                  <div className="h-[2px] w-20 bg-gradient-to-r from-emerald-500 to-green-400 rounded-full mb-6"></div>

                  {/* 🔹 Cards Grid */}
                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {category.services.map((api) => (
                      <Card
                        key={api.id}
                        className="rounded-2xl overflow-hidden border shadow-sm hover:shadow-xl transition-all h-full flex flex-col"
                      >
                        <div className="h-44 bg-gradient-to-br from-neutral-100 to-neutral-200 flex items-center justify-center">
                          
                        </div>

                        <div className="p-5 flex flex-col flex-1">
                          <div className="flex justify-between items-start mb-3">
                            <h3 className="font-semibold text-lg leading-tight">
                              {api.name}
                            </h3>
                            {api.popular && (
                              <Badge className="bg-blue-500">Popular</Badge>
                            )}
                          </div>

                          <p className="text-sm text-neutral-600 mb-4 line-clamp-2">
                            {api.desc}
                          </p>

                          <div className="text-xs text-neutral-500 mb-4">
                            {category.title}
                          </div>

                          <div className="mt-auto">
                            <Button
                              className="w-full h-11 text-base bg-emerald-500 hover:bg-emerald-600"
                              onClick={() => handleAddToCart(api, category.title)}
                            >
                              Add to Bag - ₹{api.price}
                            </Button>
                          </div>
                        </div>
                      </Card>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default Verifications;