// MSG91 Email Service for sending admin reports and user delivery emails
// Handles transformation of TransactionLog data into MSG91 email payloads

import { TransactionLog } from './transactionLogService';
import { writeFile } from 'fs/promises';
import path from 'path';

interface MSG91EmailPayload {
  recipients: Array<{
    to: Array<{
      name: string;
      email: string;
    }>;
    cc?: Array<{
      name: string;
      email: string;
    }>;
    variables: Record<string, any>;
  }>;
  from: {
    name: string;
    email: string;
  };
  domain: string;
  reply_to: Array<{
    email: string;
  }>;
  template_id: string;
}

interface VoucherData {
  brandName: string;
  rewardId: string;
  amount: string;
  voucherCode?: string;
  pin?: string;
  validUntil?: string;
  status: string;
  success_status: boolean;
  failed_status: boolean;
  pending_status: boolean;
  refunded_status: boolean;
  error_message?: string;
}

/**
 * Base function to send emails via MSG91 API
 * @param payload - MSG91 email payload
 * @returns Promise<void>
 */

/**
 * Helper to log debug info to a file
 */
async function logDebug(message: string, data?: any) {
  try {
    const fs = await import('fs');
    const path = await import('path');
    const logPath = path.join(process.cwd(), 'data', 'email-debug.log');
    const timestamp = new Date().toISOString();
    const logEntry = `[${timestamp}] ${message} ${data ? JSON.stringify(data, null, 2) : ''}\n---\n`;

    // Ensure directory exists
    const dir = path.dirname(logPath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }

    fs.appendFileSync(logPath, logEntry);
  } catch (e) {
    console.error("Failed to write debug log", e);
  }
}

async function sendEmail(payload: MSG91EmailPayload): Promise<void> {

  const MSG91_API_KEY = process.env.MSG91_API_KEY;

  await logDebug("Attempting to send email. Payload:", payload);
  await logDebug("API Key available:", !!MSG91_API_KEY);
  if (MSG91_API_KEY) {
    await logDebug("API Key prefix:", MSG91_API_KEY.substring(0, 4));
  }

  console.log("Details for the email:", payload.recipients[0].to[0].email, payload.recipients[0].variables);
  console.log("Details for the email:", payload);

  if (!MSG91_API_KEY) {
    await logDebug("ERROR: MSG91_API_KEY is missing");
    console.error("❌ [EMAIL-SERVICE] MSG91_API_KEY environment variable is not set");
    throw new Error('MSG91_API_KEY environment variable is not set');
  }

  console.log("✅ [EMAIL-SERVICE] API Key found (starts with):", MSG91_API_KEY.substring(0, 4));

  try {
    console.log("🚀 [EMAIL-SERVICE] Sending email to:", payload.recipients[0].to[0].email);

    const startTime = Date.now();
    const response = await fetch('https://control.msg91.com/api/v5/email/send', {
      method: 'POST',
      headers: {
        'accept': 'application/json',
        'authkey': MSG91_API_KEY,
        'content-type': 'application/json',
      },
      body: JSON.stringify(payload),
    });
    const result = await response.json();

    await logDebug("MSG91 Response Status:", response.status);
    await logDebug("MSG91 Response Body:", result);

    console.log("📬 [EMAIL-SERVICE] MSG91 Response Status:", response.status);
    console.log("📬 [EMAIL-SERVICE] MSG91 Response Body:", JSON.stringify(result, null, 2));

    if (!response.ok || result.hasError) {
      await logDebug("ERROR: MSG91 API returned error", result);
      console.error("❌ [EMAIL-SERVICE] MSG91 API returned error:", result);
      throw new Error(`MSG91 API Error: ${result.message || 'Unknown error'}`);
    } else {
      await logDebug("SUCCESS: Email sent successfully");
      console.log("✅ [EMAIL-SERVICE] Email sent successfully!");
    }

  } catch (error) {
    await logDebug("EXCEPTION: Failed to send email", error instanceof Error ? error.message : error);
    console.error('❌ [EMAIL-SERVICE] Failed to send email via MSG91:', error);

    // Dump the transaction log to dump.json on email failure
    await dumpTransactionLog(payload);
    throw error;
  }
}

/**
 * Dumps transaction log data to dump.json file on email failure
 * @param payload - The email payload that failed to send
 */
