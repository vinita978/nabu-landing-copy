// Transaction Log Service for managing in-memory transaction logs
// This service handles the lifecycle of transaction logs without permanent storage
// Note: In development mode, Next.js may isolate memory between API routes
// This service includes fallback mechanisms to handle memory isolation

import { writeFileSync, readFileSync, existsSync, unlinkSync } from 'fs';
import path from 'path';

export interface TransactionLog {
  orderId: string;
  reportTimestamp: string;
  orderInfoJson: object;
  customerDetailsJson: object;
  cartItemsJson: object;
  pgUrlTimestamp?: string;
  pgUrlGenerationJson?: object;
  pgVerifyStatus?: string;
  pgVerifyTimestamp?: string;
  pgVerificationJson?: object;
  callbackUrl?: string;
  transactionId?: string;
  paymentMode?: string;
  amountVerification?: string;
  pgCallback?: object;
  rzpRetryAttempts?: number;
  rzpRequestTimestamp?: string;
  rzpVoucherRequestJson?: object;
  rzpResponseStatus?: string;
  rzpOrderId?: string;
  rzpVoucherResponseJson?: object;
  overallStatus: 'PENDING' | 'SUCCESS' | 'FAILED' | 'PARTIAL_SUCCESS' | 'PAYMENT_VERIFIED';
  overallStatusClass?: string;
  paymentVerifiedAt?: string;
  paymentStatus?: string;
  failedApiCalls: number;
}

// In-memory storage for transaction logs
const transactionLogs = new Map<string, TransactionLog>();

// Temporary file storage for development mode memory isolation
const TEMP_LOG_DIR = path.join(process.cwd(), 'data', 'temp-logs');
const TEMP_LOG_FILE = path.join(TEMP_LOG_DIR, 'transaction-logs.json');

/**
 * Ensure temp log directory exists
 */
function ensureTempLogDir(): void {
  try {
    if (!existsSync(TEMP_LOG_DIR)) {
      const fs = require('fs');
      fs.mkdirSync(TEMP_LOG_DIR, { recursive: true });
    }
  } catch (error) {
    console.error('❌ [TRANSACTION-LOG] Failed to create temp log directory:', error);
  }
}

/**
 * Save logs to temporary file (fallback for memory isolation)
 */
function saveLogsToFile(): void {
  try {
    ensureTempLogDir();
    const logsData = Object.fromEntries(transactionLogs);
    writeFileSync(TEMP_LOG_FILE, JSON.stringify(logsData, null, 2));
  } catch (error) {
    console.error('❌ [TRANSACTION-LOG] Failed to save logs to file:', error);
  }
}

/**
 * Load logs from temporary file (fallback for memory isolation)
 */
function loadLogsFromFile(): void {
  try {
    if (existsSync(TEMP_LOG_FILE)) {
      const fileContent = readFileSync(TEMP_LOG_FILE, 'utf-8');
      const logsData = JSON.parse(fileContent);
      
      // Clear existing logs and load from file
      transactionLogs.clear();
      Object.entries(logsData).forEach(([orderId, logData]) => {
        transactionLogs.set(orderId, logData as TransactionLog);
      });
      
    }
  } catch (error) {
    console.error('❌ [TRANSACTION-LOG] Failed to load logs from file:', error);
  }
}

/**
 * Remove temporary log file
 */
function cleanupTempFile(): void {
  try {
    if (existsSync(TEMP_LOG_FILE)) {
      unlinkSync(TEMP_LOG_FILE);
    }
  } catch (error) {
    console.error('❌ [TRANSACTION-LOG] Failed to cleanup temp file:', error);
  }
}

/**
 * Creates a new transaction log instance and adds it to the in-memory Map
 * @param orderId - Unique identifier for the transaction
 * @param initialData - Initial data containing order info, customer details, and cart items
 * @returns The created TransactionLog instance
 */
export function startLog(
  orderId: string, 
  initialData: { 
    orderInfo: object; 
    customerDetails: object; 
    cartItems: object; 
  }
): TransactionLog {
  console.log("🏁 [TRANSACTION-LOG] Starting new transaction log for orderId:", orderId);
  console.log("📊 [TRANSACTION-LOG] Initial data received:", {
    orderInfo: initialData.orderInfo,
    customerDetails: initialData.customerDetails,
    cartItemsCount: Array.isArray(initialData.cartItems) ? initialData.cartItems.length : Object.keys(initialData.cartItems).length
  });
  
  const newLog: TransactionLog = {
    orderId,
    reportTimestamp: new Date().toISOString(),
    orderInfoJson: initialData.orderInfo,
    customerDetailsJson: initialData.customerDetails,
    cartItemsJson: initialData.cartItems,
    overallStatus: 'PENDING',
    failedApiCalls: 0
  };

  transactionLogs.set(orderId, newLog);
  console.log("✅ [TRANSACTION-LOG] Transaction log created successfully for orderId:", orderId);
  console.log("📈 [TRANSACTION-LOG] Current active logs count:", transactionLogs.size);
  
  // Save to file as fallback for memory isolation
  saveLogsToFile();
  
  return newLog;
}

