"use client";

import React, { useEffect, useMemo, useState } from "react";

import ShopNavigation from "../components/ShopNavigation";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Badge } from "../components/ui/badge";
import { useCart } from "../contexts/CartContext";
import { useToast } from "../hooks/use-toast";
import { useErrorHandler } from "../hooks/useErrorHandler";
import { useApiError } from "../hooks/useApiError";
import {
  isRewardsCacheValid,
  getCachedRewards,
  saveRewardsToCache,
  getCacheInfo,
} from "../services/rewardCacheService";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Search,
  ShoppingBag,
  ShoppingCart,
  Star,
  TrendingUp,
  Clock,
  Shield,
  Utensils,
  Plane,
  Smartphone,
  Gift,
  Tag,
  Info,
} from "lucide-react";

type ApiRewardItem = {
  id: string;
  entity: string;
  type: string;
  featured: boolean;
  currency: string;
  status: string;
  times_bought: number;
  start_date: string;
  end_date: string;
  categories: string[];
  display_parameters: {
    name: string;
    redemption_instructions?: string;
    description?: string;
    terms?: string;
    redemption_channels?: string[];
    redemption_url?: string;
    image_url?: string;
  };
  brand: {
    name: string;
    website?: string;
    background_color?: string;
    logo_url?: string;
    description?: string;
  };
  denomination_type: "fixed" | "range" | string;
  eligible_fixed_denomination: number[];
  eligible_range_denomination: number[];
  discount?: {
    type?: string;
    value?: number; // basis points
    expiry?: string;
  };
  interval?: string;
  amount?: number;
  offer_has_code?: boolean;
};

type GiftCard = {
  sku: string;
  reward_id: string;
  product_name: string;
  discount: string;
  remarks: string;
  offer_id: string;
  denomination_type: "Fixed" | "Range";
  denomination_min: string;
  denomination_max: string;
  customer_discounts: string; // percent in string, can be decimal e.g. "5.5"
  image: string;
  brand: string;
  category: string;
  featured: boolean;
  fixed_denominations: number[]; // convenience for UI
  bg: string;
  // Additional fields for info dialog
  redemption_instructions?: string;
  terms?: string;
  redemption_channels?: string[];
  redemption_url?: string;
};

const formatPercent = (basisPoints?: number): string => {
  if (!basisPoints && basisPoints !== 0) return "0";
  // Convert basis points to percent with up to one decimal when needed
  const percent = basisPoints / 100;
  return Number.isInteger(percent) ? String(percent) : percent.toFixed(1);
};

const rupee = (n: number | string) => {
  const num = typeof n === "string" ? Number(n) : n;
  if (Number.isNaN(num)) return String(n);
  return num.toLocaleString("en-IN");
};

// Brand color mapping for unique visual identity
const getBrandColors = () => {
  // Default gradient
  return {
    bg: "from-gray-700 to-gray-800",
    accent: "bg-gray-100",
    text: "text-white",
  };
};

// Generate special badges for cards
const getSpecialBadges = (giftCard: GiftCard, index: number) => {
  const badges: Array<{ text: string; color: string; icon: any }> = [];
  const discount = parseFloat(giftCard.customer_discounts || "0");

  if (discount > 5) {
    badges.push({ text: "Popular", color: "bg-green-500", icon: TrendingUp });
  }
  // if (index < 2) {
  //   badges.push({ text: "Featured", color: "bg-blue-500", icon: Star });
  // }
  if (discount > 0) {
    badges.push({ text: `${discount}% OFF`, color: "bg-red-500", icon: null });
  }

  return badges.slice(0, 2); // Max 2 badges per card
};

// Category icon mapping
const getCategoryIcon = (category: string) => {
  const cat = category.toLowerCase();
  if (cat.includes("food") || cat.includes("restaurant")) return Utensils;
  if (cat.includes("travel")) return Plane;
  if (cat.includes("e-commerce") || cat.includes("shopping")) return Smartphone;
  if (cat.includes("test")) return Gift;
  return Tag;
};