async function dumpTransactionLog(payload: MSG91EmailPayload): Promise<void> {
  try {
    const dumpPath = path.join(process.cwd(), 'data', 'dump.json');
    const dumpData = {
      timestamp: new Date().toISOString(),
      error: 'Email sending failed',
      payload: payload,
    };

    await writeFile(dumpPath, JSON.stringify(dumpData, null, 2));
  } catch (dumpError) {
    console.error('Failed to dump transaction log:', dumpError);
  }
}

/**
 * Sends admin report email with comprehensive transaction details
 * @param logData - Complete transaction log data
 */
export async function sendAdminReportEmail(logData: TransactionLog): Promise<void> {

  const payload: MSG91EmailPayload = {
    recipients: [
      {
        to: [
          {
            name: "Admin",
            email: `${process.env.ADMIN_EMAIL}`
          }
        ],
        cc: [
          {
            name: "Team",
            email: "avnish.s345@gmail.com"
          }
        ],
        variables: {
          ORDER_ID: logData.rzpOrderId || logData.orderId,
          REPORT_TIMESTAMP: logData.reportTimestamp,
          ORDER_INFO_JSON: JSON.stringify(logData.orderInfoJson, null, 2),
          CUSTOMER_DETAILS_JSON: JSON.stringify(logData.customerDetailsJson, null, 2),
          CART_ITEMS_JSON: JSON.stringify(logData.cartItemsJson, null, 2),
          PG_URL_TIMESTAMP: logData.pgUrlTimestamp || '',
          PG_URL_GENERATION_JSON: logData.pgUrlGenerationJson ? JSON.stringify(logData.pgUrlGenerationJson, null, 2) : '',
          PG_VERIFY_STATUS: logData.pgVerifyStatus || '',
          PG_VERIFY_TIMESTAMP: logData.pgVerifyTimestamp || '',
          PG_VERIFICATION_JSON: logData.pgVerificationJson ? JSON.stringify(logData.pgVerificationJson, null, 2) : '',
          CALLBACK_URL: logData.callbackUrl || '',
          TRANSACTION_ID: logData.transactionId || '',
          PAYMENT_MODE: logData.paymentMode || '',
          AMOUNT_VERIFICATION: logData.amountVerification || '',
          PG_CALLBACK: logData.pgCallback ? JSON.stringify(logData.pgCallback, null, 2) : '',
          RZP_RETRY_ATTEMPTS: logData.rzpRetryAttempts?.toString() || '0',
          RZP_REQUEST_TIMESTAMP: logData.rzpRequestTimestamp || '',
          RZP_VOUCHER_REQUEST_JSON: logData.rzpVoucherRequestJson ? JSON.stringify(logData.rzpVoucherRequestJson, null, 2) : '',
          RZP_RESPONSE_STATUS: logData.rzpResponseStatus || '',
          RZP_ORDER_ID: logData.rzpOrderId || '',
          RZP_VOUCHER_RESPONSE_JSON: logData.rzpVoucherResponseJson ? JSON.stringify(logData.rzpVoucherResponseJson, null, 2) : '',
          OVERALL_STATUS: logData.overallStatus,
          OVERALL_STATUS_CLASS: logData.overallStatusClass || `status-${logData.overallStatus.toLowerCase()}`,
          FAILED_API_CALLS: logData.failedApiCalls.toString()
        }
      }
    ],
    from: {
      name: "Nabu Voucher System",
      email: "noreply@nabu.co.in"
    },
    domain: "nabu.co.in",
    reply_to: [
      {
        email: "support@nabu.co.in"
      }
    ],
    template_id: "voucher_purchase_admin_report_template"
  };

  await sendEmail(payload);
}

/**
 * Determines order status title and subtitle based on overall status and voucher results
 */
function getOrderStatusInfo(overallStatus: string, hasFailedVouchers: boolean): { title: string; subtitle: string } {
  switch (overallStatus) {
    case 'SUCCESS':
      return hasFailedVouchers
        ? { title: "Order Issue", subtitle: "Some vouchers need attention" }
        : { title: "Order Confirmed!", subtitle: "Your vouchers are ready" };
    case 'FAILED':
      return { title: "Payment Successful", subtitle: "Voucher generation failed - please contact support" };
    case 'PARTIAL_SUCCESS':
      return { title: "Order Issue", subtitle: "Some vouchers need attention" };
    case 'PAYMENT_VERIFIED':
      return { title: "Payment Confirmed", subtitle: "Your vouchers are being generated" };
    case 'PENDING':
    default:
      return { title: "Order Processing", subtitle: "Your vouchers are being generated" };
  }
}

/**
 * Helper function to get brand name from cart items by reward_id
 */
