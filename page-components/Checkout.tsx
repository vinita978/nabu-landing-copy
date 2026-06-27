'use client'

import React, { useState, useEffect } from "react";
import { useCart } from "../contexts/CartContext";
import { useAuth } from "../contexts/AuthContext";
import { Button } from "../components/ui/button";
import { Card, CardContent } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";
import Footer from "../components/Footer";
import ShopNavigation from "../components/ShopNavigation";
import { useToast } from "../hooks/use-toast";
import { VoucherService, VoucherPurchaseRequest } from "../services/voucherService";
import { PaymentService } from "../services/paymentService";
import { OrderDetails } from "../types/payment";
import { useErrorHandler } from "../hooks/useErrorHandler";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import Country from "country-list-with-dial-code-and-flag";

const countryCodes = Country.getAll()
  .map((c: any) => ({
    code: c.data.dial_code,
    country: c.data.name,
    iso: c.data.code,
  }))
  .filter(
    (country: any, index: number, self: any[]) =>
      index === self.findIndex((t) => t.iso === country.iso)
  );

// Custom Google Sign-In Button Component
function GoogleSignInButton({
  onSignIn,
  isLoading,
}: {
  onSignIn: () => void;
  isLoading: boolean;
}) {
  return (
    <div className="flex items-center justify-center">
      <button
        onClick={onSignIn}
        disabled={isLoading}
        className="cursor-pointer text-black flex gap-2 items-center bg-white px-4 py-2 rounded-lg font-medium text-sm hover:bg-zinc-300 transition-all ease-in duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg" className="w-6">
          <path
            d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12c0-6.627,5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24c0,11.045,8.955,20,20,20c11.045,0,20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z"
            fill="#FFC107"
          ></path>
          <path
            d="M6.306,14.691l6.571,4.819C14.655,15.108,18.961,12,24,12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.337,6.306,14.691z"
            fill="#FF3D00"
          ></path>
          <path
            d="M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238C29.211,35.091,26.715,36,24,36c-5.202,0-9.619-3.317-11.283-7.946l-6.522,5.025C9.505,39.556,16.227,44,24,44z"
            fill="#4CAF50"
          ></path>
          <path
            d="M43.611,20.083H42V20H24v8h11.303c-0.792,2.237-2.231,4.166-4.087,5.571c0.001-0.001,0.002-0.001,0.003-0.002l6.19,5.238C36.971,39.205,44,34,44,24C44,22.659,43.862,21.35,43.611,20.083z"
            fill="#1976D2"
          ></path>
        </svg>
        Continue with Google
      </button>
      {isLoading && (
        <div className="ml-3 text-sm text-gray-400">Signing in...</div>
      )}
    </div>
  );
}

