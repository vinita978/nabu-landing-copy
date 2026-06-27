/**
 * Razorpay API utility functions
 * Handles secure API calls to Razorpay with Basic Auth
 */

interface RazorpayConfig {
  baseUrl: string;
  programId: string | undefined;
}

const RAZORPAY_CONFIG: RazorpayConfig = {
  baseUrl: "https://api.razorpay.com/v1/engage/marketplace",
  programId: process.env.RZP_PROGRAM,
};

/**
 * Get Razorpay Basic Auth credentials from environment variables
 */
function getRazorpayCredentials(): { username: string; password: string } {
  const username = process.env.RZP_USER;
  const password = process.env.RZP_PASS;

  if (!username || !password) {
    throw new Error(
      "Razorpay credentials not configured. Please set RZP_USER and RZP_PASS environment variables.",
    );
  }

  return { username, password };
}

/**
 * Create Basic Auth header for Razorpay API
 */
function createAuthHeader(): string {
  const { username, password } = getRazorpayCredentials();
  const credentials = Buffer.from(`${username}:${password}`).toString("base64");
  return `Basic ${credentials}`;
}

/**
 * Make a request to Razorpay API
 */
async function makeRazorpayRequest(
  endpoint: string,
  options: RequestInit = {},
): Promise<Response> {
  const authHeader = createAuthHeader();
  const url = `${RAZORPAY_CONFIG.baseUrl}/program/${RAZORPAY_CONFIG.programId}${endpoint}`;


  const startTime = Date.now();
  const response = await fetch(url, {
    ...options,
    headers: {
      Authorization: authHeader,
      "Content-Type": "application/json",
      // 'kong-debug': '1',
      ...options.headers,
    },
  });
  const duration = Date.now() - startTime;


  return response;
}

/**
 * Get rewards from Razorpay API with optional pagination
 */
export async function getRewards(pageId?: string): Promise<any> {
  try {
    // Build endpoint with pagination parameter if provided
    const endpoint = pageId ? `/rewards?page_id=${pageId}` : "/rewards";
    console.log("🎯 [RAZORPAY-GET-REWARDS] Fetching rewards with endpoint:", endpoint);
    
    const response = await makeRazorpayRequest(endpoint);

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      console.error("❌ [RAZORPAY-GET-REWARDS] Error response body:", JSON.stringify(errorData, null, 2));
      console.error("❌ [RAZORPAY-GET-REWARDS] Full Razorpay API response:", {
        status: response.status,
        statusText: response.statusText,
        headers: Object.fromEntries(response.headers.entries()),
        body: errorData
      });
      throw new Error(
        `Razorpay API error: ${response.status} ${response.statusText}`,
      );
    }

    const data = await response.json();

    // Transform response: divide eligible_fixed_denomination and eligible_range_denomination by 100
    if (data.items && Array.isArray(data.items)) {
      data.items = data.items.map((item: any) => {
        if (
          item.eligible_fixed_denomination &&
          Array.isArray(item.eligible_fixed_denomination)
        ) {
          item.eligible_fixed_denomination =
            item.eligible_fixed_denomination.map(
              (amount: number) => Math.round((amount / 100) * 100) / 100, // Round to 2 decimal places
            );
        }

        if (
          item.eligible_range_denomination &&
          Array.isArray(item.eligible_range_denomination)
        ) {
          item.eligible_range_denomination =
            item.eligible_range_denomination.map(
              (amount: number) => Math.round((amount / 100) * 100) / 100, // Round to 2 decimal places
            );
        }

        return item;
      });
    }

    return data;
  } catch (error) {
    console.error("Error fetching rewards from Razorpay:", error);
    throw error;
  }
}

/**
 * Retry configuration for voucher orders
 */
const RETRY_CONFIG = {
  maxRetries: 2,
  baseDelay: 1000, // 1 second
  maxDelay: 10000, // 10 seconds
  backoffMultiplier: 2,
};

/**
 * Helper function to check if error is wallet debit failure
 */
function isWalletDebitFailure(errorData: any): boolean {
  return (
    errorData?.code === 3 &&
    errorData?.message === "BAD_REQUEST_ERROR_WALLET_DEBIT_FAILURE" &&
    errorData?.details?.some(
      (detail: any) =>
        detail?.code === "BAD_REQUEST_ERROR" &&
        detail?.description === "wallet debit failed" &&
        detail?.step === "wallet_debit",
    )
  );
}

/**
 * Helper function to check if error is a validation failure (non-retryable)
 */