const mapApiToGiftCard = (item: ApiRewardItem): GiftCard => {
  const isRange = item.denomination_type === "range";
  const fixed = item.eligible_fixed_denomination ?? [];
  const range = item.eligible_range_denomination ?? [];
  const image =
    item.brand?.logo_url || item.display_parameters?.image_url || "";
  const bg = item.brand?.background_color || "";

  // Extract display parameters
  const redemption_instructions =
    item.display_parameters?.redemption_instructions;
  const terms = item.display_parameters?.terms;
  const redemption_channels = item.display_parameters?.redemption_channels;
  const redemption_url = item.display_parameters?.redemption_url;

  return {
    sku: item.id,
    reward_id: item.id,
    product_name:
      item.display_parameters?.name ?? item.brand?.name ?? "Gift Card",
    discount: formatPercent(item.discount?.value),
    remarks: item.display_parameters?.description ?? "",
    offer_id: "",
    denomination_type: isRange ? "Range" : "Fixed",
    denomination_min: isRange ? String(range[0] ?? 0) : fixed.join(","),
    denomination_max: isRange ? String(range[1] ?? 0) : "",
    customer_discounts: formatPercent(item.discount?.value),
    image,
    brand: item.brand?.name ?? "",
    category: item.categories?.[0] ?? "General",
    fixed_denominations: fixed,
    featured: item.featured,
    bg,
    // Preserve additional fields for info dialog
    redemption_instructions,
    terms,
    redemption_channels,
    redemption_url,
  };
};