export default function CheckoutPage() {
  const { state, clearCart } = useCart();
  const { isAuthenticated, isLoading, user, error, login, logout } = useAuth();
  const { toast } = useToast();
  const router = useRouter();
  const { handleApiError, handleValidationError } = useErrorHandler({
    showToast: true,
    showModal: true
  });
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    rewardCode: "",
    countryCode: "+91",
  });

  // Pre-fill form data from OAuth user data
  useEffect(() => {
    if (user?.email) {
      // Parse name from user data
      const firstName = user.given_name || "";
      const lastName = user.family_name || "";

      // If given_name/family_name not available, try to parse from name
      if (!firstName && !lastName && user.name) {
        const nameParts = user.name.split(" ");
        const parsedFirstName = nameParts[0] || "";
        const parsedLastName = nameParts.slice(1).join(" ") || "";

        setFormData((prev) => ({
          ...prev,
          firstName: parsedFirstName,
          lastName: parsedLastName,
        }));
      } else {
        setFormData((prev) => ({
          ...prev,
          firstName,
          lastName,
        }));
      }
    }
  }, [user]);

  const calculateSubtotal = () => {
    return state.items.reduce((total, item) => {
      const amount = parseFloat(item.amount) || 0;
      return total + amount * item.quantity;
    }, 0);
  };

  const calculateDiscount = () => {
    return state.items.reduce((total, item) => {
      const amount = parseFloat(item.amount) || 0;
      const discount = parseFloat(item.customer_discounts) || 0;
      if (discount > 0) {
        const itemTotal = amount * item.quantity;
        return total + (discount / 100) * itemTotal;
      }
      return total;
    }, 0);
  };

  const calculateCharges = () => {
    return state.items.reduce((total, item) => {
      const amount = parseFloat(item.amount) || 0;
      const discount = parseFloat(item.customer_discounts) || 0;
      if (discount < 0) {
        const itemTotal = amount * item.quantity;
        return total + Math.abs((discount / 100) * itemTotal);
      }
      return total;
    }, 0);
  };

  const calculateTotal = () => {
    const subtotal = calculateSubtotal();
    const discount = calculateDiscount();
    const charges = calculateCharges();
    return (subtotal - discount + charges).toFixed(2);
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const [showPromoCodeMessage, setShowPromoCodeMessage] = useState(false);
  const [isProcessingCheckout, setIsProcessingCheckout] = useState(false);
  const [purchaseError, setPurchaseError] = useState<string | null>(null);

  const handleApplyCode = () => {
    if (formData.rewardCode === "XOXO10") {
      setShowPromoCodeMessage(false);
      toast({
        title: "Promo Code Applied!",
        description: "Your discount has been applied successfully.",
      });
    } else {
      setShowPromoCodeMessage(true);
      toast({
        title: "Invalid Promo Code",
        description: "The promo code you entered is not valid.",
        variant: "destructive",
      });
      setTimeout(() => {
        setShowPromoCodeMessage(false);
      }, 5000);
    }
  };

  const handleProceedToPayment = async () => {
    if (
      isAuthenticated &&
      formData.firstName &&
      formData.lastName &&
      formData.phone &&
      user?.email
    ) {
      setIsProcessingCheckout(true);
      setPurchaseError(null);

      // Generate unique order ID
      const orderId = PaymentService.generateOrderId();

      try {

        // Create order details for payment tracking
        const orderDetails: OrderDetails = {
          order_id: orderId,
          reference_no: VoucherService.generateReferenceNumber(),
          amount: parseFloat(calculateTotal()),
          currency: 'INR',
          customer: {
            name: `${formData.firstName} ${formData.lastName}`,
            contact: formData.phone.replace(/\D/g, ''), // Remove non-digits
            email: user.email,
          },
          items: state.items.map(item => ({
            reward_id: item.reward_id,
            denomination: parseInt(item.amount) || 0, // Use actual voucher amount, not denomination_min
            quantity: item.quantity,
            brand: item.brand || item.sku, // Use brand name if available, fallback to SKU
            product_name: item.product_name,
            image: item.image,
          })),
          cart_items: state.items.map(item => ({
            sku: item.sku,
            reward_id: item.reward_id,
            offer_id: item.offer_id,
            product_name: item.product_name,
            brand: item.brand,
            image: item.image,
            amount: item.amount,
            quantity: item.quantity,
            denomination_type: item.denomination_type,
            denomination_min: item.denomination_min,
            denomination_max: item.denomination_max,
            customer_discounts: item.customer_discounts,
          })),
          status: 'pending',
          created_at: new Date().toISOString(),
        };

        // Store order details for payment tracking
        PaymentService.storeOrderDetails(orderDetails);

        // Generate payment gateway URL
        const paymentRequest = {
          order_id: orderId,
          amount: parseFloat(calculateTotal()),
          // response_url: `https://localhost:5173/api/pg/callback`,
          response_url: `https://nabu.co.in/api/pg/callback`,
          customer_details: {
            first_name: formData.firstName,
            last_name: formData.lastName,
            email: user.email,
            phone: formData.phone.replace(/\D/g, ''),
          },
          billing_address: {
            address: "Default Address",
            street: "Default Street",
            city: "Default City",
            state: "Default State",
            country: "India",
            pincode: "000000",
          },
          currency: 'INR',
          transaction_note: `Payment for order`,
          product_name: `Vouchers ${state.items.length} items`,
          latitude: "22.5726", // Default latitude for India
          longitude: "88.3639", // Default longitude for India
          udf1: "",
          udf2: "",
          udf3: "",
          // Include cart items for voucher generation
          cart_items: state.items.map(item => ({
            sku: item.sku,
            reward_id: item.reward_id,
            offer_id: item.offer_id,
            product_name: item.product_name,
            brand: item.brand,
            image: item.image,
            amount: item.amount,
            quantity: item.quantity,
            denomination_type: item.denomination_type,
            denomination_min: item.denomination_min,
            denomination_max: item.denomination_max,
            customer_discounts: item.customer_discounts,
          })),
        };


        const paymentResponse = await PaymentService.generatePaymentUrl(paymentRequest);

        if (paymentResponse.status === 1 && paymentResponse.data?.redirect_url) {

          // Show success toast
          toast({
            title: "Redirecting to Payment",
            description: "Please complete your payment to generate vouchers.",
          });

          // Redirect to the actual payment gateway URL
          window.location.href = paymentResponse.data.redirect_url;
        } else {
          throw new Error(paymentResponse.message || 'Failed to generate payment URL');
        }

      } catch (error) {
        console.error("Error initiating payment:", error);

        // Handle API errors with centralized error handling
        if (error && typeof error === 'object' && 'status' in error) {
          handleApiError(error as any, {
            module: 'checkout',
            operation: 'proceed-to-payment',
            orderId: orderId
          });
        } else {
          handleValidationError(
            error instanceof Error ? error.message : "An unexpected error occurred",
            { originalError: error },
            {
              module: 'checkout',
              operation: 'proceed-to-payment',
              orderId: orderId
            }
          );
        }

        setPurchaseError(error instanceof Error ? error.message : "An unexpected error occurred");
      } finally {
        setIsProcessingCheckout(false);
      }
    }
  };

  // Redirect to cart if empty (but not during checkout processing)
  useEffect(() => {
    if (state.items.length === 0 && !isProcessingCheckout) {
      router.push("/cart");
    }
  }, [state.items.length, router, isProcessingCheckout]);

  // Show loading or redirect if cart is empty (but not during checkout processing)
  if (state.items.length === 0 && !isProcessingCheckout) {
    return (
      <div className="min-h-screen bg-neutral-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin w-8 h-8 border-4 border-neutral-200 border-t-green-600 rounded-full mx-auto mb-4"></div>
          <p className="text-neutral-600">Redirecting to cart...</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <ShopNavigation />
      <div className="bg-neutral-50 min-h-screen">
        <div>
          <div className="container mx-auto px-4 py-8">
            {/* Header */}
            <div className="flex items-center space-x-4 mb-8">
              <Button
                variant="outline"
                onClick={() => router.push("/cart")}
                className="text-gray-600 hover:text-gray-900"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Bag
              </Button>
              <h1 className="text-3xl font-bold text-neutral-900">
                Checkout
              </h1>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Details */}
              <div className="space-y-6">
                {/* Step 1 - Details */}
                <Card className="bg-white border-gray-200">
                  <CardContent className="p-6">
                    <div className="space-y-4 mb-6">
                      {!isAuthenticated && (
                        <div className="space-y-3">
                          <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                            <div className="flex flex-col items-center space-y-3">
                              <span className="text-blue-700 text-sm text-center">
                                Sign in with Google to fill out your information and
                                proceed with checkout
                              </span>
                              <GoogleSignInButton
                                onSignIn={login}
                                isLoading={isLoading}
                              />
                            </div>
                          </div>
                          {error && (
                            <div className="space-y-2">
                              <p className="text-sm text-red-600">{error}</p>
                              {(error.includes("client_secret is missing") ||
                                error.includes("Google")) && (
                                  <div className="text-xs text-gray-600 space-y-2">
                                    <div className="p-3 bg-blue-50 border border-blue-200 rounded">
                                      <p className="text-blue-800 font-medium">
                                        🚀 Using Google Identity Services
                                      </p>
                                      <p className="mt-1 text-blue-700">
                                        We've upgraded to Google's modern
                                        authentication system!
                                      </p>
                                    </div>
                                  </div>
                                )}
                              {error.includes("state parameter") && (
                                <div className="text-xs text-gray-600">
                                  <p>This can happen if:</p>
                                  <ul className="list-disc list-inside ml-2 space-y-1">
                                    <li>The page was refreshed during sign-in</li>
                                    <li>Multiple sign-in attempts were made</li>
                                    <li>The browser session was interrupted</li>
                                  </ul>
                                  <p className="mt-2">
                                    Try clicking "Sign In" again to resolve this issue.
                                  </p>
                                </div>
                              )}
                            </div>
                          )}
                        </div>
                      )}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            First Name
                          </label>
                          <Input
                            type="text"
                            placeholder="Enter your first name"
                            value={formData.firstName}
                            onChange={(e) => {
                              const val = e.target.value;
                              // Allow alphanumeric (NO spaces), NO leading number, MAX 1 number
                              if (
                                /^[a-zA-Z0-9]*$/.test(val) &&
                                !/^\d/.test(val) &&
                                (val.match(/\d/g) || []).length <= 1
                              ) {
                                handleInputChange("firstName", val);
                              }
                            }}
                            disabled={!isAuthenticated}
                            className={`${!isAuthenticated
                              ? "opacity-50 cursor-not-allowed bg-gray-100"
                              : "bg-white"
                              }`}
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Last Name
                          </label>
                          <Input
                            type="text"
                            placeholder="Enter your last name"
                            value={formData.lastName}
                            onChange={(e) => {
                              const val = e.target.value;
                              // Allow alphanumeric (NO spaces), NO leading number, MAX 1 number
                              if (
                                /^[a-zA-Z0-9]*$/.test(val) &&
                                !/^\d/.test(val) &&
                                (val.match(/\d/g) || []).length <= 1
                              ) {
                                handleInputChange("lastName", val);
                              }
                            }}
                            disabled={!isAuthenticated}
                            className={`${!isAuthenticated
                              ? "opacity-50 cursor-not-allowed bg-gray-100"
                              : "bg-white"
                              }`}
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Email Address
                        </label>
                        {!isAuthenticated ? (
                          <Input
                            type="text"
                            placeholder="Enter your email address"
                            value={user?.email || ""}
                            disabled={!isAuthenticated}
                            className="opacity-50 cursor-not-allowed bg-gray-100"
                          />
                        ) : (
                          <div className="flex items-center space-x-3">
                            <Input
                              type="email"
                              value={user?.email || ""}
                              disabled
                              className="flex-1 bg-green-50 border-green-300 text-green-800"
                            />
                            <Button
                              variant="outline"
                              className="text-green-600 border-green-300 hover:bg-green-50"
                              disabled
                            >
                              ✓ Verified
                            </Button>
                            <Button
                              variant="outline"
                              className="text-red-600 border-red-300 hover:bg-red-50 hover:text-red-600"
                              onClick={logout}
                            >
                              Logout
                            </Button>
                          </div>
                        )}
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Phone Number
                        </label>
                        <div className="flex gap-3">
                          <div className="w-[120px] flex-shrink-0">
                            <Select
                              value={formData.countryCode}
                              onValueChange={(val) =>
                                handleInputChange("countryCode", val)
                              }
                            >
                              <SelectTrigger className="transition-all duration-200 focus:ring-2 focus:ring-[#A4E635]/20 focus:border-[#A4E635]">
                                <SelectValue placeholder="Code" />
                              </SelectTrigger>
                              <SelectContent className="max-h-[200px]">
                                {countryCodes.map((country: any) => (
                                  <SelectItem
                                    key={country.iso}
                                    value={country.code}
                                  >
                                    <span className="flex items-center gap-2">
                                      <span>{country.iso}</span>
                                      <span className="text-neutral-500">
                                        {country.code}
                                      </span>
                                    </span>
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </div>
                          <div className="flex-1">
                            <Input
                              type="tel"
                              placeholder="Enter your phone number"
                              value={formData.phone}
                              onChange={(e) => {
                                const val = e.target.value.replace(
                                  /[^0-9]/g,
                                  "",
                                );
                                if (val.length <= 10) {
                                  handleInputChange("phone", val);
                                }
                              }}
                              disabled={!isAuthenticated}
                              className={`${!isAuthenticated
                                ? "opacity-50 cursor-not-allowed bg-gray-100"
                                : "transition-all duration-200 focus:ring-2 focus:ring-[#A4E635]/20 focus:border-[#A4E635]"
                                }`}
                            />
                          </div>
                        </div>

                      </div>
                    </div>

                    {/* Reward Code Section */}
                    <div className="border-t border-gray-200 pt-6">
                      <h3 className="text-lg font-medium mb-4">Promo Code</h3>
                      <div className="flex space-x-3 mb-3">
                        <Input
                          type="text"
                          placeholder="Enter your promo code"
                          value={formData.rewardCode}
                          onChange={(e) =>
                            handleInputChange("rewardCode", e.target.value)
                          }
                          disabled={!isAuthenticated}
                          className={`flex-1 ${!isAuthenticated
                            ? "opacity-50 cursor-not-allowed bg-gray-100"
                            : "bg-white"
                            }`}
                        />
                        <Button
                          onClick={handleApplyCode}
                          disabled={!isAuthenticated}
                          variant="outline"
                          className={`${!isAuthenticated
                            ? "opacity-50 cursor-not-allowed"
                            : "hover:bg-gray-50"
                            }`}
                        >
                          Apply Code
                        </Button>
                      </div>
                      {showPromoCodeMessage && (
                        <p className="text-xs text-red-600">Invalid promo code</p>
                      )}
                    </div>

                    {/* Error Display */}
                    {purchaseError && (
                      <div className="border-t border-gray-200 pt-6">
                        <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                          <h3 className="text-sm font-medium text-red-800 mb-2">
                            Order Processing Error
                          </h3>
                          <p className="text-sm text-red-700">{purchaseError}</p>
                          <p className="text-xs text-red-600 mt-2">
                            Please try again or contact support if the problem persists.
                          </p>
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>

              {/* Order Summary */}
              <div>
                <Card className="bg-white border-gray-200 sticky top-8">
                  <CardContent className="p-6">
                    <h2 className="text-xl font-semibold mb-6">Order Summary</h2>

                    {/* Order Items */}
                    <div className="space-y-4 mb-6">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Net Order Value</span>
                        <span className="text-neutral-900">
                          ₹{calculateSubtotal().toFixed(2)}
                        </span>
                      </div>

                      {calculateCharges() > 0 && (
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-600 flex items-center">
                            Charges
                          </span>
                          <span className="text-red-600">
                            +₹{calculateCharges().toFixed(2)}
                          </span>
                        </div>
                      )}

                      {calculateDiscount() > 0 && (
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-600">Discount</span>
                          <span className="text-green-600">
                            -₹{calculateDiscount().toFixed(2)}
                          </span>
                        </div>
                      )}

                      <div className="border-t border-gray-200 pt-4">
                        <div className="flex justify-between text-lg font-semibold">
                          <span>Total Order Value (Inc. all Taxes)</span>
                          <span className="text-brand-green select-none">
                            ₹{calculateTotal()}
                          </span>
                        </div>
                      </div>
                    </div>

                    <Button
                      className={`w-full py-3 mb-6 font-semibold ${isAuthenticated &&
                        formData.firstName &&
                        formData.lastName &&
                        formData.phone
                        ? "bg-brand-logo-green hover:bg-brand-green text-black"
                        : "bg-gray-300 hover:bg-gray-400 text-gray-600 cursor-not-allowed"
                        }`}
                      disabled={
                        !isAuthenticated ||
                        !formData.firstName ||
                        !formData.lastName ||
                        !formData.phone ||
                        isProcessingCheckout
                      }
                      onClick={handleProceedToPayment}
                    >
                      {isProcessingCheckout ? (
                        <div className="flex items-center justify-center space-x-2">
                          <div className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin"></div>
                          <span>Processing...</span>
                        </div>
                      ) : (
                        "Checkout Now →"
                      )}
                    </Button>

                    {/* Items in Cart */}
                    <div className="border-t border-gray-200 pt-6">
                      <h3 className="text-lg font-semibold mb-4">
                        {state.totalItems} Items in bag
                      </h3>
                      <div className="space-y-4">
                        {state.items.map((item) => (
                          <div
                            key={item.sku}
                            className="flex items-center space-x-3"
                          >
                            <div
                              className={`w-24 h-24 rounded-lg overflow-hidden flex-shrink-0 flex items-center justify-center ${!item.bg ? `bg-gradient-to-br from-gray-700 to-gray-800` : ""}`}
                              style={
                                item.bg
                                  ? { backgroundColor: item.bg }
                                  : undefined
                              }
                            >
                              {item.image ? (
                                <img
                                  src={item.image}
                                  alt={item.product_name}
                                  className="w-full h-full object-contain relative z-10 drop-shadow-lg rounded-lg"
                                />
                              ) : (
                                <div className="text-white text-sm font-medium relative z-10">
                                  {item.brand}
                                </div>
                              )}
                            </div>
                            <div className="flex-1 min-w-0">
                              <h4 className="font-medium text-neutral-900 text-sm truncate">
                                {item.product_name}
                              </h4>
                              <p className="text-xs text-gray-600">
                                Amount: ₹{item.amount}
                              </p>
                              <p className="text-xs text-gray-600">
                                Qty: {item.quantity}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