/**
 * Retrieves a transaction log from the in-memory Map
 * @param orderId - Unique identifier for the transaction
 * @returns The TransactionLog instance or undefined if not found
 */
export function getLog(orderId: string): TransactionLog | undefined {
  console.log("🔍 [TRANSACTION-LOG] Retrieving transaction log for orderId:", orderId);
  let log = transactionLogs.get(orderId);
  
  // If not found in memory, try loading from file (memory isolation fallback)
  if (!log) {
    console.log("📂 [TRANSACTION-LOG] Log not found in memory, attempting to load from file...");
    loadLogsFromFile();
    log = transactionLogs.get(orderId);
  }
  
  if (log) {
    console.log("✅ [TRANSACTION-LOG] Transaction log found for orderId:", orderId);
    console.log("📊 [TRANSACTION-LOG] Current log status:", {
      overallStatus: log.overallStatus,
      failedApiCalls: log.failedApiCalls,
      hasVoucherResponse: !!log.rzpVoucherResponseJson,
      hasCallback: !!log.pgCallback
    });
  } else {
    console.warn("⚠️ [TRANSACTION-LOG] Transaction log NOT found for orderId:", orderId);
    console.log("📈 [TRANSACTION-LOG] Current active logs count:", transactionLogs.size);
    console.log("📋 [TRANSACTION-LOG] Available order IDs:", Array.from(transactionLogs.keys()));
    console.log("🔍 [TRANSACTION-LOG] Checking temp file existence:", existsSync(TEMP_LOG_FILE));
  }
  
  return log;
}

/**
 * Updates an existing transaction log with new data
 * @param orderId - Unique identifier for the transaction
 * @param updates - Partial TransactionLog object with fields to update
 * @returns The updated TransactionLog instance
 * @throws Error if the log is not found
 */
export function updateLog(orderId: string, updates: Partial<TransactionLog>): TransactionLog {
  console.log("🔄 [TRANSACTION-LOG] Updating transaction log for orderId:", orderId);
  console.log("📝 [TRANSACTION-LOG] Update fields:", Object.keys(updates));
  
  const existingLog = transactionLogs.get(orderId);
  
  if (!existingLog) {
    console.error("❌ [TRANSACTION-LOG] Transaction log not found for update, orderId:", orderId);
    console.log("📈 [TRANSACTION-LOG] Current active logs count:", transactionLogs.size);
    console.log("📋 [TRANSACTION-LOG] Available order IDs:", Array.from(transactionLogs.keys()));
    throw new Error(`Transaction log not found for orderId: ${orderId}`);
  }

  const updatedLog = { ...existingLog, ...updates };
  transactionLogs.set(orderId, updatedLog);
  
  console.log("✅ [TRANSACTION-LOG] Transaction log updated successfully for orderId:", orderId);
  console.log("📊 [TRANSACTION-LOG] Updated status:", {
    overallStatus: updatedLog.overallStatus,
    failedApiCalls: updatedLog.failedApiCalls,
    lastUpdate: new Date().toISOString()
  });
  
  // Save to file as fallback for memory isolation
  saveLogsToFile();
  
  return updatedLog;
}

/**
 * Removes a transaction log from the in-memory Map
 * This should be called after emails are sent to free up memory
 * @param orderId - Unique identifier for the transaction
 */
export function endLog(orderId: string): void {
  console.log("🗑️ [TRANSACTION-LOG] Ending and cleaning up transaction log for orderId:", orderId);
  
  const logExists = transactionLogs.has(orderId);
  if (logExists) {
    const finalLog = transactionLogs.get(orderId);
    console.log("📊 [TRANSACTION-LOG] Final log state before cleanup:", {
      overallStatus: finalLog?.overallStatus,
      failedApiCalls: finalLog?.failedApiCalls,
      reportTimestamp: finalLog?.reportTimestamp
    });
    
    transactionLogs.delete(orderId);
    console.log("✅ [TRANSACTION-LOG] Transaction log successfully deleted for orderId:", orderId);
  } else {
    console.warn("⚠️ [TRANSACTION-LOG] Attempted to delete non-existent log for orderId:", orderId);
  }
  
  console.log("📈 [TRANSACTION-LOG] Remaining active logs count:", transactionLogs.size);
  
  if (transactionLogs.size > 0) {
    console.log("📋 [TRANSACTION-LOG] Remaining active order IDs:", Array.from(transactionLogs.keys()));
    // Update temp file with remaining logs
    saveLogsToFile();
  } else {
    console.log("🧹 [TRANSACTION-LOG] All transaction logs cleaned up - memory is clear");
    // Clean up temp file when all logs are cleared
    cleanupTempFile();
  }
}

/**
 * Utility function to get the current size of the transaction logs Map
 * Useful for monitoring memory usage
 * @returns Number of active transaction logs
 */
export function getActiveLogsCount(): number {
  return transactionLogs.size;
}

/**
 * Utility function to get all active order IDs
 * Useful for debugging purposes
 * @returns Array of active order IDs
 */
export function getActiveOrderIds(): string[] {
  return Array.from(transactionLogs.keys());
}