const Shop: React.FC = () => {
  const { addItem, state } = useCart();
  const { toast } = useToast();
  const { handleApiError, handleGenericError } = useErrorHandler({
    showToast: true,
    showModal: false,
  });
  const { handleApiCall } = useApiError();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [giftCards, setGiftCards] = useState<GiftCard[]>([]);
  const [totalCount, setTotalCount] = useState<number>(0);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<string>("all");
  const [isRefreshing, setIsRefreshing] = useState(false);
  // Controls are always visible now; no hover state needed
  const [selectedAmounts, setSelectedAmounts] = useState<
    Record<string, string>
  >({});
  const [customAmounts, setCustomAmounts] = useState<Record<string, string>>(
    {},
  );
  const [quantities, setQuantities] = useState<Record<string, number>>({});

  // Load rewards from cache
  const loadRewardsFromCache = () => {
    const cached = getCachedRewards();
    if (cached) {
      const mapped = cached.items.map(mapApiToGiftCard);
      setGiftCards(mapped);
      setTotalCount(cached.count);
      console.log("✅ [SHOP] Loaded", mapped.length, "rewards from cache");
      return true;
    }
    return false;
  };

  // Fetch all rewards from API (all pages) and save to cache
  const fetchAllRewards = async (showLoading: boolean = true) => {
    try {
      if (showLoading) {
        setLoading(true);
        setError(null);
      } else {
        setIsRefreshing(true);
      }

      const allItems: ApiRewardItem[] = [];
      let currentPageId: string | null = null;
      let totalCount = 0;
      let pageCount = 0;
      const maxPages = 100; // Safety limit

      // Fetch all pages
      do {
        const url = currentPageId
          ? `/api/rewards?page_id=${currentPageId}`
          : "/api/rewards";

        console.log(
          `🔄 [SHOP] Fetching rewards page ${pageCount + 1}${currentPageId ? ` (page_id: ${currentPageId})` : ""}`,
        );

        const data = await handleApiCall(
          () =>
            fetch(url, {
              headers: {
                "Content-Type": "application/json",
              },
            }),
          {
            showErrorToast: pageCount === 0, // Show error only for first page
            context: { module: "shop", operation: "fetch-all-rewards" },
            onError: (error) => {
              console.error("Failed to fetch rewards:", error);
              if (pageCount === 0) {
                setError(error.message);
              }
            },
          },
        );

        if (!data) {
          break;
        }

        // Handle the API response structure
        const items: ApiRewardItem[] =
          (data as any)?.data?.items ?? (data as any)?.items ?? [];
        const count =
          (data as any)?.data?.count ?? (data as any)?.count ?? items.length;
        const nextPage =
          (data as any)?.data?.next_page_id ??
          (data as any)?.next_page_id ??
          null;

        allItems.push(...items);
        if (pageCount === 0) {
          totalCount = count; // Total count from first page
        }

        currentPageId = nextPage;
        pageCount++;

        // Small delay between pages to avoid rate limiting
        if (nextPage && pageCount < maxPages) {
          await new Promise((resolve) => setTimeout(resolve, 300));
        } else {
          break;
        }
      } while (currentPageId && pageCount < maxPages);

      if (allItems.length > 0) {
        // Save to cache
        saveRewardsToCache(allItems, totalCount);

        // Update state
        const mapped = allItems.map(mapApiToGiftCard);
        setGiftCards(mapped);
        setTotalCount(totalCount);

        console.log(
          `✅ [SHOP] Fetched ${allItems.length} rewards from ${pageCount} page(s)`,
        );

        if (showLoading) {
          toast({
            title: "Rewards loaded",
            description: `Loaded ${allItems.length} gift cards`,
          });
        }
      } else {
        throw new Error("No rewards found");
      }
    } catch (e: any) {
      console.error("Error in fetchAllRewards function:", e);
      handleGenericError(e, {
        module: "shop",
        operation: "fetch-all-rewards",
      });
      setError(e?.message || "Failed to load rewards");

      // If fetch fails, try to load from cache as fallback
      const loaded = loadRewardsFromCache();
      if (loaded) {
        toast({
          title: "Using cached data",
          description:
            "Could not fetch fresh data. Showing cached rewards.",
          variant: "default",
        });
        setError(null);
      }
    } finally {
      if (showLoading) {
        setLoading(false);
      } else {
        setIsRefreshing(false);
      }
    }
  };

  // Initial load: Check cache first, then fetch if needed
  useEffect(() => {
    const initializeRewards = async () => {
      setLoading(true);
      setError(null);

      // Check if cache is valid
      if (isRewardsCacheValid()) {
        console.log("✅ [SHOP] Cache is valid, loading from cache");
        const loaded = loadRewardsFromCache();
        if (loaded) {
          setLoading(false);

          // Refresh in background if cache is older than 12 hours
          const cacheInfo = getCacheInfo();
          if (cacheInfo.ageHours && cacheInfo.ageHours > 12) {
            console.log("🔄 [SHOP] Cache is older than 12 hours, refreshing in background");
            fetchAllRewards(false); // Refresh without showing loading
          }
          return;
        }
      }

      // Cache is invalid or missing, fetch all rewards
      console.log("🔄 [SHOP] Cache invalid or missing, fetching all rewards");
      await fetchAllRewards(true);
    };

    initializeRewards();
  }, []);

  // Refresh cache when search or category changes (but we still use cached data)
  // The filtering is done client-side on the cached data

  const categories = useMemo(() => {
    const set = new Set<string>();
    giftCards.forEach((g) => set.add(g.category));
    return ["all", ...Array.from(set).sort()];
  }, [giftCards]);

  // For pagination, we'll display all loaded cards and let API handle filtering
  // Client-side filtering would break pagination by hiding results from other pages
  const filtered = useMemo(() => {
    // When using pagination, we show all loaded cards
    // The API should handle filtering based on search/category parameters
    // For now, we'll do basic client-side filtering but note this is limited to loaded data
    const byCategory =
      category === "all"
        ? giftCards
        : giftCards.filter((g) => g.category === category);
    const term = search.trim().toLowerCase();
    if (!term) return byCategory;
    return byCategory.filter((g) =>
      [g.product_name, g.brand, g.category].some((v) =>
        v?.toLowerCase().includes(term),
      ),
    );
  }, [giftCards, category, search]);

  const handleAddToCart = (giftCard: GiftCard, cardElement?: HTMLElement) => {
    const amount = selectedAmounts[giftCard.sku] || customAmounts[giftCard.sku];
    const quantity = quantities[giftCard.sku] || 1;

    if (!amount) {
      toast({
        title: "Amount Required",
        description: "Please select an amount before adding to bag.",
        variant: "destructive",
      });
      return;
    }

    if (quantity <= 0) {
      toast({
        title: "Invalid Quantity",
        description: "Please select a valid quantity.",
        variant: "destructive",
      });
      return;
    }

    const cartItem = {
      sku: giftCard.sku,
      reward_id: giftCard.reward_id,
      offer_id: giftCard.offer_id || "",
      product_name: giftCard.product_name,
      brand: giftCard.brand,
      image: giftCard.image,
      amount: amount,
      quantity: quantity,
      denomination_type: giftCard.denomination_type,
      denomination_min: giftCard.denomination_min,
      denomination_max: giftCard.denomination_max,
      customer_discounts: giftCard.customer_discounts,
      bg: giftCard.bg,
    };

    const result = addItem(cartItem);

    if (result.success) {
      // Reset amount selections for this card after successful add
      setSelectedAmounts((prev) => {
        const updated = { ...prev };
        delete updated[giftCard.sku];
        return updated;
      });
      setCustomAmounts((prev) => {
        const updated = { ...prev };
        delete updated[giftCard.sku];
        return updated;
      });
      setQuantities((prev) => {
        const updated = { ...prev };
        delete updated[giftCard.sku];
        return updated;
      });

      // Clear hover state on mobile by forcing blur
      if (cardElement) {
        cardElement.blur();
        // Also remove any active/focus states
        cardElement.style.transform = "";
        cardElement.style.boxShadow = "";
      }

      // Force a small delay to ensure state updates are processed
      setTimeout(() => {
        // This ensures the button re-renders with the correct disabled state
        setSelectedAmounts((prev) => ({ ...prev }));
        setCustomAmounts((prev) => ({ ...prev }));
      }, 10);

      // Success message
      toast({
        title: "Added to Bag!",
        description: `${giftCard.product_name} - ₹${rupee(amount)} x${quantity}`,
      });
    } else {
      // Show error message for restriction
      toast({
        title: "Cannot Add to Bag",
        description: result.message || "This item cannot be added to your bag.",
        variant: "destructive",
      });
    }
  };

  return (
    <>
      <ShopNavigation />
      <div className="w-full min-h-screen bg-neutral-50">
        <div className="p-8">
          <div className="flex items-center space-x-3 mb-2">
            <ShoppingBag className="w-8 h-8 text-neutral-900" />
            <h1 className="text-2xl md:text-4xl font-bold text-neutral-900">
              Digital Gift Cards Shop
            </h1>
          </div>
          <p className="text-neutral-600 text-sm md:text-lg">
            Top brands • Zero hassle • Perfect for any occasion
          </p>
        </div>

        <div className="px-8 pb-8 space-y-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
              <Input
                placeholder="Find the perfect gift card..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={category} onValueChange={setCategory}>
              <SelectTrigger className="w-full md:w-[200px]">
                <SelectValue placeholder="All Categories" />
              </SelectTrigger>
              <SelectContent>
                {categories.map((c) => {
                  const CategoryIcon = c === "all" ? Tag : getCategoryIcon(c);
                  return (
                    <SelectItem key={c} value={c}>
                      <div className="flex items-center space-x-2">
                        <CategoryIcon className="w-4 h-4" />
                        <span>{c === "all" ? "All Categories" : c}</span>
                      </div>
                    </SelectItem>
                  );
                })}
              </SelectContent>
            </Select>
          </div>

          {/* Results summary and trust indicators */}
          {!loading && !error && (
            <div className="flex items-center justify-between py-4 border-b border-neutral-100">
              <div className="flex items-center space-x-4">
                <span className="text-sm text-neutral-600">
                  {filtered.length} of {totalCount} gift cards
                  {filtered.length !== totalCount && " (filtered)"}
                </span>
                {/* <div className="flex items-center space-x-2 text-xs text-neutral-500">
                  <Shield className="w-3 h-3 text-green-600" />
                  <span>Secure payments</span>
                  <span>•</span>
                  <Clock className="w-3 h-3 text-blue-600" />
                  <span>Instant delivery</span>
                  <span>•</span>
                  <Star className="w-3 h-3 text-yellow-500" />
                  <span>4.8/5 rating</span>
                </div> */}
              </div>
              <div className="flex items-center space-x-2">
                {isRefreshing && (
                  <div className="flex items-center space-x-2 text-xs text-green-600">
                    <div className="animate-spin w-3 h-3 border-2 border-green-300 border-t-green-600 rounded-full"></div>
                    <span>Refreshing...</span>
                  </div>
                )}
                <div className="text-xs text-neutral-500">
                  {(() => {
                    const cacheInfo = getCacheInfo();
                    if (cacheInfo.isValid && cacheInfo.expiresAt) {
                      return `Updated ${new Date(cacheInfo.expiresAt - 24 * 60 * 60 * 1000).toLocaleDateString()}`;
                    }
                    return `Updated ${new Date().toLocaleDateString()}`;
                  })()}
                </div>
              </div>
            </div>
          )}

          {loading && (
            <div className="w-full min-h-[40vh] flex items-center justify-center">
              <div className="text-center space-y-4">
                <div className="animate-spin w-12 h-12 border-4 border-neutral-200 border-t-green-600 rounded-full mx-auto"></div>
                <div>
                  <p className="text-lg font-medium text-neutral-700">
                    Loading gift cards...
                  </p>
                  <p className="text-sm text-neutral-500">
                    Finding the perfect gifts for you
                  </p>
                </div>
              </div>
            </div>
          )}
          {error && !loading && (
            <div className="w-full min-h-[20vh] flex items-center justify-center text-red-600 text-sm">
              {error}
            </div>
          )}

          {/* Promotional Banner */}
          {/* {!loading && !error && filtered.length > 0 && (
            <div className="bg-gradient-to-ffff from-green-50 to-blue-50 rounded-xl p-6 mb-6 border border-green-100">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="bg-green-100 p-3 rounded-full">
                    <Gift className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-neutral-900">Special Offer</h3>
                    <p className="text-sm text-neutral-600">Get up to 5.5% off on selected gift cards • Limited time only</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xs text-neutral-500">Offer valid till</p>
                  <ClientOnly fallback={<p className="font-medium text-neutral-700">Loading...</p>}>
                    <p className="font-medium text-neutral-700">{new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toLocaleDateString()}</p>
                  </ClientOnly>
                </div>
              </div>
            </div>
          )} */}

          {!loading && !error && (
            <>
              <TooltipProvider>
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 auto-rows-fr">
                  {filtered.map((giftCard, index) => {
                    const isRange = giftCard.denomination_type === "Range";
                    const fixed = giftCard.fixed_denominations;
                    const discountNum = parseFloat(
                      giftCard.customer_discounts || "0",
                    );
                    const qty = quantities[giftCard.sku] ?? 1;
                    const selected =
                      selectedAmounts[giftCard.sku] ||
                      customAmounts[giftCard.sku] ||
                      "";
                    const brandColors = getBrandColors();
                    const specialBadges = getSpecialBadges(giftCard, index);
                    // const isFeatured = index < 2;

                    return (
                      <Card
                        key={giftCard.sku}
                        data-card
                        className={`rounded-xl border-0 overflow-hidden transition-all ease-in-out duration-300 hover:shadow-2xl hover:scale-[1.01] focus-within:shadow-2xl focus-within:scale-[1.01] active:scale-[0.99] h-fit bg-green-500 touch-manipulation`}
                        style={{
                          // Ensure mobile devices don't stick in hover state
                          WebkitTapHighlightColor: "transparent",
                          WebkitTouchCallout: "none",
                          WebkitUserSelect: "none",
                          userSelect: "none",
                        }}
                        onTouchEnd={(e) => {
                          // Force blur on touch end to clear hover state on mobile
                          e.currentTarget.blur();
                        }}
                        onTouchStart={(e) => {
                          // Prevent default touch behavior that can cause hover state issues
                          e.preventDefault();
                        }}
                      >
                        <div className="relative">
                          <div
                            className={`h-48 w-full flex items-center justify-center overflow-hidden relative ${!giftCard.bg ? `bg-gradient-to-br ${brandColors.bg}` : ""}`}
                            style={
                              giftCard.bg
                                ? { backgroundColor: giftCard.bg }
                                : undefined
                            }
                          >
                            {/* Brand pattern overlay */}
                            <div className="absolute inset-0 bg-black bg-opacity-10"></div>

                            {giftCard.image ? (
                              <img
                                src={giftCard.image}
                                alt={giftCard.product_name}
                                className="w-52 object-contain relative z-10 drop-shadow-lg rounded-lg"
                              />
                            ) : (
                              <div
                                className={`${brandColors.text} text-sm font-medium relative z-10`}
                              >
                                {giftCard.brand}
                              </div>
                            )}

                            {/* Trust indicator */}
                            {/* <div className="absolute bottom-2 left-2">
                          <div className="flex items-center space-x-1 bg-white bg-opacity-90 rounded-full px-2 py-1">
                            <Shield className="w-3 h-3 text-green-600" />
                            <span className="text-xs font-medium text-green-600">Secure</span>
                          </div>
                        </div> */}
                          </div>

                          {/* Multiple badges */}
                          <div className="absolute right-2 top-2 flex flex-col space-y-1 z-10">
                            {specialBadges.map((badge, badgeIndex) => (
                              <Badge
                                key={badgeIndex}
                                className={`${badge.color} hover:${badge.color} text-white border-0 shadow-lg flex items-center space-x-1`}
                              >
                                {badge.icon && (
                                  <badge.icon className="w-3 h-3" />
                                )}
                                <span className="text-xs font-medium">
                                  {badge.text}
                                </span>
                              </Badge>
                            ))}
                          </div>

                          {giftCard.featured && (
                            <div className="absolute top-2 left-2">
                              <Badge className="bg-blue-500 hover:bg-blue-500 text-white border-0 shadow-lg">
                                <Star className="w-3 h-3 text-white mr-1" />{" "}
                                Featured
                              </Badge>
                            </div>
                          )}
                        </div>
                        <div className="p-5 bg-white">
                          <div className="flex items-center justify-between mb-2">
                            <Tooltip>
                              <TooltipTrigger asChild>
                                <h3 className="font-bold text-neutral-900 text-base leading-tight flex-1 truncate cursor-default">
                                  {giftCard.product_name}
                                </h3>
                              </TooltipTrigger>
                              <TooltipContent>
                                <p>{giftCard.product_name}</p>
                              </TooltipContent>
                            </Tooltip>
                            <Dialog>
                              <DialogTrigger asChild>
                                <Button
                                  variant="outline"
                                  size="sm"
                                  className="h-8 w-8 p-0 ml-2 text-neutral-600 hover:text-neutral-900 hover:bg-neutral-100"
                                  onClick={(e) => e.stopPropagation()}
                                >
                                  <Info className="h-4 w-4" />
                                  <span className="sr-only">View info</span>
                                </Button>
                              </DialogTrigger>
                              <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                                <DialogHeader>
                                  <DialogTitle className="text-2xl">
                                    {giftCard.product_name}
                                  </DialogTitle>
                                  <DialogDescription>
                                    {giftCard.brand} • {giftCard.category}
                                  </DialogDescription>
                                </DialogHeader>
                                <div className="space-y-6 mt-4">
                                  {/* Description */}
                                  <div>
                                    <h4 className="font-semibold text-neutral-900 mb-2">
                                      Description
                                    </h4>
                                    {giftCard.remarks &&
                                      giftCard.remarks.trim() ? (
                                      <div
                                        className="text-sm text-neutral-700 [&_p]:mb-2 [&_ul]:list-disc [&_ul]:ml-5 [&_ol]:list-decimal [&_ol]:ml-5 [&_li]:mb-1 [&_strong]:font-semibold"
                                        dangerouslySetInnerHTML={{
                                          __html: giftCard.remarks,
                                        }}
                                      />
                                    ) : (
                                      <p className="text-sm text-neutral-500 italic">
                                        No description available
                                      </p>
                                    )}
                                  </div>

                                  {/* Redemption Channels */}
                                  <div>
                                    <h4 className="font-semibold text-neutral-900 mb-2">
                                      Redemption Channels
                                    </h4>
                                    {giftCard.redemption_channels &&
                                      Array.isArray(
                                        giftCard.redemption_channels,
                                      ) &&
                                      giftCard.redemption_channels.length > 0 ? (
                                      <div className="flex flex-wrap gap-2">
                                        {giftCard.redemption_channels.map(
                                          (channel, idx) => (
                                            <Badge
                                              key={idx}
                                              className="bg-green-100 text-green-800 border-0"
                                            >
                                              {channel.charAt(0).toUpperCase() +
                                                channel.slice(1)}
                                            </Badge>
                                          ),
                                        )}
                                      </div>
                                    ) : (
                                      <p className="text-sm text-neutral-500 italic">
                                        No redemption channels specified
                                      </p>
                                    )}
                                  </div>

                                  {/* Redemption Instructions */}
                                  <div>
                                    <h4 className="font-semibold text-neutral-900 mb-2">
                                      How to Redeem
                                    </h4>
                                    {giftCard.redemption_instructions ? (
                                      <div
                                        className="text-sm text-neutral-700 [&_p]:mb-2 [&_ul]:list-disc [&_ul]:ml-5 [&_ol]:list-decimal [&_ol]:ml-5 [&_li]:mb-1 [&_strong]:font-semibold"
                                        dangerouslySetInnerHTML={{
                                          __html:
                                            giftCard.redemption_instructions,
                                        }}
                                      />
                                    ) : (
                                      <p className="text-sm text-neutral-500 italic">
                                        No redemption instructions available
                                      </p>
                                    )}
                                  </div>

                                  {/* Redemption URL */}
                                  <div>
                                    <h4 className="font-semibold text-neutral-900 mb-2">
                                      Redemption URL
                                    </h4>
                                    {giftCard.redemption_url &&
                                      giftCard.redemption_url.trim() ? (
                                      <a
                                        href={giftCard.redemption_url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-sm text-green-600 hover:text-green-800 underline break-all"
                                      >
                                        {giftCard.redemption_url}
                                      </a>
                                    ) : (
                                      <p className="text-sm text-neutral-500 italic">
                                        No redemption URL provided
                                      </p>
                                    )}
                                  </div>

                                  {/* Terms and Conditions */}
                                  <div>
                                    <h4 className="font-semibold text-neutral-900 mb-2">
                                      Terms and Conditions
                                    </h4>
                                    {giftCard.terms ? (
                                      <div
                                        className="text-sm text-neutral-700 [&_p]:mb-2 [&_ul]:list-disc [&_ul]:ml-5 [&_ol]:list-decimal [&_ol]:ml-5 [&_li]:mb-1 [&_strong]:font-semibold"
                                        dangerouslySetInnerHTML={{
                                          __html: giftCard.terms,
                                        }}
                                      />
                                    ) : (
                                      <p className="text-sm text-neutral-500 italic">
                                        No terms and conditions available
                                      </p>
                                    )}
                                  </div>
                                </div>
                              </DialogContent>
                            </Dialog>
                          </div>

                          <div className="flex items-center space-x-2 mb-2">
                            <Tooltip>
                              <TooltipTrigger asChild>
                                <span className="text-sm font-medium text-neutral-700 whitespace-nowrap truncate">
                                  {giftCard.brand}
                                </span>
                              </TooltipTrigger>
                              <TooltipContent>
                                <p>{giftCard.brand}</p>
                              </TooltipContent>
                            </Tooltip>
                            <span className="text-xs text-neutral-400">•</span>
                            <Tooltip>
                              <TooltipTrigger asChild>
                                <span className="text-xs text-neutral-500 capitalize whitespace-nowrap truncate">
                                  {giftCard.category}
                                </span>
                              </TooltipTrigger>
                              <TooltipContent>
                                <p className="capitalize">
                                  {giftCard.category}
                                </p>
                              </TooltipContent>
                            </Tooltip>
                          </div>

                          <div className="mb-4">
                            <p className="text-sm font-medium text-neutral-800 mb-1">
                              {isRange
                                ? "Flexible Amount"
                                : "Fixed Denominations"}
                            </p>
                            <p className="text-xs text-neutral-600">
                              {isRange
                                ? `₹${rupee(giftCard.denomination_min)} - ₹${rupee(giftCard.denomination_max)}`
                                : fixed.length
                                  ? `₹${fixed
                                    .slice(0, 3)
                                    .map((v) => rupee(v))
                                    .join(
                                      ", ₹",
                                    )}${fixed.length > 3 ? "..." : ""}`
                                  : "Multiple options available"}
                            </p>
                          </div>

                          {/* Controls */}
                          <div className="space-y-3">
                            {isRange ? (
                              <div className="flex gap-2">
                                <div className="space-y-2 flex-1">
                                  <label className="text-xs font-medium text-neutral-700">
                                    Enter Amount
                                  </label>
                                  <div className="flex gap-2">
                                    <Input
                                      type="number"
                                      min={
                                        Number(giftCard.denomination_min) || 0
                                      }
                                      max={
                                        Number(giftCard.denomination_max) ||
                                        undefined
                                      }
                                      placeholder="Enter Amount"
                                      value={customAmounts[giftCard.sku] || ""}
                                      onKeyDown={(e) => {
                                        // Prevent decimal point, e/E (scientific notation), and signs
                                        if ([".", "e", "E", "-", "+"].includes(e.key)) {
                                          e.preventDefault();
                                        }
                                      }}
                                      onChange={(e) => {
                                        const val = e.target.value.replace(/[^0-9]/g, "");
                                        const max = Number(giftCard.denomination_max);
                                        if (!val || Number(val) <= max) {
                                          setCustomAmounts((s) => ({
                                            ...s,
                                            [giftCard.sku]: val,
                                          }));
                                        }
                                      }}
                                      className="flex-1 text-center font-medium"
                                    />
                                  </div>
                                </div>
                                <div className="space-y-2">
                                  <label className="text-xs text-neutral-500 mb-1">
                                    Qty
                                  </label>
                                  <Input
                                    className="w-16 text-center"
                                    type="number"
                                    min={1}
                                    max={10}
                                    value={qty}
                                    onChange={(e) =>
                                      setQuantities((s) => ({
                                        ...s,
                                        [giftCard.sku]: Math.max(
                                          1,
                                          Math.min(
                                            10,
                                            Number(e.target.value) || 1,
                                          ),
                                        ),
                                      }))
                                    }
                                  />
                                </div>
                              </div>
                            ) : (
                              <div className="flex gap-2">
                                <div className="space-y-2 flex-1">
                                  <label className="text-xs font-medium text-neutral-700">
                                    Select Amount
                                  </label>
                                  <div className="flex gap-2">
                                    <Select
                                      value={
                                        selectedAmounts[giftCard.sku] || ""
                                      }
                                      onValueChange={(val) =>
                                        setSelectedAmounts((s) => ({
                                          ...s,
                                          [giftCard.sku]: val,
                                        }))
                                      }
                                    >
                                      <SelectTrigger className="flex-1 text-center justify-evenly">
                                        <SelectValue placeholder="Choose amount" />
                                      </SelectTrigger>
                                      <SelectContent>
                                        {fixed.map((amt) => (
                                          <SelectItem
                                            key={amt}
                                            value={String(amt)}
                                          >
                                            ₹{rupee(amt)}
                                          </SelectItem>
                                        ))}
                                      </SelectContent>
                                    </Select>
                                  </div>
                                </div>
                                <div className="space-y-2">
                                  <label className="text-xs font-medium text-neutral-700">
                                    Qty
                                  </label>
                                  <Input
                                    className="w-16 text-center"
                                    type="number"
                                    min={1}
                                    max={10}
                                    value={qty}
                                    onChange={(e) =>
                                      setQuantities((s) => ({
                                        ...s,
                                        [giftCard.sku]: Math.max(
                                          1,
                                          Math.min(
                                            10,
                                            Number(e.target.value) || 1,
                                          ),
                                        ),
                                      }))
                                    }
                                  />
                                </div>
                              </div>
                            )}

                            <Button
                              key={`${giftCard.sku}-${selected || "empty"}-${qty}`}
                              className={`w-full h-12 font-semibold text-base transition-all duration-200 ${selected &&
                                (isRange
                                  ? Number(customAmounts[giftCard.sku] || 0) >=
                                  Number(giftCard.denomination_min || 0)
                                  : true)
                                ? "bg-brand-green shadow-lg hover:shadow-xl"
                                : "bg-neutral-200 text-neutral-500 cursor-not-allowed hover:bg-neutral-200 hover:shadow-none"
                                }`}
                              onClick={(e) => {
                                const cardElement = e.currentTarget.closest(
                                  "[data-card]",
                                ) as HTMLElement;
                                handleAddToCart(giftCard, cardElement);
                              }}
                              disabled={
                                !selected ||
                                (isRange &&
                                  Number(customAmounts[giftCard.sku] || 0) <
                                  Number(giftCard.denomination_min || 0))
                              }
                              style={{
                                // Force disabled state styling
                                backgroundColor:
                                  !selected ||
                                    (isRange &&
                                      Number(customAmounts[giftCard.sku] || 0) <
                                      Number(giftCard.denomination_min || 0))
                                    ? "#e5e5e5"
                                    : undefined,
                                color:
                                  !selected ||
                                    (isRange &&
                                      Number(customAmounts[giftCard.sku] || 0) <
                                      Number(giftCard.denomination_min || 0))
                                    ? "#737373"
                                    : undefined,
                                boxShadow:
                                  !selected ||
                                    (isRange &&
                                      Number(customAmounts[giftCard.sku] || 0) <
                                      Number(giftCard.denomination_min || 0))
                                    ? "none"
                                    : undefined,
                              }}
                            >
                              {selected &&
                                (isRange
                                  ? Number(customAmounts[giftCard.sku] || 0) >=
                                  Number(giftCard.denomination_min || 0)
                                  : true) ? (
                                <div className="flex items-center justify-center space-x-2">
                                  <ShoppingBag className="w-5 h-5" />
                                  <span>
                                    Add ₹{rupee(Number(selected) * qty)} to Bag
                                  </span>
                                </div>
                              ) : (
                                <div className="flex items-center justify-center space-x-2">
                                  <ShoppingCart className="w-5 h-5" />
                                  <span>
                                    {!selected
                                      ? "Select amount first"
                                      : isRange &&
                                        Number(
                                          customAmounts[giftCard.sku] || 0,
                                        ) <
                                        Number(
                                          giftCard.denomination_min || 0,
                                        )
                                        ? `Min ₹${rupee(giftCard.denomination_min)} required`
                                        : "Select amount first"}
                                  </span>
                                </div>
                              )}
                            </Button>
                          </div>
                        </div>
                      </Card>
                    );
                  })}
                </div>
              </TooltipProvider>

              {/* Cache info and refresh button */}
              {!loading && !error && giftCards.length > 0 && (
                <div className="text-center mt-4 space-y-2">
                  <div className="text-sm text-neutral-500">
                    Showing {filtered.length} of {totalCount} gift cards
                    {filtered.length !== totalCount && " (filtered)"}
                  </div>
                  {(() => {
                    const cacheInfo = getCacheInfo();
                    if (cacheInfo.isValid && cacheInfo.expiresAt) {
                      const hoursLeft = Math.round(
                        (cacheInfo.expiresAt - Date.now()) / (60 * 60 * 1000),
                      );
                      return (
                        <div className="text-xs text-neutral-400">
                          Cache expires in {hoursLeft} hour{hoursLeft !== 1 ? "s" : ""}
                        </div>
                      );
                    }
                    return null;
                  })()}
                </div>
              )}
            </>
          )}

          {!loading && !error && filtered.length === 0 && (
            <div className="text-center py-16 text-neutral-500">
              No gift cards found
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default Shop;
