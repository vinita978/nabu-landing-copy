import { frontendErrorHandler } from "../lib/frontendErrorHandler";

export interface VoucherPurchaseRequest {
  reference_no: string;
  rewards: Array<{
    id: string;
    denomination: number;
    quantity: number;
  }>;
  customer: {
    name: string;
    contact: string;
    email: string;
  };
}

export interface VoucherResponse {
  order_id: string;
  entity: string;
  reference_no: string;
  status: string;
  created_at: string;
  order_amount: string;
  order_success_amount: string;
  order: {
    entity: string;
    count: number;
    order_items: Array<{
      reward_id: string;
      reward_type: string;
      denomination: string;
      currency: string;
      quantity: number;
      status: string;
      created_at: string;
      updated_at: string;
      vouchers: Array<{
        pin: string;
        validity: string;
        code: string;
      }>;
      interval: string;
      failed_reason: string;
    }>;
  };
  error: any;
}

export class VoucherService {
  // Detect if we're running on server or client
  private static isServer(): boolean {
    return typeof window === 'undefined';
  }

  // Get appropriate base URL based on environment
  private static getBaseUrl(): string {
    if (this.isServer()) {
      // Server-side: use environment variable or fallback to localhost
      if (process.env.NEXT_PUBLIC_APP_URL) {
        return process.env.NEXT_PUBLIC_APP_URL;
      }
      if (process.env.NEXT_PUBLIC_SITE_URL) {
        return process.env.NEXT_PUBLIC_SITE_URL;
      }
      if (process.env.VERCEL_URL) {
        return `https://${process.env.VERCEL_URL}`;
      }
      // Fallback to localhost for development
      console.warn("⚠️ [VOUCHER-SERVICE] Using localhost - consider setting NEXT_PUBLIC_APP_URL");
      return 'http://localhost:5173';
    } else {
      // Client-side: use relative URL
      return '';
    }
  }

  static async purchaseVouchers(request: VoucherPurchaseRequest): Promise<VoucherResponse> {
    try {
      const baseUrl = this.getBaseUrl();
      const apiUrl = `${baseUrl}/api/vouchers`;
      
      console.log("🔄 [VOUCHER-SERVICE] Making voucher purchase request");
      console.log("🌐 [VOUCHER-SERVICE] API URL:", apiUrl);
      console.log("📤 [VOUCHER-SERVICE] Request payload:", JSON.stringify(request, null, 2));
      
      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(request),
      });

      console.log("📡 [VOUCHER-SERVICE] Response status:", response.status);
      console.log("📡 [VOUCHER-SERVICE] Response headers:", Object.fromEntries(response.headers.entries()));

      if (!response.ok) {
        const errorText = await response.text();
        console.error("❌ [VOUCHER-SERVICE] HTTP error response:", errorText);
        
        try {
          const errorData = JSON.parse(errorText);
          const frontendError = frontendErrorHandler.handleApiError(
            errorData,
            { module: 'voucher-service', operation: 'purchase-vouchers', orderId: request.reference_no }
          );
          throw frontendError;
        } catch (parseError) {
          const error = frontendErrorHandler.handleVoucherError(
            `HTTP error! status: ${response.status}`,
            { responseText: errorText },
            { module: 'voucher-service', operation: 'purchase-vouchers', orderId: request.reference_no }
          );
          throw error;
        }
      }

      const data: VoucherResponse = await response.json();
      console.log("✅ [VOUCHER-SERVICE] Voucher purchase successful:", data);
      
      if (data.error) {
        console.error("❌ [VOUCHER-SERVICE] Voucher API returned error:", data.error);
        const error = frontendErrorHandler.handleVoucherError(
          data.error.description || 'Unknown error occurred',
          { voucherError: data.error },
          { module: 'voucher-service', operation: 'purchase-vouchers', orderId: request.reference_no }
        );
        throw error;
      }

      // Handle response data structure - check if it's wrapped in an API response
      let voucherData = data;
      if ((data as any).data && typeof (data as any).data === 'object') {
        // Response is wrapped in API response format
        voucherData = (data as any).data;
        console.log("📋 [VOUCHER-SERVICE] Extracted voucher data from API response wrapper");
      }

      // Check if the order status is failed
      if (voucherData.status === 'failed') {
        console.error("❌ [VOUCHER-SERVICE] Voucher order failed:", voucherData);
        const error = frontendErrorHandler.handleVoucherError(
          'Voucher order failed',
          { 
            order_id: voucherData.order_id,
            status: voucherData.status,
            failed_items: voucherData.order.order_items.filter((item: any) => item.status === 'failed'),
            failed_reasons: voucherData.order.order_items
              .filter((item: any) => item.status === 'failed')
              .map((item: any) => ({
                reward_id: item.reward_id,
                failed_reason: item.failed_reason || 'Unknown error'
              }))
          },
          { module: 'voucher-service', operation: 'purchase-vouchers', orderId: request.reference_no }
        );
        throw error;
      }

      // Check for valid statuses (including processing/pending)
      const validStatuses = ['initiated', 'processing', 'pending', 'success', 'complete', 'completed', 'failed', 'partial_success'];
      if (!validStatuses.includes(voucherData.status)) {
        console.warn("⚠️ [VOUCHER-SERVICE] Unknown voucher status:", voucherData.status);
        console.log("📋 [VOUCHER-SERVICE] Treating unknown status as pending, voucher data:", voucherData);
      } else {
        console.log(`✅ [VOUCHER-SERVICE] Voucher order status: ${voucherData.status} for order: ${voucherData.order_id}`);
      }

      return voucherData;
    } catch (error) {
      console.error('❌ [VOUCHER-SERVICE] Error purchasing vouchers:', error);
      throw error;
    }
  }

  static generateReferenceNumber(): string {
    return `rmp_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  static formatValidity(timestamp: string): string {
    const date = new Date(parseInt(timestamp) * 1000);
    return date.toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  }
}