function isValidationFailure(errorData: any): boolean {
  return (
    errorData?.code === 3 &&
    errorData?.message === "BAD_REQUEST_ERROR_INVALID_REWARDS" &&
    errorData?.details?.some(
      (detail: any) =>
        detail?.code === "BAD_REQUEST_ERROR" &&
        detail?.step === "validation" &&
        detail?.reason === "validation_error"
    )
  );
}

/**
 * Helper function to check if error should not be retried
 */
function isNonRetryableError(errorData: any): boolean {
  return isWalletDebitFailure(errorData) || isValidationFailure(errorData);
}

/**
 * Helper function to calculate delay with exponential backoff
 */
function calculateDelay(attempt: number): number {
  const delay =
    RETRY_CONFIG.baseDelay *
    Math.pow(RETRY_CONFIG.backoffMultiplier, attempt - 1);
  return Math.min(delay, RETRY_CONFIG.maxDelay);
}

/**
 * Helper function to sleep
 */
function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Create an order/voucher through Razorpay API with retry logic
 */
export async function createOrder(orderData: any): Promise<any> {
  let lastError: any = null;

  for (let attempt = 1; attempt <= RETRY_CONFIG.maxRetries; attempt++) {
    try {
      console.log(
        `🔄 [RAZORPAY-CREATE-ORDER] Attempt ${attempt}/${RETRY_CONFIG.maxRetries} - Creating order`,
      );

      // Transform request body: multiply rewards[].denomination by 100
      const transformedOrderData = { ...orderData };
      if (
        transformedOrderData.rewards &&
        Array.isArray(transformedOrderData.rewards)
      ) {
        transformedOrderData.rewards = transformedOrderData.rewards.map(
          (reward: any) => ({
            ...reward,
            denomination: reward.denomination
              ? reward.denomination * 100
              : reward.denomination,
          }),
        );
      }

      console.log("📦 [RAZORPAY-CREATE-ORDER] Original order data:", JSON.stringify(orderData, null, 2));
      // console.log("🔄 [RAZORPAY-CREATE-ORDER] Transformed order data:", JSON.stringify(transformedOrderData, null, 2));

      const response = await makeRazorpayRequest("/orders", {
        method: "POST",
        body: JSON.stringify(transformedOrderData),
      });

      console.log(
        `📡 [RAZORPAY-CREATE-ORDER] Attempt ${attempt} - Response status:`,
        response.status,
      );

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        console.error(
          `❌ [RAZORPAY-CREATE-ORDER] Attempt ${attempt} - Error response:`,
          errorData,
        );

        // Check if this is a non-retryable error (validation failures, etc.)
        if (isNonRetryableError(errorData)) {
          console.log(
            `❌ [RAZORPAY-CREATE-ORDER] Non-retryable error detected. Failing immediately.`,
          );
          throw new Error(`Razorpay API error: ${response.status} ${response.statusText} - ${JSON.stringify(errorData)}`);
        }

        // Check if this is a wallet debit failure that we should retry
        if (
          isWalletDebitFailure(errorData) &&
          attempt < RETRY_CONFIG.maxRetries
        ) {
          const delay = calculateDelay(attempt);
          console.log(
            `⏳ [RAZORPAY-CREATE-ORDER] Wallet debit failure detected. Retrying in ${delay}ms...`,
          );
          lastError = errorData;
          await sleep(delay);
          continue;
        }

        // If not a retryable error or max retries reached, throw the error
        throw new Error(
          `Razorpay API error: ${response.status} ${response.statusText} - ${JSON.stringify(errorData)}`,
        );
      }

      const data = await response.json();
      console.log(
        `✅ [RAZORPAY-CREATE-ORDER] Attempt ${attempt} - Success response:`,
        JSON.stringify(data, null, 2),
      );
      console.log("📦 [RAZORPAY-CREATE-ORDER] Response body details:", {
        hasOrder: !!data.order,
        orderId: data.order?.id,
        orderAmount: data.order_amount,
        status: data.status,
        hasError: !!data.error
      });

      // Check if the API returned an error in the response body
      if (data.error) {
        console.error(
          `❌ [RAZORPAY-CREATE-ORDER] Attempt ${attempt} - Order API returned error:`,
          data.error,
        );

        // Check if this is a non-retryable error (validation failures, etc.)
        if (isNonRetryableError(data.error)) {
          console.log(
            `❌ [RAZORPAY-CREATE-ORDER] Non-retryable error in response body. Failing immediately.`,
          );
          throw new Error(`Razorpay order error: ${JSON.stringify(data.error)}`);
        }

        // Check if this is a wallet debit failure that we should retry
        if (
          isWalletDebitFailure(data.error) &&
          attempt < RETRY_CONFIG.maxRetries
        ) {
          const delay = calculateDelay(attempt);
          console.log(
            `⏳ [RAZORPAY-CREATE-ORDER] Wallet debit failure in response body. Retrying in ${delay}ms...`,
          );
          lastError = data.error;
          await sleep(delay);
          continue;
        }

        // If not a retryable error or max retries reached, throw the error
        throw new Error(`Razorpay order error: ${JSON.stringify(data.error)}`);
      }

      // Transform response: divide order_amount and denomination by 100
      if (data.order_amount) {
        data.order_amount = (parseFloat(data.order_amount) / 100).toString();
      }

      if (data.order?.order_items && Array.isArray(data.order.order_items)) {
        data.order.order_items = data.order.order_items.map((item: any) => {
          if (item.denomination) {
            item.denomination = (
              parseFloat(item.denomination) / 100
            ).toString();
          }
          return item;
        });
      }

      return data;
    } catch (error) {
      console.error(
        `❌ [RAZORPAY-CREATE-ORDER] Attempt ${attempt} failed:`,
        error,
      );
      lastError = error;

      // If this is the last attempt, throw the error
      if (attempt === RETRY_CONFIG.maxRetries) {
        throw error;
      }

      // For other errors, wait before retrying
      const delay = calculateDelay(attempt);
      console.log(
        `⏳ [RAZORPAY-CREATE-ORDER] Attempt ${attempt} failed. Retrying in ${delay}ms...`,
      );
      await sleep(delay);
    }
  }

  // This should never be reached, but just in case
  throw lastError || new Error("Max retries exceeded");
}

