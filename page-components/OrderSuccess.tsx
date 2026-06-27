"use client";

import React, { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "../components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { CheckCircle, Copy, Download, ArrowLeft, Gift, Clock, AlertCircle, XCircle, Info } from "lucide-react";
import ShopNavigation from "../components/ShopNavigation";
import Footer from "../components/Footer";
import { useToast } from "../hooks/use-toast";
import { VoucherResponse, VoucherService } from "../services/voucherService";
import { useCart } from "../contexts/CartContext";
import { getBrandNameByRewardId, getRewardById } from "../services/rewardCacheService";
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
  customer_details?: {
    first_name: string;
    last_name: string;
    email: string;
    phone: string;
  };
}

export default function OrderSuccessPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { toast } = useToast();
  const { clearCart } = useCart();
  const [voucherData, setVoucherData] = useState<EnhancedVoucherResponse | null>(null);

  useEffect(() => {
    // Get voucher data from URL search params
    const voucherDataParam = searchParams?.get("voucherData");
    if (voucherDataParam) {
      try {
        const parsedData = JSON.parse(decodeURIComponent(voucherDataParam));
        console.log("📥 [ORDER-SUCCESS] Parsed voucher data:", parsedData);
        
        // If voucher_data exists in the response, use it as the main data
        // Otherwise, use the parsed data directly
        let voucherDataFromResponse = parsedData.voucher_data || parsedData;
        
        // Handle the case where voucher service returns {status: 1, data: {...}}
        if (voucherDataFromResponse.status === 1 && voucherDataFromResponse.data) {
          console.log("📥 [ORDER-SUCCESS] Handling successful voucher service response");
          voucherDataFromResponse = voucherDataFromResponse.data;
        }
        
        // Handle different data structures for successful and failed voucher generation
        let finalVoucherData;
        
        if (voucherDataFromResponse.status === 'failed' && !voucherDataFromResponse.order) {
          // This is a failed voucher case - create a proper structure from the payment data
          console.log("📥 [ORDER-SUCCESS] Handling failed voucher case");
          
          // Extract order details from the payment data
          const paymentOrderId = parsedData.order_id;
          const paymentAmount = parsedData.amount;
          const customerDetails = parsedData.customer_details;
          
          // For failed vouchers, we need to check if there's a voucher order ID in the error details
          let voucherOrderId = voucherDataFromResponse.order_id;
          
          // If no voucher order ID, generate one or use payment order ID
          if (!voucherOrderId) {
            voucherOrderId = `voucher_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
          }
          
          // Extract voucher amount from the voucher data if available
          let voucherAmount = paymentAmount; // fallback to payment amount
          if (voucherDataFromResponse.order_amount) {
            voucherAmount = parseInt(voucherDataFromResponse.order_amount);
          } else if (voucherDataFromResponse.order?.order_items?.[0]?.denomination) {
            voucherAmount = parseInt(voucherDataFromResponse.order.order_items[0].denomination);
          }
          
          // Create a proper voucher response structure for failed vouchers
          finalVoucherData = {
            order_id: voucherOrderId,
            entity: 'orders',
            reference_no: paymentOrderId,
            status: 'failed',
            created_at: Math.floor(Date.now() / 1000).toString(),
            order_amount: voucherAmount.toString(),
            order_success_amount: '0',
            order: {
              entity: 'collection',
              count: 1,
              order_items: [{
                reward_id: 'unknown',
                reward_type: 'gift_card',
                denomination: voucherAmount.toString(),
                currency: 'INR',
                quantity: 1,
                status: 'failed',
                created_at: Math.floor(Date.now() / 1000).toString(),
                updated_at: Math.floor(Date.now() / 1000).toString(),
                vouchers: [],
                interval: '',
                failed_reason: voucherDataFromResponse.error || 'Voucher generation failed'
              }]
            },
            error: voucherDataFromResponse.error,
            // Include customer details for display
            customer_details: customerDetails,
            // Include cart items for product name display
            cartItems: parsedData.cartItems || []
          };
        } else {
          // Normal voucher response structure
          finalVoucherData = {
            ...voucherDataFromResponse,
            order_id: voucherDataFromResponse.order_id || parsedData.order_id,
            reference_no: parsedData.order_id || voucherDataFromResponse.reference_no,
            // Include cart items for product name display
            cartItems: parsedData.cartItems || []
          };
        }
        
        console.log("📥 [ORDER-SUCCESS] Final voucher data:", finalVoucherData);
        
        setVoucherData(finalVoucherData);

        // Clear cart after successful voucher data parsing
        clearCart();
      } catch (error) {
        console.error("Error parsing voucher data:", error);
        router.push("/shop/e-vouchers");
      }
    } else {
      // Redirect if no voucher data
      router.push("/shop/e-vouchers");
    }
  }, [searchParams, router]); // Removed clearCart from dependencies to prevent infinite loop

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: "Copied!",
      description: `${label} copied to clipboard`,
    });
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "success":
        return <CheckCircle className="w-5 h-5 text-green-600" />;
      case "processing":
        return <Clock className="w-5 h-5 text-yellow-600" />;
      case "failed":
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

  const downloadVoucherDetails = async () => {
    console.log('Download button clicked, voucherData:', voucherData);
    if (!voucherData) return;

    let tempContainer: HTMLDivElement | null = null;

    try {
      toast({
        title: "Generating Image...",
        description: "Please wait while we create your voucher image",
      });

      // Create a temporary container for image content
      tempContainer = document.createElement('div');
      tempContainer.style.position = 'absolute';
      tempContainer.style.left = '-9999px';
      tempContainer.style.top = '0';
      tempContainer.style.width = '1400px';
      tempContainer.style.backgroundColor = 'white';
      tempContainer.style.padding = '60px';
      tempContainer.style.fontFamily = 'Arial, sans-serif';
      document.body.appendChild(tempContainer);

      const purchaseDate = new Date(parseInt(voucherData.created_at) * 1000);
      const formattedDate = purchaseDate.toLocaleDateString('en-IN', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      });
      const formattedTime = purchaseDate.toLocaleTimeString('en-IN', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
      });

      // Create content matching email template styling (using tables for html2canvas compatibility)
      tempContainer.innerHTML = `
        <!-- Neon Top Bar -->
        <div style="height: 6px; background: #11d459; margin: -40px -40px 24px -40px;"></div>
        
        <!-- Header with Logo -->
        <table cellpadding="0" cellspacing="0" border="0" width="100%" style="margin-bottom: 24px;">
          <tr>
            <td style="vertical-align: middle;">
              <table cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td style="width: 64px; height: 64px; border-radius: 16px; text-align: center; vertical-align: middle; padding: 0;">
                    <img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAMgAAADICAMAAACahl6sAAAACXBIWXMAABYlAAAWJQFJUiTwAAACnVBMVEVHcEz///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////+v48CVAAAA3nRSTlMAAQIDBAUGBwgJCgsMDQ4PEBESExQVFhcYGRobHB0eHyAhIiMkJSYnKCkqKywtLjAyMzU3ODk6Oz0+P0BBQ0RGR0hJS0xNTk9QUVJVVldYWVpdXl9gY2RmZ2hpamtsbW5wcXJ0dXZ3ent8fX5/gISFhoeJiouMjY6RkpOWl5iam5ydnp+goaKjpKWmp6ipra6vsLGys7S1tre5uru8vb6/wMHCw8TFxsfIycrLzM3Oz9DR0tPU1dbX2Nna29zd3t/g4eLj5OXn6Onq6+zt7u/w8fLz9PX29/j5+vv8/f7z+qseAAAGzElEQVR42u3b+VdUZRjA8QcZZBFMwA3FBUM0A3fBBZe0jMzSJC1NM0ltMcklLcUCc0vNLUHJLFQ0UUGghBQXRNZhGUfuDMzG87c044g4nRzee+e9c9/7Ot/f5sw57zmf85z3vu+551ygXdCMby5WabXautraB5WV9yoqKv4pKysrvW7v6mVnf54/97hLzp9X7H+VlJWVV1TcrXxQW6dtftjaZu7oEB6c2/paBChV4uEmpJc+f2UUKFHIp/VIt47CxYHg9SJ2WZB6xl2DwMv13Y+ydDYevFq/gyhTRRPAi/U/hLJVMh68VtRRlLGiceClBh1DWSv0kiT6JMrctQSvOLJR9griQfaGnUIvVDAGZC72DHqlC3Ega3F56KXOyyoZnY/21C/pdKhd0uVQt4TAQVsyig8H4uV4PhyOk5EPh12SAFQbeQEV6to4oFhsHrpJPXfhYWfxf1ObZGguPid1Sdzd29UkUd6BWDyBDwdiiceSqBPIRKVTwKP6H0VGKk8ED+p7CJmpPAkkF3EAiWJdErEPmermND4ciLemg4TC96KI2JX0yUIGuzUVRBaWgUxWPhlE1es7G7LZ9QRRjm+tyGp50Xw4EH8MBcKCt7PswPZPSB1bLCgtQ3H2sWPHc3JyTv9q7/c/nOVdyHfTxYKCgitlOhRRKRAVuFmiw5Y7t2+Av0ajCQzoGWgvOORJoe4Ke8negMnp1UicHkjqudGEkrJsDwcPmngeSTPL6rBuDQaPiiukCQmU6sDve4GHvSmQQmScB2aFg6eFnCaFyDcPa0Yf8Lw0Uoh8+3xbL6DQPBMdSHC6RId5czDQKNlICpHnHGzbEAQKQKg7jOsDgCFIiFSHYZ0GvAzpcHff3S7RIaRpwNsQlOHerl/lD9SaakCyZHAs9wN6JZFCqDt0y/yAIUioZMdSP2AIErqDgoMBSO+dNukOhiB9Mik4GICEZ6F0B0OQiL0d7DjIIfTet7c4HOxAIqU6mlMBGIL0+0m6gyVI1BHpDpYgg49Ld7AEiT4p3cESJDpbuoMlyBAKDhYgw3JZdJBDGHeIhgyV6tC9DyxBonOk3xNZgkRns+oQBxnwC7MOUZDQPew6xED8Prex6xADmd7IsEMEJFTiBtF/6AdMQebpUUrCSj9gC5KJUjKk+QNjkHKUkHGdBliDtDLtEAHpQNG1feZwqB9i3hgAjhiDmFFklq+DwBFrEJNYx5ZgcMYYxCjSsbXTwRpEYHkeYiCtTDtEQHRInvlZh4ohZpfnlXohtm0u82AN0oSk/dwbXGIMokXCykeBS2qFWFcAecFj3lqzeUdGZmZm1r7/tHvT4lhFISUDgbSBH+TWmd3stXubBikI2QaEad4ptGE3/TaCPqQOibIuBLJ6pJEcsQdDgKwpraSQWiTq0WQga0YzEmR8A8iapKcM0SYQDiQLicr0YxwSWYxEFYYrBGkcC0SNqEKiqmIYh4yqQ6LqRzMOGVnLOKRlPBAVW+OD+CAvJuThRE4g+kk+iA/ig7irNZETiCGJbYiJF4hAG/JyNSeQmPs+iIeQeiTKOJ11iJYQkuyD+CA+iA/igygAaZvFCaR9Di+Q2T4I3xDtGE4gTfG0IY0KQV6lDdH5IHxDhvMCGXqXE8iQO6xD5nACMc3jBfL6CwaJruAEEnXTB/FBZIEMLOcE0v/GCwZpHss4JLIUidKNB6KSBIUgESVIVNtsIGqhVSFIeDGStR6I2oEKQV4qRLLyw4GguLtKQXpfRbLMK6D7gn5ApSBBZ5CwmrndL7bBpBgEMpC02tWR4LZXskyoHCTVhqRZrqS/PTM5eWrS4xIndZWYlDTt3Z2ViApCYm6jiKxtRqPBmaDvSjAIBiuiKEgTZQikoxIJoKUNGV6ELqkWAjOq8NnUC4EUlzVVDIElLdiVmiGwQsCnqRriv8aAnakaAv5rjfgkdUNA84UJnakcAj2/eiJRO+SpRPWQTon6IRD4pREROYCAZp0RkQcIaNYa+ICA/xqBD4hDwgfEIeED4pDwAXFI+IA4JHxAHBI+IA4JHxCHhA+IQ8IHBPw/fsQHBHqsauUDYpfo+YBAj2U6lCsDDQh5S1tQpnTehUBqM8rTbWhAoswpQKUlMklOwB0kyrIA6PReI8qQ5SM4QjiR+UCpRXVIvxsxkPKI9Ht2WqVUI+2sqwGC9yBJl8KBWrP+QsodDAOAERex+xrmA8VGH25HilkORDmXzbGg+4RTM/2AZiGLzwlIqfai5aHgLDLtar1W26hzrUWr1TbU1tTcv3NqURjQLmLB7r91NrSZzSaDILTqHDVqndXXPK/aBq1LDdVF+1MHP17wXznMVipT+6jnAAAAAElFTkSuQmCC" alt="Nabu Logo" style="width: 100%; height: 100%; object-fit: contain; border-radius: 16px;" />
                  </td>
                  <td style="padding-left: 16px; vertical-align: middle;">
                    <span style="font-size: 32px; font-weight: 700; color: #111827; letter-spacing: -0.5px;">Nabu</span>
                  </td>
                </tr>
              </table>
            </td>
            <td align="right" style="vertical-align: middle;">
              <div style="background-color: #caf740; padding: 10px 20px; border-radius: 24px; display: inline-block;">
                <span style="font-size: 14px; color: #000; font-weight: 700; text-transform: uppercase; letter-spacing: 0.5px;">Order Confirmation</span>
              </div>
            </td>
          </tr>
        </table>
        
        <!-- Success Message -->
        <div style="text-align: center; margin-bottom: 32px;">
          <div style="width: 100px; height: 100px; background: #d1fae5; border-radius: 50%; margin: 0 auto 24px; line-height: 100px; text-align: center;">
            <span style="font-size: 50px; color: #059669; font-weight: bold;">✓</span>
          </div>
          <h1 style="color: #111827; margin: 0 0 12px 0; font-size: 42px; font-weight: 700;">Order Successful!</h1>
          <p style="color: #6b7280; margin: 0; font-size: 20px; line-height: 1.6;">Your vouchers have been generated successfully</p>
        </div>
        
        <!-- Order Info Cards -->
        <table cellpadding="0" cellspacing="0" border="0" width="100%" style="margin-bottom: 32px;">
          <tr>
            <td style="width: 33.33%; padding-right: 8px;" valign="top">
              <div style="background-color: #f9fafb; border-radius: 16px; padding: 24px; border: 1px solid #e5e7eb;">
                <div style="font-size: 13px; color: #6b7280; font-weight: 600; text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 8px;">Order ID</div>
                <div style="font-family: 'Courier New', Courier, monospace; font-size: 15px; color: #111827; font-weight: 700; word-wrap: break-word;">${voucherData.order_id}</div>
              </div>
            </td>
            <td style="width: 33.33%; padding-left: 8px; padding-right: 8px;" valign="top">
              <div style="background-color: #f9fafb; border-radius: 16px; padding: 24px; border: 1px solid #e5e7eb;">
                <div style="font-size: 13px; color: #6b7280; font-weight: 600; text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 8px;">Order Date</div>
                <div style="font-size: 18px; color: #111827; font-weight: 700;">${formattedDate}</div>
              </div>
            </td>
            <td style="width: 33.33%; padding-left: 8px;" valign="top">
              <div style="background-color: #f9fafb; border-radius: 16px; padding: 24px; border: 1px solid #e5e7eb;">
                <div style="font-size: 13px; color: #6b7280; font-weight: 600; text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 8px;">Items</div>
                <div style="font-size: 18px; color: #111827; font-weight: 700;">${voucherData.order.order_items.length}</div>
              </div>
            </td>
          </tr>
        </table>
        
        <!-- Vouchers Section -->
        <div style="background: #f0fdf4; border-radius: 16px; padding: 32px; border-left: 4px solid #10b981; margin-bottom: 32px;">
          <h2 style="margin: 0 0 8px 0; font-size: 24px; line-height: 1.3; color: #111827; font-weight: 700;">Your Vouchers</h2>
          <p style="margin: 0 0 24px 0; font-size: 16px; color: #6b7280;">Keep these codes safe and confidential</p>
          
          ${voucherData.order.order_items.map((item) => {
            const cartItem = voucherData.cartItems?.find(
              cartItem => cartItem.reward_id === item.reward_id
            );
            const brandName = getBrandName(item.reward_id, cartItem);
            const productName = cartItem?.product_name || "";

            // Get status styling
            let statusBadgeStyle = "";
            let statusContainerStyle = "";
            switch (item.status) {
              case "success":
                statusBadgeStyle = "display: inline-block; padding: 4px 12px; border-radius: 12px; font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.5px; background-color: #d1fae5; color: #065f46;";
                break;
              case "processing":
                statusBadgeStyle = "display: inline-block; padding: 4px 12px; border-radius: 12px; font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.5px; background-color: #fef3c7; color: #92400e;";
                statusContainerStyle = "background-color: #fffbeb; border-radius: 8px; padding: 12px; border-left: 3px solid #f59e0b;";
                break;
              case "failed":
                statusBadgeStyle = "display: inline-block; padding: 4px 12px; border-radius: 12px; font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.5px; background-color: #fee2e2; color: #991b1b;";
                statusContainerStyle = "background-color: #fef2f2; border-radius: 8px; padding: 12px; border-left: 3px solid #ef4444;";
                break;
              default:
                statusBadgeStyle = "display: inline-block; padding: 4px 12px; border-radius: 12px; font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.5px; background-color: #f3f4f6; color: #374151;";
            }

            return `
              <!-- Voucher Card -->
              <div style="background-color: #ffffff; border-radius: 16px; padding: 28px; margin-bottom: 20px; border: 1px solid #e5e7eb;">
                <!-- Brand & Amount Row -->
                <table cellpadding="0" cellspacing="0" border="0" width="100%" style="margin-bottom: 20px;">
                  <tr>
                    <td style="vertical-align: middle;">
                      <div style="font-size: 22px; color: #111827; font-weight: 700; margin-bottom: 6px;">${brandName}</div>
                      ${productName ? `<div style="font-size: 15px; color: #6b7280;">${productName}</div>` : ''}
                      <div style="font-size: 13px; color: #6b7280; margin-top: 6px;">Reward ID: ${item.reward_id}</div>
                    </td>
                    <td align="right" style="vertical-align: middle;">
                      <div style="font-size: 28px; color: #111827; font-weight: 800; margin-bottom: 6px;">₹${item.denomination}</div>
                      <div style="font-size: 14px; color: #6b7280;">Qty: ${item.quantity}</div>
                    </td>
                  </tr>
                </table>
                
                ${item.vouchers.length > 0 ? `
                <!-- Divider -->
                <div style="border-top: 1px solid #f3f4f6; margin: 0 0 16px 0;"></div>
                
                <!-- Voucher Details -->
                ${item.vouchers.map((voucher) => `
                  <div style="margin-bottom: 20px; padding: 18px; background: #f9fafb; border-radius: 12px; border: 1px solid #e5e7eb;">
                    <!-- Voucher Code & PIN Row -->
                    <table cellpadding="0" cellspacing="0" border="0" width="100%" style="margin-bottom: 16px;">
                      <tr>
                        <td style="width: ${voucher.pin ? '50%' : '100%'}; padding-right: ${voucher.pin ? '10px' : '0'};" valign="top">
                          <div style="font-size: 13px; color: #6b7280; font-weight: 600; text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 8px;">Voucher Code</div>
                          <div style="background-color: #ffffff; padding: 14px 16px; border-radius: 10px; border: 1px solid #e5e7eb;">
                            <span style="font-family: 'Courier New', Courier, monospace; font-size: 16px; color: #111827; font-weight: 700; letter-spacing: 0.5px; word-wrap: break-word;">${voucher.code}</span>
                          </div>
                        </td>
                        ${voucher.pin ? `
                        <td style="width: 50%; padding-left: 10px;" valign="top">
                          <div style="font-size: 13px; color: #6b7280; font-weight: 600; text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 8px;">PIN</div>
                          <div style="background-color: #ffffff; padding: 14px 16px; border-radius: 10px; border: 1px solid #e5e7eb;">
                            <span style="font-family: 'Courier New', Courier, monospace; font-size: 16px; color: #111827; font-weight: 700; letter-spacing: 0.5px;">${voucher.pin}</span>
                          </div>
                        </td>
                        ` : ''}
                      </tr>
                    </table>
                    
                    <!-- Valid Until & Status Row -->
                    <table cellpadding="0" cellspacing="0" border="0" width="100%">
                      <tr>
                        <td style="width: 50%; padding-right: 10px;" valign="top">
                          <div style="font-size: 13px; color: #6b7280; font-weight: 600; text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 8px;">Valid Until</div>
                          <div style="font-size: 17px; color: #111827; font-weight: 600;">${VoucherService.formatValidity(voucher.validity)}</div>
                        </td>
                        <td style="width: 50%; padding-left: 10px;" valign="top">
                          <div style="font-size: 13px; color: #6b7280; font-weight: 600; text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 8px;">Status</div>
                          <span style="${statusBadgeStyle}">${item.status}</span>
                        </td>
                      </tr>
                    </table>
                  </div>
                `).join("")}
                ` : item.status === "processing" ? `
                  <div style="${statusContainerStyle}">
                    <p style="margin: 0 0 4px 0; font-size: 13px; color: #d97706; font-weight: 700;">Voucher generation in progress</p>
                    <p style="margin: 0; font-size: 12px; color: #6b7280; line-height: 1.5;">You will receive your voucher shortly</p>
                  </div>
                ` : item.status === "failed" ? `
                  <div style="${statusContainerStyle}">
                    <p style="margin: 0 0 4px 0; font-size: 13px; color: #dc2626; font-weight: 700;">Voucher generation failed</p>
                    <p style="margin: 0; font-size: 12px; color: #6b7280; line-height: 1.5;">${item.failed_reason || 'Please contact support for assistance.'}</p>
                  </div>
                ` : `
                  <div style="background-color: #f3f4f6; border-radius: 8px; padding: 12px; border-left: 3px solid #9ca3af;">
                    <p style="margin: 0; font-size: 13px; color: #6b7280; font-weight: 600;">Voucher generation pending</p>
                  </div>
                `}
              </div>
            `;
          }).join("")}
        </div>
        
        <!-- Payment Summary -->
        <div style="background-color: #f9fafb; border-radius: 16px; padding: 28px; border: 1px solid #e5e7eb; margin-bottom: 32px;">
          <h3 style="margin: 0 0 20px 0; font-size: 22px; color: #111827; font-weight: 700;">Payment Summary</h3>
          <table cellpadding="0" cellspacing="0" border="0" width="100%">
            <tr>
              <td style="font-size: 17px; color: #6b7280; padding: 10px 0;">Total Amount</td>
              <td align="right" style="font-size: 20px; color: #111827; font-weight: 700; padding: 10px 0;">₹${voucherData.order_amount}</td>
            </tr>
            <tr>
              <td style="font-size: 17px; color: #6b7280; padding: 10px 0;">Success Amount</td>
              <td align="right" style="font-size: 20px; color: #10b981; font-weight: 700; padding: 10px 0;">₹${(parseFloat(voucherData.order_success_amount) / 100).toFixed(2)}</td>
            </tr>
            <tr>
              <td style="font-size: 17px; color: #6b7280; padding: 10px 0;">Payment Status</td>
              <td align="right" style="padding: 10px 0;">
                <span style="display: inline-block; padding: 6px 16px; border-radius: 14px; font-size: 13px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.5px; background-color: #d1fae5; color: #065f46;">SUCCESS</span>
              </td>
            </tr>
          </table>
        </div>
        
        <!-- Important Notes -->
        <div style="background-color: #fffbeb; border-radius: 16px; padding: 28px; border-left: 4px solid #f59e0b; margin-bottom: 32px;">
          <table cellpadding="0" cellspacing="0" border="0" width="100%">
            <tr>
              <td style="width: 36px; vertical-align: top; padding-right: 16px;">
                <div style="width: 36px; height: 36px; background-color: #fef3c7; border-radius: 50%; text-align: center; line-height: 36px;">
                  <span style="font-size: 18px; font-weight: bold;">!</span>
                </div>
              </td>
              <td style="vertical-align: top;">
                <h3 style="margin: 0 0 12px 0; font-size: 20px; color: #111827; font-weight: 700;">Important Information</h3>
                <ul style="margin: 0; padding-left: 20px; font-size: 16px; line-height: 1.8; color: #6b7280;">
                  <li style="margin-bottom: 6px;">Please save your voucher codes in a safe place</li>
                  <li style="margin-bottom: 6px;">Voucher codes are case-sensitive and should be entered exactly as shown</li>
                  <li style="margin-bottom: 6px;">Check the validity date before using the vouchers</li>
                  <li style="margin-bottom: 6px;">For any issues, contact our support team with your Order ID</li>
                  <li style="margin-bottom: 6px;">Processing vouchers will be available once generation is complete</li>
                </ul>
              </td>
            </tr>
          </table>
        </div>
        
        <!-- Footer -->
        <div style="text-align: center; padding: 32px; background-color: #f9fafb; border-radius: 16px; margin-top: 32px;">
          <p style="margin: 0 0 16px 0; font-size: 16px; line-height: 1.6; color: #6b7280;">
            Keep your voucher codes confidential. If you didn't make this purchase, contact us immediately at 
            <a href="mailto:care@nabu.co.in" style="color: #0891b2; text-decoration: none; font-weight: 600;">care@nabu.co.in</a>
          </p>
          <p style="margin: 0; font-size: 14px; line-height: 1.5; color: #9ca3af;">
            © 2025 Nabu Technologies
          </p>
        </div>
      `;

      // Wait for images to load before capturing
      const images = tempContainer.getElementsByTagName('img');
      const imagePromises = Array.from(images).map(img => {
        return new Promise((resolve, reject) => {
          if (img.complete) {
            resolve(img);
          } else {
            img.onload = () => resolve(img);
            img.onerror = () => resolve(img); // Resolve anyway to not block
          }
        });
      });
      
      await Promise.all(imagePromises);
      
      // Convert to canvas
      const canvas = await html2canvas(tempContainer, {
        scale: 2,
        useCORS: true,
        allowTaint: false,
        backgroundColor: '#ffffff',
        width: 1400,
        height: tempContainer.scrollHeight,
        logging: false,
        removeContainer: true,
        imageTimeout: 15000,
      });

      // Remove temporary container
      if (tempContainer && document.body.contains(tempContainer)) {
        document.body.removeChild(tempContainer);
      }

      // Convert canvas to image and download
      const imgData = canvas.toDataURL('image/png');
      
      // Create a download link
      const downloadLink = document.createElement('a');
      downloadLink.href = imgData;
      downloadLink.download = `vouchers_${voucherData.order_id}.png`;
      
      // Trigger download
      document.body.appendChild(downloadLink);
      downloadLink.click();
      document.body.removeChild(downloadLink);

      toast({
        title: "Image Downloaded!",
        description: "Your voucher image has been saved successfully",
      });

    } catch (error) {
      console.error('Error generating image:', error);
      console.error('Error details:', {
        voucherData: !!voucherData,
        tempContainer: !!tempContainer,
        error: error.message,
        stack: error.stack
      });
      
      // Clean up tempContainer if it exists
      if (tempContainer && document.body.contains(tempContainer)) {
        document.body.removeChild(tempContainer);
      }
      
      toast({
        title: "Image Generation Failed",
        description: "There was an error generating your image. Please try again.",
        variant: "destructive",
      });
    }
  };

  if (!voucherData) {
    return (
      <div className="min-h-screen bg-neutral-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-brand-logo-green border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading your vouchers...</p>
        </div>
      </div>
    );
  }

  // Check if voucher generation failed
  const isVoucherGenerationFailed = voucherData.status === 'failed' || 
    (voucherData as any).voucher_data?.status === 'failed';

  // Safe access to voucher data with fallbacks
  const orderItems = voucherData.order?.order_items || [];
  const totalVouchers = orderItems.reduce(
    (total, item) => total + (item.vouchers?.length || 0),
    0,
  );

  const successfulItems = orderItems.filter(item => item.status === "success");
  const processingItems = orderItems.filter(item => item.status === "processing");
  const failedItems = orderItems.filter(item => item.status === "failed");

  console.log("voucherData", voucherData);
  console.log("orderItems", orderItems);
  console.log("totalVouchers", totalVouchers);
  console.log("isVoucherGenerationFailed", isVoucherGenerationFailed);

  return (
    <>
      <ShopNavigation />
      <div className="bg-neutral-50 min-h-screen">
        <div className="pt-1">
          <div className="container mx-auto px-4 py-8">
            {/* Header */}
            <div className="text-center mb-8">
              <div className="flex justify-center mb-4">
                {isVoucherGenerationFailed ? (
                  <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center">
                    <AlertCircle className="w-10 h-10 text-yellow-600" />
                  </div>
                ) : (
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
                    <CheckCircle className="w-10 h-10 text-green-600" />
                  </div>
                )}
              </div>
              <h1 className="text-3xl font-bold text-neutral-900 mb-2">
                {isVoucherGenerationFailed ? 'Payment Successful - Voucher Issue' : 'Order Successful!'}
              </h1>
              <p className="text-gray-600 text-lg">
                {isVoucherGenerationFailed 
                  ? 'Your payment was successful, but we encountered an issue generating your vouchers.'
                  : 'Your order has been placed successfully'
                }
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
            <div className="flex flex-wrap justify-center gap-4 mb-1">

              {/* {!isVoucherGenerationFailed && (
                <Button
                  onClick={downloadVoucherDetails}
                  className="flex items-center gap-2 bg-brand-logo-green hover:bg-brand-green text-black"
                >
                  <Download className="w-4 h-4" />
                  Download Order Details (Image)
                </Button>
              )} */}
              {isVoucherGenerationFailed && (
                <Button
                  onClick={() => {
                    const supportEmail = "support@nabu.co.in";
                    const subject = `Voucher Generation Issue - Order ID: ${voucherData.order_id}`;
                    const body = `Hi,\n\nI'm experiencing an issue with voucher generation for my order.\n\nOrder ID: ${voucherData.order_id}\nReference: ${voucherData.reference_no}\nAmount: ₹${voucherData.order_amount}\n\nPlease help resolve this issue.\n\nThanks!`;
                    window.open(`mailto:${supportEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`);
                  }}
                  className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white"
                >
                  <AlertCircle className="w-4 h-4" />
                  Contact Support
                </Button>
              )}
            </div>

            {/* Status Summary */}
            {/* <div className="mb-8">
              <Card className="bg-white border-gray-200 max-w-4xl mx-auto">
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold mb-4">Order Status Summary</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="text-center p-4 bg-green-50 rounded-lg">
                      <div className="text-2xl font-bold text-green-600">{successfulItems.length}</div>
                      <div className="text-sm text-green-700">Successful</div>
                    </div>
                    <div className="text-center p-4 bg-yellow-50 rounded-lg">
                      <div className="text-2xl font-bold text-yellow-600">{processingItems.length}</div>
                      <div className="text-sm text-yellow-700">Processing</div>
                    </div>
                    <div className="text-center p-4 bg-red-50 rounded-lg">
                      <div className="text-2xl font-bold text-red-600">{failedItems.length}</div>
                      <div className="text-sm text-red-700">Failed</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div> */}

            {/* Order Items */}
            {orderItems.length > 0 ? (
              <div className={`grid gap-6 max-w-7xl mx-auto ${
                orderItems.length === 1 
                  ? 'grid-cols-1 max-w-xl' 
                  : orderItems.length === 2 
                    ? 'grid-cols-1 md:grid-cols-2 max-w-4xl' 
                    : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
              }`}>
                {orderItems.map((item, itemIndex) => (
                <Card
                  key={itemIndex}
                  className={`bg-white border-2 hover:shadow-lg transition-shadow duration-200 ${
                    item.status === "failed" ? "border-red-200" :
                    item.status === "processing" ? "border-yellow-200" :
                    "border-green-200"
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
                              cartItem => cartItem.reward_id === item.reward_id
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
                          cartItem => cartItem.reward_id === item.reward_id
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
                    {item.vouchers && item.vouchers.length > 0 ? (
                      item.vouchers.map((voucher, voucherIndex) => (
                        <div key={voucherIndex} className="space-y-4 border border-gray-200 rounded-lg p-4 bg-gray-50">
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
                                  copyToClipboard(voucher.code, "Voucher code")
                                }
                              >
                                <Copy className="w-4 h-4" />
                              </Button>
                            </div>
                          </div>

                                                     {/* PIN (if available) */}
                           {voucher.pin && voucher.pin.trim() && (
                            <div className="space-y-2">
                              <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                                <span>PIN</span>
                                <Badge variant="secondary" className="text-xs">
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
                              {VoucherService.formatValidity(voucher.validity)}
                            </div>
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="text-center py-8 text-gray-500">
                        {item.status === "processing" ? (
                          <div className="flex flex-col items-center gap-2">
                            <Clock className="w-8 h-8 text-yellow-500" />
                            <p className="text-sm">Vouchers are being generated</p>
                            <p className="text-xs">Please check back later</p>
                          </div>
                        ) : item.status === "failed" ? (
                          <div className="flex flex-col items-center gap-2">
                            <XCircle className="w-8 h-8 text-red-500" />
                            <p className="text-sm">Voucher generation failed</p>
                            <p className="text-xs">Please contact support</p>
                          </div>
                        ) : (
                          <div className="flex flex-col items-center gap-2">
                            <AlertCircle className="w-8 h-8 text-gray-500" />
                            <p className="text-sm">Voucher generation pending</p>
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
            ) : (
              <div className="text-center py-12">
                <Gift className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">Order Details</h3>
                <p className="text-gray-600 mb-6">
                  Your order has been placed successfully. Voucher details will be available shortly.
                </p>
                <div className="bg-white border border-gray-200 rounded-lg p-6 max-w-md mx-auto">
                  <div className="space-y-3 text-left">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Order ID:</span>
                      <span className="font-medium">{voucherData.order_id}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Reference:</span>
                      <span className="font-medium">{voucherData.reference_no}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Amount:</span>
                      <span className="font-medium">₹{voucherData.order_amount}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Status:</span>
                      <span className="font-medium">{voucherData.status}</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Summary */}
            <div className="mt-8 text-center">
              <Card className="bg-white border-gray-200 max-w-md mx-auto">
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold mb-4">Order Summary</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Total Items:</span>
                      <span className="font-medium">{orderItems.length}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Successful Vouchers:</span>
                      <span className="font-medium text-green-600">{totalVouchers}</span>
                    </div>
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
              {/* Voucher Generation Error Alert */}
              {isVoucherGenerationFailed && (
              <div className="my-8">
                <Card className="bg-yellow-50 border-yellow-200 max-w-4xl mx-auto">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <AlertCircle className="w-6 h-6 text-yellow-600 mt-1 flex-shrink-0" />
                      <div>
                        <h3 className="text-lg font-semibold text-yellow-800 mb-2">
                          Voucher Generation Issue
                        </h3>
                        <p className="text-yellow-700 mb-4">
                          Your payment was processed successfully, but we encountered a technical issue while generating your vouchers. 
                          Our team has been notified and will resolve this within 24 hours.
                        </p>
                        <div className="bg-white border border-yellow-200 rounded-lg p-4">
                          <h4 className="font-medium text-yellow-800 mb-2">What happens next?</h4>
                          <ul className="text-sm text-yellow-700 space-y-1">
                            <li>• Your vouchers will be generated and sent to your email</li>
                            <li>• You will receive a confirmation email with voucher details</li>
                            <li>• If vouchers cannot be generated, you will receive a full refund</li>
                            <li>• You can contact support using your Order ID: <strong>{voucherData.order_id}</strong></li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}
            <div className="flex justify-center mt-8">
              <Button
                onClick={() => router.push("/shop/e-vouchers")}
                variant="outline"
                className="flex items-center gap-2"
              >
                <ArrowLeft className="w-4 h-4" />
                Continue Shopping
              </Button>
            </div>
            {/* Important Notes */}
            <div className="mt-8">
              <Card className="bg-yellow-50 border-yellow-200">
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold mb-4 text-yellow-800">
                    Important Notes
                  </h3>
                  <ul className="space-y-2 text-sm text-yellow-700">
                    <li>• Please save your voucher codes in a safe place</li>
                    <li>
                      • Voucher codes are case-sensitive and should be entered
                      exactly as shown
                    </li>
                    <li>• Check the validity date before using the vouchers</li>
                    <li>
                      • For any issues, contact our support team with your Order
                      ID
                    </li>
                    <li>
                      • You can download all order details as an image using the button
                      above
                    </li>
                    <li>
                      • Processing vouchers will be available once generation is complete
                    </li>
                    <li>
                      • Failed vouchers will be refunded automatically
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
