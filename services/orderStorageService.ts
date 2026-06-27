import { OrderDetails } from '../types/payment';
import fs from 'fs';
import path from 'path';

/**
 * File-based order storage for server-side use
 * This ensures orders persist between API calls and server restarts
 */
class OrderStorageService {
  private static readonly STORAGE_FILE = path.join(process.cwd(), 'data', 'orders.json');
  private static orders: Map<string, OrderDetails> = new Map();
  private static initialized = false;

  /**
   * Initialize storage - load existing orders from file
   */
  private static initialize(): void {
    if (this.initialized) return;
    
    try {
      // Ensure data directory exists
      const dataDir = path.dirname(this.STORAGE_FILE);
      if (!fs.existsSync(dataDir)) {
        fs.mkdirSync(dataDir, { recursive: true });
      }

      // Load existing orders from file
      if (fs.existsSync(this.STORAGE_FILE)) {
        const fileContent = fs.readFileSync(this.STORAGE_FILE, 'utf8');
        const ordersData = JSON.parse(fileContent);
        
        // Convert back to Map
        this.orders = new Map(Object.entries(ordersData));
        console.log("📁 [ORDER-STORAGE] Loaded orders from file:", this.orders.size);
      } else {
        console.log("📁 [ORDER-STORAGE] No existing orders file found, starting fresh");
      }
      
      this.initialized = true;
    } catch (error) {
      console.error("❌ [ORDER-STORAGE] Failed to initialize storage:", error);
      // Continue with empty storage
      this.orders = new Map();
      this.initialized = true;
    }
  }

  /**
   * Save orders to file
   */
  private static persistToFile(): void {
    try {
      const ordersData = Object.fromEntries(this.orders);
      fs.writeFileSync(this.STORAGE_FILE, JSON.stringify(ordersData, null, 2));
      console.log("💾 [ORDER-STORAGE] Orders persisted to file");
    } catch (error) {
      console.error("❌ [ORDER-STORAGE] Failed to persist orders:", error);
    }
  }

  /**
   * Store order details
   */
  static storeOrder(order: OrderDetails): void {
    this.initialize();
    console.log("💾 [ORDER-STORAGE] Storing order:", order.order_id);
    console.log("💾 [ORDER-STORAGE] Order details:", JSON.stringify(order, null, 2));
    this.orders.set(order.order_id, order);
    console.log("💾 [ORDER-STORAGE] Total orders stored:", this.orders.size);
    this.persistToFile();
  }

  /**
   * Get order by ID
   */
  static getOrder(orderId: string): OrderDetails | null {
    this.initialize();
    const order = this.orders.get(orderId);
    console.log("📖 [ORDER-STORAGE] Retrieving order:", orderId, "Found:", !!order);
    return order || null;
  }

  /**
   * Update order status
   */
  static updateOrderStatus(orderId: string, status: OrderDetails['status'], paymentId?: string): void {
    this.initialize();
    const order = this.orders.get(orderId);
    if (order) {
      order.status = status;
      if (paymentId) {
        order.payment_id = paymentId;
      }
      console.log("🔄 [ORDER-STORAGE] Updated order status:", orderId, "Status:", status);
      this.persistToFile();
    } else {
      console.warn("⚠️ [ORDER-STORAGE] Order not found for status update:", orderId);
    }
  }

  /**
   * Remove completed orders
   */
  static removeCompletedOrders(): void {
    this.initialize();
    const initialSize = this.orders.size;
    for (const [orderId, order] of this.orders.entries()) {
      if (order.status === 'completed') {
        this.orders.delete(orderId);
      }
    }
    const finalSize = this.orders.size;
    console.log("🧹 [ORDER-STORAGE] Cleaned completed orders:", initialSize - finalSize, "removed");
    this.persistToFile();
  }

  /**
   * Get all orders (for debugging)
   */
  static getAllOrders(): OrderDetails[] {
    this.initialize();
    return Array.from(this.orders.values());
  }

  /**
   * Get storage statistics
   */
  static getStats(): { total: number; byStatus: Record<string, number> } {
    this.initialize();
    const stats = { total: this.orders.size, byStatus: {} as Record<string, number> };
    
    for (const order of this.orders.values()) {
      stats.byStatus[order.status] = (stats.byStatus[order.status] || 0) + 1;
    }
    
    return stats;
  }

  /**
   * Clear all orders (for testing)
   */
  static clearAllOrders(): void {
    this.initialize();
    const initialSize = this.orders.size;
    this.orders.clear();
    console.log("🧹 [ORDER-STORAGE] Cleared all orders:", initialSize, "removed");
    this.persistToFile();
  }
}

export default OrderStorageService;
