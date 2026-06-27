import { safeLocalStorage } from "../lib/localStorage";

const REWARDS_CACHE_KEY = "nabu_rewards_cache";
const CACHE_EXPIRY_HOURS = 24;
const CACHE_EXPIRY_MS = CACHE_EXPIRY_HOURS * 60 * 60 * 1000;

type CachedRewardsData = {
  items: any[];
  count: number;
  timestamp: number;
  expiresAt: number;
};

/**
 * Check if cached rewards data is still valid (not expired)
 */
export function isRewardsCacheValid(): boolean {
  const cached = safeLocalStorage.getItem(REWARDS_CACHE_KEY);
  if (!cached) return false;

  try {
    const data: CachedRewardsData = JSON.parse(cached);
    const now = Date.now();
    
    // Check if cache has expired
    if (now > data.expiresAt) {
      console.log("🔄 [REWARD-CACHE] Cache expired, needs refresh");
      return false;
    }

    // Check if data structure is valid
    if (!Array.isArray(data.items) || typeof data.count !== "number") {
      console.warn("⚠️ [REWARD-CACHE] Invalid cache structure");
      return false;
    }

    console.log("✅ [REWARD-CACHE] Cache is valid, expires in", 
      Math.round((data.expiresAt - now) / (60 * 60 * 1000)), "hours");
    return true;
  } catch (error) {
    console.error("❌ [REWARD-CACHE] Error parsing cache:", error);
    return false;
  }
}

/**
 * Get cached rewards data
 */
export function getCachedRewards(): CachedRewardsData | null {
  if (!isRewardsCacheValid()) {
    return null;
  }

  const cached = safeLocalStorage.getItem(REWARDS_CACHE_KEY);
  if (!cached) return null;

  try {
    return JSON.parse(cached) as CachedRewardsData;
  } catch (error) {
    console.error("❌ [REWARD-CACHE] Error parsing cache:", error);
    return null;
  }
}

/**
 * Save rewards data to cache with 24-hour expiry
 */
export function saveRewardsToCache(items: any[], count: number): void {
  const now = Date.now();
  const data: CachedRewardsData = {
    items,
    count,
    timestamp: now,
    expiresAt: now + CACHE_EXPIRY_MS,
  };

  try {
    safeLocalStorage.setItem(REWARDS_CACHE_KEY, JSON.stringify(data));
    console.log("💾 [REWARD-CACHE] Saved", items.length, "rewards to cache, expires at", 
      new Date(data.expiresAt).toLocaleString());
  } catch (error) {
    console.error("❌ [REWARD-CACHE] Error saving to cache:", error);
  }
}

/**
 * Clear the rewards cache
 */
export function clearRewardsCache(): void {
  safeLocalStorage.removeItem(REWARDS_CACHE_KEY);
  console.log("🗑️ [REWARD-CACHE] Cache cleared");
}

/**
 * Get cache expiry information
 */
export function getCacheInfo(): { 
  isValid: boolean; 
  expiresAt: number | null; 
  itemsCount: number;
  ageHours: number | null;
} {
  const cached = safeLocalStorage.getItem(REWARDS_CACHE_KEY);
  if (!cached) {
    return { isValid: false, expiresAt: null, itemsCount: 0, ageHours: null };
  }

  try {
    const data: CachedRewardsData = JSON.parse(cached);
    const now = Date.now();
    const isValid = now <= data.expiresAt;
    const ageHours = isValid ? (now - data.timestamp) / (60 * 60 * 1000) : null;
    
    return {
      isValid,
      expiresAt: data.expiresAt,
      itemsCount: data.items.length,
      ageHours,
    };
  } catch (error) {
    return { isValid: false, expiresAt: null, itemsCount: 0, ageHours: null };
  }
}

/**
 * Get brand name for a reward by reward_id from cache
 * Returns the brand.name if found, otherwise null
 */
export function getBrandNameByRewardId(rewardId: string): string | null {
  const cached = getCachedRewards();
  if (!cached) {
    return null;
  }

  try {
    const reward = cached.items.find((item: any) => item.id === rewardId);
    if (reward && reward.brand && reward.brand.name) {
      return reward.brand.name;
    }
    return null;
  } catch (error) {
    console.error("❌ [REWARD-CACHE] Error finding brand name:", error);
    return null;
  }
}

/**
 * Get full reward details by reward_id from cache
 * Returns the full reward item if found, otherwise null
 */
export function getRewardById(rewardId: string): any | null {
  const cached = getCachedRewards();
  if (!cached) {
    return null;
  }

  try {
    const reward = cached.items.find((item: any) => item.id === rewardId);
    return reward || null;
  } catch (error) {
    console.error("❌ [REWARD-CACHE] Error finding reward:", error);
    return null;
  }
}

