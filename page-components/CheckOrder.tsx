"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Button } from "../components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import {
  CheckCircle,
  Copy,
  Download,
  ArrowLeft,
  Gift,
  Clock,
  AlertCircle,
  XCircle,
  Search,
  Loader2,
  Shield,
  Info,
} from "lucide-react";
import ShopNavigation from "../components/ShopNavigation";
import Footer from "../components/Footer";
import { useToast } from "../hooks/use-toast";
import { useErrorHandler } from "../hooks/useErrorHandler";
import { useApiError } from "../hooks/useApiError";
import { VoucherResponse, VoucherService } from "../services/voucherService";
import { orderSearchSchema, sanitizeOrderId } from "../lib/validation";
import { getBrandNameByRewardId, getRewardById } from "../services/rewardCacheService";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

// Extended interface for enhanced voucher data with cart items
interface EnhancedVoucherResponse extends VoucherResponse {
  cartItems?: Array<{
    reward_id: string;
    brand: string;
    product_name: string;
    image: string;
    amount: string;
    quantity: number;
  }>;
}

export default function CheckOrderPage() {
  const router = useRouter();
  const { toast } = useToast();
  const { handleApiError, handleGenericError } = useErrorHandler({
    showToast: true,
    showModal: false
  });
  const { handleApiCall } = useApiError();
  const [orderId, setOrderId] = useState("");
  const [voucherData, setVoucherData] =
    useState<EnhancedVoucherResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  // For SPA with Google OAuth, we don't need JWT authentication
  // The component will work with the existing OAuth flow

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "success":
        return <CheckCircle className="w-5 h-5 text-green-600" />;
      case "processing":
        return <Clock className="w-5 h-5 text-yellow-600" />;
      case "failed":
      case "refunded":
        return <XCircle className="w-5 h-5 text-red-600" />;
      default:
        return <AlertCircle className="w-5 h-5 text-gray-600" />;
    }
  };

  const getStatusBadgeVariant = (status: string) => {
    switch (status) {
      case "success":
        return "default";
      case "processing":
        return "secondary";
      case "failed":
      case "refunded":
        return "destructive";
      default:
        return "outline";
    }
  };

  const getStatusBadgeClass = (status: string) => {
    switch (status) {
      case "success":
        return "bg-green-100 text-green-800";
      case "processing":
        return "bg-yellow-100 text-yellow-800";
      case "failed":
      case "refunded":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  // Helper function to get brand name for a reward
  const getBrandName = (rewardId: string, cartItem?: any): string => {
    // First try to get from cached rewards (brand.name)
    const cachedBrandName = getBrandNameByRewardId(rewardId);
    if (cachedBrandName) {
      return cachedBrandName;
    }
    // Fallback to cartItem brand
    return cartItem?.brand || "Gift Voucher";
  };

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: "Copied!",
      description: `${label} copied to clipboard`,
    });
  };

  const downloadVoucherDetails = async () => {
    if (!voucherData) return;

    let tempContainer: HTMLDivElement | null = null;

    try {
      toast({
        title: "Generating PDF...",
        description: "Please wait while we create your order PDF",
      });

      // Create a temporary container for PDF content
      tempContainer = document.createElement("div");
      tempContainer.style.position = "absolute";
      tempContainer.style.left = "-9999px";
      tempContainer.style.top = "0";
      tempContainer.style.width = "800px";
      tempContainer.style.backgroundColor = "white";
      tempContainer.style.padding = "40px";
      tempContainer.style.fontFamily = "Arial, sans-serif";
      document.body.appendChild(tempContainer);

      const purchaseDate = new Date(parseInt(voucherData.created_at) * 1000);
      const formattedDate = purchaseDate.toLocaleDateString("en-IN", {
        year: "numeric",
        month: "long",
        day: "numeric",
      });
      const formattedTime = purchaseDate.toLocaleTimeString("en-IN", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      });

      // Create PDF content
      tempContainer.innerHTML = `
        <div style="text-align: center; justify-content: center; margin-bottom: 30px;">
          <div style="width: 60px; height: 60px; border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 16px; font-size: 32px; color: #059669; font-weight: bold;">✓</div>
          <h1 style="color: #059669; margin: 0 0 8px 0; font-size: 28px;">Order Details</h1>
          <p style="color: #6b7280; margin: 0; font-size: 16px;">Your order information and vouchers</p>
        </div>
        
        <div style="background: #f8fafc; border-radius: 8px; padding: 20px; margin-bottom: 20px;">
          <h2 style="color: #374151; margin: 0 0 16px 0; font-size: 20px;">Order Information</h2>
          <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
            <span style="color: #6b7280;">Order ID:</span>
            <span style="font-weight: bold; color: #374151;">${voucherData.order_id}</span>
          </div>
          <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
            <span style="color: #6b7280;">Reference:</span>
            <span style="font-weight: bold; color: #374151;">${voucherData.reference_no}</span>
          </div>
          <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
            <span style="color: #6b7280;">Purchase Date:</span>
            <span style="font-weight: bold; color: #374151;">${formattedDate}</span>
          </div>
          <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
            <span style="color: #6b7280;">Purchase Time:</span>
            <span style="font-weight: bold; color: #374151;">${formattedTime}</span>
          </div>
        </div>
        
        <div style="background: #f8fafc; border-radius: 8px; padding: 20px; margin-bottom: 20px;">
          <h2 style="color: #374151; margin: 0 0 16px 0; font-size: 20px;">Order Summary</h2>
          <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
            <span style="color: #6b7280;">Total Items:</span>
            <span style="font-weight: bold; color: #374151;">${voucherData.order.order_items.length}</span>
          </div>
          <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
            <span style="color: #6b7280;">Total Amount:</span>
            <span style="font-weight: bold; color: #374151;">₹${voucherData.order_amount}</span>
          </div>
          <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
            <span style="color: #6b7280;">Success Amount:</span>
            <span style="font-weight: bold; color: #059669;">₹${(parseFloat(voucherData.order_success_amount) / 100).toFixed(2)}</span>
          </div>
        </div>
        
        <div style="background: #f8fafc; border-radius: 8px; padding: 20px;">
          <h2 style="color: #374151; margin: 0 0 16px 0; font-size: 20px;">Your Order Items</h2>
          ${voucherData.order.order_items
            .map((item) => {
              const cartItem = voucherData.cartItems?.find(
                (cartItem) => cartItem.reward_id === item.reward_id,
              );
              const brandName = getBrandName(item.reward_id, cartItem);
              const productName = cartItem?.product_name || "";

              // Get status badge style
              let statusStyle = "";
              switch (item.status) {
                case "success":
                  statusStyle = "color: #166534;";
                  break;
                case "processing":
                  statusStyle = "color: #92400e;";
                  break;
                case "failed":
                case "refunded":
                  statusStyle = "color: #991b1b;";
                  break;
                default:
                  statusStyle = "color: #374151;";
              }

              return `
              <div style="border: 2px solid #e5e7eb; border-radius: 8px; padding: 16px; margin: 16px 0; background: white;">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px;">
                  <h3 style="margin: 0; color: #059669; font-size: 18px; font-weight: bold;">${brandName}</h3>
                  <span style="${statusStyle} padding: 4px 8px; border-radius: 9999px; font-size: 12px; font-weight: bold;">${item.status.toUpperCase()}</span>
                </div>
                
                <div style="text-align: center; background: linear-gradient(135deg, #f0fdf4, #dcfce7); padding: 16px; border-radius: 8px; margin-bottom: 16px;">
                  <div style="font-size: 24px; font-weight: bold; color: #166534;">₹${item.denomination}</div>
                  <div style="font-size: 14px; color: #6b7280;">${item.currency} Gift Voucher</div>
                  ${productName ? `<div style="font-size: 12px; color: #9ca3af; margin-top: 4px;">${productName}</div>` : ""}
                  <div style="font-size: 12px; color: #6b7280; margin-top: 4px;">Quantity: ${item.quantity}</div>
                </div>
                
                ${
                  item.vouchers.length > 0
                    ? item.vouchers
                        .map(
                          (voucher) => `
                  <div style="border: 1px solid #e5e7eb; border-radius: 6px; padding: 12px; margin: 12px 0; background: #f9fafb;">
                    <div style="margin-bottom: 12px;">
                      <div style="font-weight: bold; color: #374151; margin-bottom: 4px;">Voucher Code:</div>
                      <div style="background: #f3f4f6; padding: 8px; border-radius: 4px; font-family: monospace; font-size: 14px; word-break: break-all;">${voucher.code}</div>
                    </div>
                    
                    ${
                      voucher.pin
                        ? `
                    <div style="margin-bottom: 12px;">
                      <div style="font-weight: bold; color: #374151; margin-bottom: 4px;">PIN (Required for redemption):</div>
                      <div style="background: #fef3c7; border: 1px solid #f59e0b; padding: 8px; border-radius: 4px; font-family: monospace; font-size: 14px; color: #92400e;">${voucher.pin}</div>
                    </div>
                    `
                        : ""
                    }
                    
                    <div style="margin-bottom: 12px;">
                      <div style="font-weight: bold; color: #374151; margin-bottom: 4px;">Valid Until:</div>
                      <div style="background: #dbeafe; border: 1px solid #3b82f6; padding: 8px; border-radius: 4px; color: #1e40af; font-size: 14px;">${VoucherService.formatValidity(voucher.validity)}</div>
                    </div>
                  </div>
                `,
                        )
                        .join("")
                    : `
                  <div style="text-align: center; padding: 20px; color: #6b7280;">
                    ${
                      item.status === "processing"
                        ? "⏳ Vouchers are being generated. Please check back later."
                        : item.status === "failed" || item.status === "refunded"
                          ? "❌ Voucher generation failed. Please contact support."
                          : "⏸️ Voucher generation pending."
                    }
                  </div>
                `
                }
                
                ${
                  item.failed_reason
                    ? `
                  <div style="background: #fee2e2; border: 1px solid #fca5a5; padding: 8px; border-radius: 4px; margin-top: 12px;">
                    <div style="font-weight: bold; color: #991b1b; margin-bottom: 4px;">Failure Reason:</div>
                    <div style="color: #7f1d1d; font-size: 14px;">${item.failed_reason}</div>
                  </div>
                `
                    : ""
                }
                
                <div style="font-size: 12px; color: #6b7280; border-top: 1px solid #e5e7eb; padding-top: 8px;">
                  Reward ID: ${item.reward_id}
                </div>
              </div>
            `;
            })
            .join("")}
        </div>
        
        <div style="text-align: center; margin-top: 30px; color: #6b7280; font-size: 12px;">
          <p style="font-weight: bold; margin-bottom: 8px;">Important Notes:</p>
          <ul style="text-align: left; max-width: 600px; margin: 0 auto; padding-left: 20px;">
            <li>Please save your voucher codes in a safe place</li>
            <li>Voucher codes are case-sensitive and should be entered exactly as shown</li>
            <li>Check the validity date before using the vouchers</li>
            <li>For any issues, contact our support team with your Order ID</li>
            <li>Processing vouchers will be available once generation is complete</li>
          </ul>
        </div>
      `;

      // Convert to canvas
      const canvas = await html2canvas(tempContainer, {
        scale: 1,
        useCORS: true,
        allowTaint: true,
        backgroundColor: "#ffffff",
        width: 800,
        height: tempContainer.scrollHeight,
        logging: false,
        removeContainer: true,
      });

      // Remove temporary container
      if (tempContainer && document.body.contains(tempContainer)) {
        document.body.removeChild(tempContainer);
      }

      // Create PDF
      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF("p", "mm", "a4");
      const imgWidth = 210;
      const pageHeight = 295;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      let heightLeft = imgHeight;

      let position = 0;

      pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;

      while (heightLeft >= 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
      }

      // Save PDF
      pdf.save(`order_${voucherData.order_id}.pdf`);

      toast({
        title: "PDF Downloaded!",
        description: "Your order PDF has been saved successfully",
      });
    } catch (error) {
      console.error("Error generating PDF:", error);
      console.error("Error details:", {
        voucherData: !!voucherData,
        tempContainer: !!tempContainer,
        error: error.message,
        stack: error.stack,
      });

      // Clean up tempContainer if it exists
      if (tempContainer && document.body.contains(tempContainer)) {
        document.body.removeChild(tempContainer);
      }

      toast({
        title: "PDF Generation Failed",
        description:
          "There was an error generating your PDF. Please try again.",
        variant: "destructive",
      });
    }
  };

  const searchOrder = async () => {
    if (!orderId.trim()) {
      toast({
        title: "Order ID Required",
        description: "Please enter an order ID to search",
        variant: "destructive",
      });
      return;
    }

    // Validate and sanitize input
    const validation = orderSearchSchema.safeParse({ orderId: orderId.trim() });
    if (!validation.success) {
      toast({
        title: "Invalid Order ID",
        description: validation.error.errors[0].message,
        variant: "destructive",
      });
      return;
    }

    // Sanitize the order ID
    const sanitizedOrderId = sanitizeOrderId(orderId.trim());

    setIsLoading(true);
    setHasSearched(true);

    try {
      const data = await handleApiCall(
        () => fetch(`/api/orders/${sanitizedOrderId}`, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        }),
        {
          showErrorToast: true,
          context: { module: 'check-order', operation: 'fetch-order', orderId: sanitizedOrderId },
          onError: (error) => {
            console.error('Failed to fetch order:', error);
          }
        }
      );

      if (data) {
        // Handle the new API response structure - data is nested under 'data' property
        const orderData = (data as any)?.data || data;
        console.log('📦 [CHECK-ORDER] Raw API response:', data);
        console.log('📦 [CHECK-ORDER] Order data extracted:', orderData);
        
        setVoucherData(orderData);

        toast({
          title: "Order Found!",
          description: "Order details loaded successfully",
        });
      }
    } catch (error) {
      console.error("Error searching order:", error);
      setVoucherData(null);
      
      // Handle errors with centralized error handling
      handleGenericError(
        error instanceof Error ? error : new Error("Failed to fetch order details"),
        { module: 'check-order', operation: 'search-order', orderId: sanitizedOrderId }
      );
      
      toast({
        title: "Order Not Found",
        description:
          error instanceof Error
            ? error.message
            : "Failed to fetch order details",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const totalVouchers =
    voucherData?.order.order_items.reduce(
      (total, item) => total + item.vouchers.length,
      0,
    ) || 0;

  const successfulItems =
    voucherData?.order.order_items.filter(
      (item) => item.status === "success",
    ) || [];
  const processingItems =
    voucherData?.order.order_items.filter(
      (item) => item.status === "processing",
    ) || [];
  const failedItems =
    voucherData?.order.order_items.filter((item) => item.status === "failed") ||
    [];

  return (
    <>
      <ShopNavigation />
      <div className="bg-neutral-50 min-h-screen">
        <div className="pt-8">
          <div className="container mx-auto px-4 py-8">
            {/* Header */}
            <>
              <div className="text-center mb-8">
                <h1 className="text-3xl font-bold text-neutral-900 mb-2">
                  Check Order Status
                </h1>
                <p className="text-gray-600 text-lg">
                  Enter your order ID to view order details and vouchers
                </p>
              </div>

              {/* Search Form */}
              <Card className="max-w-md mx-auto mb-8">
                <CardContent className="p-6">
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="orderId" className="text-sm font-medium">
                        Order ID
                      </Label>
                      <Input
                        id="orderId"
                        type="text"
                        placeholder="Enter your order ID"
                        value={orderId}
                        onChange={(e) => setOrderId(e.target.value)}
                        onKeyPress={(e) => e.key === "Enter" && searchOrder()}
                        className="mt-1"
                        maxLength={100}
                      />
                      <p className="text-xs text-gray-500 mt-1">
                        Only alphanumeric characters, hyphens, and underscores allowed
                      </p>
                    </div>
                    <Button
                      onClick={searchOrder}
                      disabled={isLoading || !orderId.trim()}
                      className="w-full flex items-center gap-2 bg-brand-logo-green hover:bg-brand-green text-black"
                    >
                      {isLoading ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : (
                        <Search className="w-4 h-4" />
                      )}
                      {isLoading ? "Searching..." : "Search Order"}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </>
            {/* Results */}
            {hasSearched && !isLoading && !voucherData && (
              <Card className="max-w-md mx-auto mb-8">
                <CardContent className="p-6 text-center">
                  <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    Order Not Found
                  </h3>
                  <p className="text-gray-600">
                    No order found with the provided Order ID. Please check the
                    ID and try again.
                  </p>
                </CardContent>
              </Card>
            )}

            {voucherData && (
              <>
                {/* Header */}
                <div className="text-center mb-8">
                  <div className="flex justify-center mb-4">
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
                      <CheckCircle className="w-10 h-10 text-green-600" />
                    </div>
                  </div>
                  <h2 className="text-2xl font-bold text-neutral-900 mb-2">
                    Order Found!
                  </h2>
                  <p className="text-gray-600 text-lg">
                    Order details and vouchers
                  </p>
                  <div className="flex flex-wrap justify-center gap-4 mt-4">
                    <Badge variant="secondary" className="text-sm">
                      Order ID: {voucherData.order_id}
                    </Badge>
                    <Badge variant="secondary" className="text-sm">
                      Reference: {voucherData.reference_no}
                    </Badge>
                    <Badge variant="secondary" className="text-sm">
                      Total Amount: ₹{voucherData.order_amount}
                    </Badge>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap justify-center gap-4 mb-8">
                  <Button
                    onClick={() => router.push("/shop/e-vouchers")}
                    variant="outline"
                    className="flex items-center gap-2"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    Continue Shopping
                  </Button>
                  {/* <Button
                    onClick={downloadVoucherDetails}
                    className="flex items-center gap-2 bg-brand-logo-green hover:bg-brand-green text-black"
                  >
                    <Download className="w-4 h-4" />
                    Download Order Details (PDF)
                  </Button> */}
                  <Button
                    onClick={() => router.push("/check-order")}
                    variant="outline"
                    className="flex items-center gap-2"
                  >
                    <Search className="w-4 h-4" />
                    Check Another Order
                  </Button>
                </div>

                {/* Order Items */}
                <div className={`grid gap-6 max-w-7xl mx-auto ${
                  voucherData.order.order_items.length === 1 
                    ? 'grid-cols-1 max-w-xl' 
                    : voucherData.order.order_items.length === 2 
                      ? 'grid-cols-1 md:grid-cols-2 max-w-4xl' 
                      : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
                }`}>
                  {voucherData.order.order_items.map((item, itemIndex) => (
                    <Card
                      key={itemIndex}
                      className={`bg-white border-2 hover:shadow-lg transition-shadow duration-200 ${
                        item.status === "failed" || item.status === "refunded"
                          ? "border-red-200"
                          : item.status === "processing"
                            ? "border-yellow-200"
                            : "border-green-200"
                      }`}
                    >
                      <CardHeader className="pb-4">
                        <div className="flex items-center justify-between">
                          <CardTitle className="text-lg flex items-center gap-2 flex-1">
                            <Gift className="w-5 h-5 text-brand-logo-green" />
                            <span className="truncate">
                              {(() => {
                                // Find the corresponding cart item to get brand name
                                const cartItem = voucherData.cartItems?.find(
                                  (cartItem) =>
                                    cartItem.reward_id === item.reward_id,
                                );
                                return getBrandName(item.reward_id, cartItem);
                              })()}
                            </span>
                            <Dialog>
                              <DialogTrigger asChild>
                                <Button
                                  variant="outline"
                                  size="sm"
                                  className="h-8 w-8 p-0 ml-2 text-neutral-600 hover:text-neutral-900 hover:bg-neutral-100 flex-shrink-0"
                                  onClick={(e) => e.stopPropagation()}
                                >
                                  <Info className="h-4 w-4" />
                                  <span className="sr-only">View info</span>
                                </Button>
                              </DialogTrigger>
                              <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                                {(() => {
                                  const reward = getRewardById(item.reward_id);
                                  const cartItem = voucherData.cartItems?.find(
                                    (cartItem) =>
                                      cartItem.reward_id === item.reward_id,
                                  );
                                  const productName = reward?.display_parameters?.name || cartItem?.product_name || getBrandName(item.reward_id, cartItem);
                                  const brandName = reward?.brand?.name || getBrandName(item.reward_id, cartItem);
                                  const category = reward?.categories?.[0] || "General";
                                  
                                  return (
                                    <>
                                      <DialogHeader>
                                        <DialogTitle className="text-2xl">
                                          {productName}
                                        </DialogTitle>
                                        <DialogDescription>
                                          {brandName} • {category}
                                        </DialogDescription>
                                      </DialogHeader>
                                      <div className="space-y-6 mt-4">
                                        {/* Description */}
                                        <div>
                                          <h4 className="font-semibold text-neutral-900 mb-2">
                                            Description
                                          </h4>
                                          {reward?.display_parameters?.description &&
                                          reward.display_parameters.description.trim() ? (
                                            <div
                                              className="text-sm text-neutral-700 [&_p]:mb-2 [&_ul]:list-disc [&_ul]:ml-5 [&_ol]:list-decimal [&_ol]:ml-5 [&_li]:mb-1 [&_strong]:font-semibold"
                                              dangerouslySetInnerHTML={{
                                                __html: reward.display_parameters.description,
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
                                          {reward?.display_parameters?.redemption_channels &&
                                          Array.isArray(
                                            reward.display_parameters.redemption_channels,
                                          ) &&
                                          reward.display_parameters.redemption_channels.length > 0 ? (
                                            <div className="flex flex-wrap gap-2">
                                              {reward.display_parameters.redemption_channels.map(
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
                                          {reward?.display_parameters?.redemption_instructions ? (
                                            <div
                                              className="text-sm text-neutral-700 [&_p]:mb-2 [&_ul]:list-disc [&_ul]:ml-5 [&_ol]:list-decimal [&_ol]:ml-5 [&_li]:mb-1 [&_strong]:font-semibold"
                                              dangerouslySetInnerHTML={{
                                                __html:
                                                  reward.display_parameters.redemption_instructions,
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
                                          {reward?.display_parameters?.redemption_url &&
                                          reward.display_parameters.redemption_url.trim() ? (
                                            <a
                                              href={reward.display_parameters.redemption_url}
                                              target="_blank"
                                              rel="noopener noreferrer"
                                              className="text-sm text-green-600 hover:text-green-800 underline break-all"
                                            >
                                              {reward.display_parameters.redemption_url}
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
                                          {reward?.display_parameters?.terms ? (
                                            <div
                                              className="text-sm text-neutral-700 [&_p]:mb-2 [&_ul]:list-disc [&_ul]:ml-5 [&_ol]:list-decimal [&_ol]:ml-5 [&_li]:mb-1 [&_strong]:font-semibold"
                                              dangerouslySetInnerHTML={{
                                                __html: reward.display_parameters.terms,
                                              }}
                                            />
                                          ) : (
                                            <p className="text-sm text-neutral-500 italic">
                                              No terms and conditions available
                                            </p>
                                          )}
                                        </div>
                                      </div>
                                    </>
                                  );
                                })()}
                              </DialogContent>
                            </Dialog>
                          </CardTitle>
                          <Badge
                            variant={getStatusBadgeVariant(item.status)}
                            className={getStatusBadgeClass(item.status)}
                          >
                            {item.status}
                          </Badge>
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        {/* Amount */}
                        <div className="text-center py-4 bg-gradient-to-r from-brand-logo-green/10 to-brand-green/10 rounded-lg">
                          <div className="text-3xl font-bold text-neutral-900">
                            ₹{item.denomination}
                          </div>
                          <div className="text-sm text-gray-600">
                            {item.currency} Gift Voucher
                          </div>
                          {(() => {
                            const cartItem = voucherData.cartItems?.find(
                              (cartItem) =>
                                cartItem.reward_id === item.reward_id,
                            );
                            return cartItem?.product_name ? (
                              <div className="text-xs text-gray-500 mt-1">
                                {cartItem.product_name}
                              </div>
                            ) : null;
                          })()}
                          <div className="text-xs text-gray-500 mt-1">
                            Quantity: {item.quantity}
                          </div>
                        </div>

                        {/* Vouchers */}
                        {item.vouchers.length > 0 ? (
                          item.vouchers.map((voucher, voucherIndex) => (
                            <div
                              key={voucherIndex}
                              className="space-y-4 border border-gray-200 rounded-lg p-4 bg-gray-50"
                            >
                              {/* Voucher Code */}
                              <div className="space-y-2">
                                <label className="text-sm font-medium text-gray-700">
                                  Voucher Code
                                </label>
                                <div className="flex items-center space-x-2">
                                  <div className="flex-1 p-3 bg-gray-50 border rounded-lg font-mono text-sm break-all">
                                    {voucher.code}
                                  </div>
                                  <Button
                                    size="sm"
                                    variant="outline"
                                    onClick={() =>
                                      copyToClipboard(
                                        voucher.code,
                                        "Voucher code",
                                      )
                                    }
                                  >
                                    <Copy className="w-4 h-4" />
                                  </Button>
                                </div>
                              </div>

                              {/* PIN (if available) */}
                              {voucher.pin && (
                                <div className="space-y-2">
                                  <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                                    <span>PIN</span>
                                    <Badge
                                      variant="secondary"
                                      className="text-xs"
                                    >
                                      Required for redemption
                                    </Badge>
                                  </label>
                                  <div className="flex items-center space-x-2">
                                    <div className="flex-1 p-3 bg-yellow-50 border border-yellow-200 rounded-lg font-mono text-sm text-yellow-800">
                                      {voucher.pin}
                                    </div>
                                    <Button
                                      size="sm"
                                      variant="outline"
                                      onClick={() =>
                                        copyToClipboard(voucher.pin, "PIN")
                                      }
                                    >
                                      <Copy className="w-4 h-4" />
                                    </Button>
                                  </div>
                                </div>
                              )}

                              {/* Validity */}
                              <div className="space-y-2">
                                <label className="text-sm font-medium text-gray-700">
                                  Valid Until
                                </label>
                                <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg text-sm text-blue-800">
                                  {VoucherService.formatValidity(
                                    voucher.validity,
                                  )}
                                </div>
                              </div>
                            </div>
                          ))
                        ) : (
                          <div className="text-center py-8 text-gray-500">
                            {item.status === "processing" ? (
                              <div className="flex flex-col items-center gap-2">
                                <Clock className="w-8 h-8 text-yellow-500" />
                                <p className="text-sm">
                                  Vouchers are being generated
                                </p>
                                <p className="text-xs">
                                  Please check back later
                                </p>
                              </div>
                            ) : item.status === "failed" || item.status === "refunded" ? (
                              <div className="flex flex-col items-center gap-2">
                                <XCircle className="w-8 h-8 text-red-500" />
                                <p className="text-sm">
                                  Voucher generation failed
                                </p>
                                <p className="text-xs">
                                  Please contact support for further assistance
                                </p>
                              </div>
                            ) : (
                              <div className="flex flex-col items-center gap-2">
                                <AlertCircle className="w-8 h-8 text-gray-500" />
                                <p className="text-sm">
                                  Voucher generation pending
                                </p>
                              </div>
                            )}
                          </div>
                        )}

                        {/* Failure Reason */}
                        {item.failed_reason && (
                          <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                            <div className="text-sm font-medium text-red-800 mb-1">
                              Failure Reason:
                            </div>
                            <div className="text-xs text-red-700">
                              {item.failed_reason}
                            </div>
                          </div>
                        )}

                        {/* Reward ID */}
                        <div className="text-xs text-gray-500 border-t pt-2">
                          Reward ID: {item.reward_id}
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
                 {/* Status Summary */}
                 {/* <div className="my-8">
                  <Card className="bg-white border-gray-200 max-w-4xl mx-auto">
                    <CardContent className="p-6">
                      <h3 className="text-lg font-semibold mb-4">
                        Order Status Summary
                      </h3>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="text-center p-4 bg-green-50 rounded-lg">
                          <div className="text-2xl font-bold text-green-600">
                            {successfulItems.length}
                          </div>
                          <div className="text-sm text-green-700">
                            Successful
                          </div>
                        </div>
                        <div className="text-center p-4 bg-yellow-50 rounded-lg">
                          <div className="text-2xl font-bold text-yellow-600">
                            {processingItems.length}
                          </div>
                          <div className="text-sm text-yellow-700">
                            Processing
                          </div>
                        </div>
                        <div className="text-center p-4 bg-red-50 rounded-lg">
                          <div className="text-2xl font-bold text-red-600">
                            {failedItems.length}
                          </div>
                          <div className="text-sm text-red-700">Failed</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div> */}

                {/* Summary */}
                <div className="mt-8 text-center">
                  <Card className="bg-white border-gray-200 max-w-md mx-auto">
                    <CardContent className="p-6">
                      <h3 className="text-lg font-semibold mb-4">
                        Order Summary
                      </h3>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span>Total Items:</span>
                          <span className="font-medium">
                            {voucherData.order.order_items.length}
                          </span>
                        </div>
                        {/* <div className="flex justify-between">
                          <span>Successful Vouchers:</span>
                          <span className="font-medium text-green-600">
                            {totalVouchers}
                          </span>
                        </div> */}
                        <div className="flex justify-between">
                          <span>Total Amount:</span>
                          <span className="font-medium">
                            ₹{voucherData.order_amount}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span>Success Amount:</span>
                          <span className="font-medium text-green-600">
                            ₹{(parseFloat(voucherData.order_success_amount) / 100).toFixed(2)}
                          </span>
                        </div>
                        <div className="flex justify-between pt-2 border-t">
                          <span>Order Date:</span>
                          <span className="font-medium">
                            {new Date(
                              parseInt(voucherData.created_at) * 1000,
                            ).toLocaleDateString("en-IN")}
                          </span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Important Notes */}
                <div className="mt-8">
                  <Card className="bg-yellow-50 border-yellow-200">
                    <CardContent className="p-6">
                      <h3 className="text-lg font-semibold mb-4 text-yellow-800">
                        Important Notes
                      </h3>
                      <ul className="space-y-2 text-sm text-yellow-700">
                        <li>
                          • Please save your voucher codes in a safe place
                        </li>
                        <li>
                          • Voucher codes are case-sensitive and should be
                          entered exactly as shown
                        </li>
                        <li>
                          • Check the validity date before using the vouchers
                        </li>
                        <li>
                          • For any issues, contact our support team with your
                          Order ID
                        </li>
                        <li>
                          • Processing vouchers will be available once
                          generation is complete
                        </li>
                        <li>
                          • Failed vouchers will be refunded automatically
                        </li>
                      </ul>
                    </CardContent>
                  </Card>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