function getBrandNameFromCart(cartItemsJson: any, rewardId: string): string {
  const cartItems = Array.isArray(cartItemsJson) ? cartItemsJson : cartItemsJson?.items || [];
  const item = cartItems.find((cartItem: any) => cartItem.reward_id === rewardId);
  return item?.brand || item?.product_name || "Gift Card";
}

/**
 * Transforms voucher response data into user email format
 */
function transformVouchersForUser(rzpVoucherResponseJson: any, cartItemsJson: any, overallStatus?: string): VoucherData[] {
  const vouchers: VoucherData[] = [];


  // Check for different voucher response structures
  const hasVouchers = rzpVoucherResponseJson && (
    rzpVoucherResponseJson.response?.body?.vouchers || // Legacy structure
    rzpVoucherResponseJson.response?.body?.order?.order_items || // New structure in response.body
    rzpVoucherResponseJson.data?.order?.order_items    // New voucher API structure
  );

  // Extract vouchers from different response structures
  let allVouchers: any[] = [];

  if (hasVouchers) {

    if (rzpVoucherResponseJson.response?.body?.vouchers) {
      // Legacy structure: {response: {body: {vouchers: [...]}}}
      allVouchers = rzpVoucherResponseJson.response.body.vouchers;
    } else if (rzpVoucherResponseJson.response?.body?.order?.order_items) {
      // New structure in response.body: {response: {body: {order: {order_items: [{vouchers: [...]}]}}}}
      rzpVoucherResponseJson.response.body.order.order_items.forEach((item: any) => {
        if (item.vouchers && Array.isArray(item.vouchers)) {
          item.vouchers.forEach((voucher: any) => {
            // Add item-level information to voucher for better context
            allVouchers.push({
              ...voucher,
              item_status: item.status,
              reward_id: item.reward_id,
              denomination: item.denomination
            });
          });
        }
      });
    } else if (rzpVoucherResponseJson.data?.order?.order_items) {
      // New voucher API structure: {data: {order: {order_items: [{vouchers: [...]}]}}}
      rzpVoucherResponseJson.data.order.order_items.forEach((item: any) => {
        if (item.vouchers && Array.isArray(item.vouchers)) {
          item.vouchers.forEach((voucher: any) => {
            // Add item-level information to voucher for better context
            allVouchers.push({
              ...voucher,
              item_status: item.status,
              reward_id: item.reward_id,
              denomination: item.denomination
            });
          });
        }
      });
    } else {
      // Try to extract directly from response.body if it's the voucher response itself
      if (rzpVoucherResponseJson.response?.body) {
        const responseBody = rzpVoucherResponseJson.response.body;

        // Check if response.body has order.order_items
        if (responseBody.order?.order_items) {
          responseBody.order.order_items.forEach((item: any) => {
            if (item.vouchers && Array.isArray(item.vouchers)) {
              item.vouchers.forEach((voucher: any) => {
                allVouchers.push({
                  ...voucher,
                  item_status: item.status,
                  reward_id: item.reward_id,
                  denomination: item.denomination
                });
              });
            }
          });
        }
      }
    }
  }

  // If no vouchers were extracted, fall back to cart items with appropriate status
  if (allVouchers.length === 0) {
    const cartItems = Array.isArray(cartItemsJson) ? cartItemsJson : cartItemsJson?.items || [];

    // Determine voucher status based on overall transaction status
    let voucherStatus = "pending";
    if (overallStatus === 'FAILED') {
      voucherStatus = "failed";
    } else if (overallStatus === 'SUCCESS' || overallStatus === 'ACTIVE' || overallStatus === 'COMPLETE' || overallStatus === 'COMPLETED') {
      voucherStatus = "success";
    } else if (overallStatus === 'REFUNDED' || overallStatus === 'CANCELLED') {
      voucherStatus = "refunded";
    } else if (overallStatus === 'PROCESSING' || overallStatus === 'PENDING') {
      voucherStatus = "pending";
    }

    cartItems.forEach((item: any, index: number) => {
      for (let i = 0; i < (item.quantity || 1); i++) {
        const rewardId = item.reward_id || item.sku || `ITEM_${index}_${i}`;
        vouchers.push({
          brandName: item.brand || item.product_name || "Gift Card",
          rewardId: rewardId,
          amount: formatCurrency(parseFloat(item.amount || item.denomination?.min || 0)),
          voucherCode: undefined,
          pin: undefined,
          validUntil: undefined,
          status: voucherStatus,
          success_status: voucherStatus === "success",
          failed_status: voucherStatus === "failed",
          pending_status: voucherStatus === "pending",
          refunded_status: voucherStatus === "refunded",
        });
      }
    });

    return vouchers;
  }

  allVouchers.forEach((voucher: any) => {
    // Check multiple possible status fields
    const status = (voucher.status || voucher.item_status || 'pending').toLowerCase();
    let voucherStatus = status;


    // Normalize status values to one of: 'success', 'failed', 'pending', 'refunded'
    if (status === 'active' || status === 'success' || status === 'complete' || status === 'completed') {
      voucherStatus = 'success';
    } else if (status === 'failed' || status === 'error') {
      voucherStatus = 'failed';
    } else if (status === 'refunded' || status === 'cancelled') {
      voucherStatus = 'refunded';
    } else if (status === 'initiated' || status === 'pending' || status === 'processing') {
      voucherStatus = 'pending';
    } else {
      // For any unknown status, default to pending
      voucherStatus = 'pending';
    }

    const rewardId = voucher.reward_id || voucher.voucher_id || "";
    const brandName = getBrandNameFromCart(cartItemsJson, rewardId);
    const voucherCode = voucher.voucher_code || voucher.code || "";
    const pin = voucher.voucher_pin || voucher.pin || "";
    const expiryDate = voucher.expiry_date ? formatExpiryDate(voucher.expiry_date) : (voucher.validity ? formatExpiryDate(new Date(parseInt(voucher.validity) * 1000).toISOString()) : "");

    const finalVoucher: VoucherData = {
      brandName: brandName,
      rewardId: rewardId,
      amount: formatCurrency(parseFloat(voucher.amount || voucher.denomination || 0)),
      voucherCode: voucherCode || undefined,
      pin: pin || undefined,
      validUntil: expiryDate || undefined,
      status: voucherStatus,
      success_status: voucherStatus === 'success',
      failed_status: voucherStatus === 'failed',
      pending_status: voucherStatus === 'pending',
      refunded_status: voucherStatus === 'refunded',
      error_message: voucher.error_message || (voucherStatus === 'failed' ? "Voucher generation failed due to technical issues." : undefined)
    };

    vouchers.push(finalVoucher);
  });

  return vouchers;
}

