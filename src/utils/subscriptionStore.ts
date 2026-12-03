import { useState, useEffect } from "react";

export type SubscriptionTier = "Starter" | "Pro" | "Elite";

export interface PermissionStatus {
  hasAccess: boolean;
  tier: SubscriptionTier;
  maxDailyQueries: number;
  queriesUsedToday: number;
  reason?: string;
  allowedFeatures: string[];
}

const TIER_STORAGE_KEY = "investor_lab_subscription_tier";
const USAGE_STORAGE_KEY = "investor_lab_ai_daily_usage";

export function getSubscriptionTier(): SubscriptionTier {
  if (typeof window === "undefined") return "Pro";
  const saved = localStorage.getItem(TIER_STORAGE_KEY);
  if (saved === "Starter" || saved === "Pro" || saved === "Elite") {
    return saved;
  }
  return "Pro"; // Default to Pro so user gets immediate educational access
}

export function setSubscriptionTier(tier: SubscriptionTier) {
  if (typeof window === "undefined") return;
  localStorage.setItem(TIER_STORAGE_KEY, tier);
  window.dispatchEvent(new CustomEvent("subscription_tier_changed", { detail: tier }));
}

export function getDailyQueryCount(): { count: number; date: string } {
  if (typeof window === "undefined") return { count: 0, date: new Date().toISOString().slice(0, 10) };
  try {
    const raw = localStorage.getItem(USAGE_STORAGE_KEY);
    const today = new Date().toISOString().slice(0, 10);
    if (raw) {
      const data = JSON.parse(raw);
      if (data.date === today) {
        return data;
      }
    }
    return { count: 0, date: today };
  } catch {
    return { count: 0, date: new Date().toISOString().slice(0, 10) };
  }
}

export function incrementDailyQueryCount(): number {
  if (typeof window === "undefined") return 1;
  const current = getDailyQueryCount();
  const next = current.count + 1;
  const today = new Date().toISOString().slice(0, 10);
  localStorage.setItem(USAGE_STORAGE_KEY, JSON.stringify({ count: next, date: today }));
  window.dispatchEvent(new CustomEvent("ai_usage_updated", { detail: next }));
  return next;
}

export function checkAIPermissions(tierOverride?: SubscriptionTier): PermissionStatus {
  const tier = tierOverride ?? getSubscriptionTier();
  const usage = getDailyQueryCount();

  if (tier === "Starter") {
    return {
      hasAccess: false,
      tier: "Starter",
      maxDailyQueries: 0,
      queriesUsedToday: usage.count,
      reason: "Starter tier (₹299/mo) includes basic pitches and reveals, but does not include AI Educational Chatbot access. Upgrade to Pro or Elite to unlock.",
      allowedFeatures: ["Free Trial Pitch", "Basic Case Studies", "Historical Decision Reveals"]
    };
  }

  if (tier === "Pro") {
    const max = 25;
    return {
      hasAccess: usage.count < max,
      tier: "Pro",
      maxDailyQueries: max,
      queriesUsedToday: usage.count,
      reason: usage.count >= max ? "Daily Pro query limit reached (25/25). Upgrade to Elite for unlimited AI access." : undefined,
      allowedFeatures: [
        "Educational AI Chatbot Access",
        "Financial Terms & Valuation Explanations",
        "Investor Case Study Insights",
        "Personalised Learning Levels"
      ]
    };
  }

  // Elite Tier
  return {
    hasAccess: true,
    tier: "Elite",
    maxDailyQueries: 99999,
    queriesUsedToday: usage.count,
    allowedFeatures: [
      "Unlimited AI Chatbot Access",
      "Interactive Practice Question Generator",
      "Deep Strategy Breakdowns",
      "Cap Table & Financial Modeling Guidance",
      "Personalised Learning Levels"
    ]
  };
}

export function useSubscription() {
  const [tier, setTier] = useState<SubscriptionTier>(getSubscriptionTier);
  const [permissions, setPermissions] = useState<PermissionStatus>(() => checkAIPermissions(tier));

  useEffect(() => {
    const handleTierChange = (e: Event) => {
      const customEvent = e as CustomEvent<SubscriptionTier>;
      const newTier = customEvent.detail;
      setTier(newTier);
      setPermissions(checkAIPermissions(newTier));
    };

    const handleUsageChange = () => {
      setPermissions(checkAIPermissions(tier));
    };

    window.addEventListener("subscription_tier_changed", handleTierChange);
    window.addEventListener("ai_usage_updated", handleUsageChange);

    return () => {
      window.removeEventListener("subscription_tier_changed", handleTierChange);
      window.removeEventListener("ai_usage_updated", handleUsageChange);
    };
  }, [tier]);

  return {
    tier,
    permissions,
    setTier: (t: SubscriptionTier) => {
      setSubscriptionTier(t);
      setTier(t);
      setPermissions(checkAIPermissions(t));
    }
  };
}