/**
 * Get orders from Razorpay API
 */
export async function getOrders(): Promise<any> {
  try {
    const response = await makeRazorpayRequest("/orders");

    if (!response.ok) {
      throw new Error(
        `Razorpay API error: ${response.status} ${response.statusText}`,
      );
    }

    const data = await response.json();

    // Transform response: divide order_amount and denomination by 100
    if (data.items && Array.isArray(data.items)) {
      data.items = data.items.map((order: any) => {
        if (order.order_amount) {
          order.order_amount = (
            parseFloat(order.order_amount) / 100
          ).toString();
        }

        if (
          order.order?.order_items &&
          Array.isArray(order.order.order_items)
        ) {
          order.order.order_items = order.order.order_items.map((item: any) => {
            if (item.denomination) {
              item.denomination = (
                parseFloat(item.denomination) / 100
              ).toString();
            }
            return item;
          });
        }

        return order;
      });
    }

    return data;
  } catch (error) {
    console.error("Error fetching orders from Razorpay:", error);
    throw error;
  }
}

/**
 * Get a specific order by ID from Razorpay API
 */
export async function getOrderById(orderId: string): Promise<any> {
  try {
    const response = await makeRazorpayRequest(`/orders/${orderId}`);

    if (!response.ok) {
      throw new Error(
        `Razorpay API error: ${response.status} ${response.statusText}`,
      );
    }

    const data = await response.json();

    // Transform response: divide order_amount and denomination by 100
    if (data.order_amount) {
      data.order_amount = (parseFloat(data.order_amount) / 100).toString();
    }

    if (data.order?.order_items && Array.isArray(data.order.order_items)) {
      data.order.order_items = data.order.order_items.map((item: any) => {
        if (item.denomination) {
          item.denomination = (parseFloat(item.denomination) / 100).toString();
        }
        return item;
      });
    }

    return data;
  } catch (error) {
    console.error("Error fetching order by ID from Razorpay:", error);
    throw error;
  }
}

/**
 * Create a reward through Razorpay API
 */
export async function createReward(rewardData: any): Promise<any> {
  try {
    const response = await makeRazorpayRequest("/rewards", {
      method: "POST",
      body: JSON.stringify(rewardData),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      console.error("❌ [RAZORPAY-CREATE-REWARD] Error response body:", JSON.stringify(errorData, null, 2));
      console.error("❌ [RAZORPAY-CREATE-REWARD] Full Razorpay API response:", {
        status: response.status,
        statusText: response.statusText,
        headers: Object.fromEntries(response.headers.entries()),
        body: errorData
      });
      throw new Error(
        `Razorpay API error: ${response.status} ${response.statusText}`,
      );
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error creating reward with Razorpay:", error);
    throw error;
  }
}

/**
 * Validate Razorpay configuration
 */
export function validateRazorpayConfig(): boolean {
  try {
    getRazorpayCredentials();
    return true;
  } catch (error) {
    console.error("Razorpay configuration validation failed:", error);
    return false;
  }
}