/**
 * Formats expiry date to readable format (e.g., "November 04, 2026")
 */
function formatExpiryDate(dateString: string): string {
  try {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'long',
      day: '2-digit',
      year: 'numeric'
    });
  } catch {
    return dateString;
  }
}

/**
 * Extracts customer information from transaction log
 */
function getCustomerInfo(logData: TransactionLog): { name: string; email: string } {
  const customerDetails = logData.customerDetailsJson as any;
  return {
    name: customerDetails?.name || customerDetails?.customer_name || "Valued Customer",
    email: customerDetails?.email || customerDetails?.customer_email || "customer@example.com"
  };
}

/**
 * Formats currency with commas (e.g., "3,500.00")
 */
function formatCurrency(amount: number): string {
  return amount.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
}

/**
 * Calculates financial details from cart items
 */
function calculateFinancials(cartItemsJson: any): {
  subtotal: string;
  discount: string;
  charges: string;
  totalPaid: string;
  totalItems: string;
} {
  const cartItems = Array.isArray(cartItemsJson) ? cartItemsJson : cartItemsJson?.items || [];

  let subtotalAmount = 0;
  let discountAmount = 0;
  let chargesAmount = 0;
  let totalItems = 0;

  cartItems.forEach((item: any) => {
    const amount = parseFloat(item.amount) || 0;
    const quantity = item.quantity || 1;
    const customerDiscounts = parseFloat(item.customer_discounts) || 0;

    const itemTotal = amount * quantity;
    subtotalAmount += itemTotal;
    totalItems += quantity;

    if (customerDiscounts > 0) {
      // Positive value = discount
      discountAmount += (customerDiscounts / 100) * itemTotal;
    } else if (customerDiscounts < 0) {
      // Negative value = charge (make positive)
      chargesAmount += Math.abs((customerDiscounts / 100) * itemTotal);
    }
  });

  const totalPaidAmount = subtotalAmount - discountAmount + chargesAmount;

  return {
    subtotal: formatCurrency(subtotalAmount),
    discount: formatCurrency(discountAmount),
    charges: formatCurrency(chargesAmount),
    totalPaid: formatCurrency(totalPaidAmount),
    totalItems: totalItems.toString()
  };
}

/**
 * Calculates order totals from cart items (legacy function - kept for compatibility)
 */
