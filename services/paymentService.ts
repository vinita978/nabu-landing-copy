import {
  PaymentGatewayRequest,
  PaymentGatewayResponse,
  PaymentVerificationRequest,
  PaymentVerificationResponse,
  OrderDetails,
} from "../types/payment";
import { frontendErrorHandler } from "../lib/frontendErrorHandler";

export class PaymentService {
  private static readonly BASE_URL = "/api/pg";

  /**
   * Generate payment gateway URL for checkout
   */
  static async generatePaymentUrl(
    request: PaymentGatewayRequest,
  ): Promise<PaymentGatewayResponse> {
    try {
      const response = await fetch(`${this.BASE_URL}/generate-url`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(request),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        const frontendError = frontendErrorHandler.handleApiError(
          errorData,
          { module: 'payment-service', operation: 'generate-payment-url' }
        );
        throw frontendError;
      }

      const data: PaymentGatewayResponse = await response.json();

      if (data.status !== 1) {
        const error = frontendErrorHandler.handlePaymentError(
          data.message || "Failed to generate payment URL",
          { response: data },
          { module: 'payment-service', operation: 'generate-payment-url' }
        );
        throw error;
      }

      return data;
    } catch (error) {
      console.error("Error generating payment URL:", error);
      throw error;
    }
  }

  /**
   * Verify payment status after redirect
   */
  static async verifyPayment(
    request: PaymentVerificationRequest,
  ): Promise<PaymentVerificationResponse> {
    try {
      const response = await fetch(`${this.BASE_URL}/verify-payment`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(request),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        const frontendError = frontendErrorHandler.handleApiError(
          errorData,
          { module: 'payment-service', operation: 'verify-payment', orderId: request.order_id }
        );
        throw frontendError;
      }

      const data: PaymentVerificationResponse = await response.json();

      if (data.status !== 1) {
        const error = frontendErrorHandler.handlePaymentError(
          data.message || "Failed to verify payment",
          { response: data },
          { module: 'payment-service', operation: 'verify-payment', orderId: request.order_id }
        );
        throw error;
      }

      return data;
    } catch (error) {
      console.error("Error verifying payment:", error);
      throw error;
    }
  }

  /**
   * Store order details in localStorage for payment tracking
   */
  static storeOrderDetails(order: OrderDetails): void {
    try {
      const existingOrders = this.getStoredOrders();
      existingOrders[order.order_id] = order;
      localStorage.setItem("nabu_orders", JSON.stringify(existingOrders));
    } catch (error) {
      console.error("Error storing order details:", error);
    }
  }

  /**
   * Get stored order details from localStorage
   */
  static getStoredOrders(): Record<string, OrderDetails> {
    try {
      const stored = localStorage.getItem("nabu_orders");
      return stored ? JSON.parse(stored) : {};
    } catch (error) {
      console.error("Error retrieving stored orders:", error);
      return {};
    }
  }

  /**
   * Get specific order by ID
   */
  static getStoredOrder(orderId: string): OrderDetails | null {
    try {
      const orders = this.getStoredOrders();
      return orders[orderId] || null;
    } catch (error) {
      console.error("Error retrieving order:", error);
      return null;
    }
  }

  /**
   * Update order status
   */
  static updateOrderStatus(
    orderId: string,
    status: OrderDetails["status"],
    paymentId?: string,
  ): void {
    try {
      const orders = this.getStoredOrders();
      if (orders[orderId]) {
        orders[orderId].status = status;
        if (paymentId) {
          orders[orderId].payment_id = paymentId;
        }
        localStorage.setItem("nabu_orders", JSON.stringify(orders));
      }
    } catch (error) {
      console.error("Error updating order status:", error);
    }
  }

  /**
   * Clear completed orders from storage
   */
  static clearCompletedOrders(): void {
    try {
      const orders = this.getStoredOrders();
      const pendingOrders = Object.fromEntries(
        Object.entries(orders).filter(
          ([_, order]) => order.status !== "completed",
        ),
      );
      localStorage.setItem("nabu_orders", JSON.stringify(pendingOrders));
    } catch (error) {
      console.error("Error clearing completed orders:", error);
    }
  }

  /**
   * Generate unique order ID
   */
  static generateOrderId(): string {
    return `nabu_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  /**
   * Server-side order storage methods (for API routes)
   */
  static storeOrderServerSide(order: OrderDetails): void {
    // This will be implemented by the server-side storage service
    console.log("💾 [PAYMENT-SERVICE] Storing order server-side:", order.order_id);
  }

  static getOrderServerSide(orderId: string): OrderDetails | null {
    // This will be implemented by the server-side storage service
    console.log("📖 [PAYMENT-SERVICE] Getting order server-side:", orderId);
    return null;
  }

  /**
   * Verify payment amount matches expected amount
   * @param expectedAmount - The original order amount
   * @param callbackAmount - The amount from payment gateway callback
   * @returns boolean indicating if amounts match (with tolerance for decimal precision)
   */
  static verifyPaymentAmount(expectedAmount: number | string, callbackAmount: number | string): boolean {
    const expectedNum = typeof expectedAmount === 'number' ? expectedAmount : parseFloat(String(expectedAmount));
    const callbackNum = typeof callbackAmount === 'number' ? callbackAmount : parseFloat(String(callbackAmount));
    
    // Allow for small decimal precision differences (0.01)
    const difference = Math.abs(expectedNum - callbackNum);
    const isMatch = difference <= 0.01;
    
    console.log("🔍 [PAYMENT-SERVICE] Amount verification:", {
      expected: expectedNum,
      callback: callbackNum,
      difference: difference,
      match: isMatch
    });
    
    return isMatch;
  }
}