function calculateOrderTotals(cartItemsJson: any): { totalAmount: string; totalItems: string } {
  const cartItems = Array.isArray(cartItemsJson) ? cartItemsJson : cartItemsJson?.items || [];

  let totalAmount = 0;
  let totalItems = 0;

  cartItems.forEach((item: any) => {
    totalAmount += item.amount || 0;
    totalItems += item.quantity || 1;
  });

  return {
    totalAmount: totalAmount.toString(),
    totalItems: totalItems.toString()
  };
}

/**
 * Sends user delivery email with voucher details and order status
 * @param logData - Complete transaction log data
 */
export async function sendUserDeliveryEmail(logData: TransactionLog): Promise<void> {
  const customerInfo = getCustomerInfo(logData);
  const vouchers = transformVouchersForUser(logData.rzpVoucherResponseJson, logData.cartItemsJson, logData.overallStatus);
  const hasFailedVouchers = vouchers.some(v => v.failed_status);
  const financials = calculateFinancials(logData.cartItemsJson);

  // Format order date (e.g., "November 04, 2025")
  const orderDate = new Date(logData.reportTimestamp).toLocaleDateString('en-US', {
    month: 'long',
    day: '2-digit',
    year: 'numeric'
  });

  // Determine payment status - default to overallStatus if not explicitly set
  const paymentStatus = logData.paymentStatus ||
    (logData.overallStatus === 'SUCCESS' || logData.overallStatus === 'PAYMENT_VERIFIED' ? 'SUCCESS' :
      logData.overallStatus === 'FAILED' ? 'FAILED' : 'PENDING');

  const payload: MSG91EmailPayload = {
    recipients: [
      {
        to: [
          {
            name: customerInfo.name,
            email: customerInfo.email
          }
        ],
        variables: {
          customerName: customerInfo.name,
          orderId: logData.rzpOrderId || logData.orderId,
          orderDate: orderDate,
          totalItems: financials.totalItems,
          subtotal: financials.subtotal,
          discount: financials.discount,
          charges: financials.charges,
          paymentStatus: paymentStatus,
          totalPaid: financials.totalPaid,
          HAS_FAILED_VOUCHERS: hasFailedVouchers,
          vouchers: vouchers
        }
      }
    ],
    from: {
      name: "Nabu Voucher System",
      email: "noreply@nabu.co.in"
    },
    domain: "nabu.co.in",
    reply_to: [
      {
        email: "care@nabu.co.in"
      }
    ],
    template_id: "voucher_purchase_user_delivery_template_v2"
  };


  await sendEmail(payload);
}

export interface WebsiteNotificationRequest {
  type: 'CONTACT_FORM' | 'NEWSLETTER_SUBSCRIPTION';
  email: string; // The user's email (contact email or subscriber email)
  name?: string; // Required for contact form
  phone?: string; // Optional for contact form
  message?: string; // Required for contact form
}

/**
 * Sends a website notification email (Contact Form or Newsletter Subscription)
 * @param request - The notification request details
 */
export async function sendWebsiteNotification(request: WebsiteNotificationRequest): Promise<void> {
  const now = new Date();

  // Format Date: DD/MM/YYYY
  const dateStr = now.toLocaleDateString('en-GB', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric'
  });

  // Format Time: h:mmam/pm (lowercase)
  const timeStr = now.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true
  }).toLowerCase().replace(' ', '');

  const isContactForm = request.type === 'CONTACT_FORM';

  const payload: MSG91EmailPayload = {
    recipients: [
      {
        to: [
          {
            name: "Admin",
            email: `${process.env.ADMIN_EMAIL}`
          }
        ],
        cc: [
          {
            name: "Team",
            email: "avnish.s345@gmail.com"
          }
        ],
        variables: {
          CONTACT_NAME: request.name || "",
          CONTACT_EMAIL: request.email || "",
          CONTACT_PHONE: request.phone || "",
          MESSAGE: request.message || "",
          SUBMISSION_DATE: dateStr,
          SUBMISSION_TIME: timeStr,
          SUBSCRIBER_EMAIL: !isContactForm ? request.email : "",
          CONTACT_FORM_SUBMISSION: isContactForm,
          NEWSLETTER_SUBSCRIPTION: !isContactForm
        }
      }
    ],
    from: {
      name: "Nabu Webpage",
      email: "noreply@nabu.co.in"
    },
    domain: "nabu.co.in",
    reply_to: [
      {
        email: "care@nabu.co.in"
      }
    ],
    template_id: "website_notifications"
  };

  await sendEmail(payload);
}
