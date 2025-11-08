"use client"

import mixpanel from "mixpanel-browser"

let isInitialized = false

// Initialize Mixpanel
if (typeof window !== "undefined") {
  const token = process.env.NEXT_PUBLIC_MIXPANEL_TOKEN

  if (token) {
    mixpanel.init(token, {
      debug: process.env.NODE_ENV === "development",
      track_pageview: false, // We'll track pageviews manually
      persistence: "localStorage",
    })
    isInitialized = true
  }
}

// Helper to check if Mixpanel is initialized
const isMixpanelReady = () => {
  return typeof window !== "undefined" && isInitialized
}

// Track screen view
export const trackScreenView = (screenName: string, properties?: Record<string, any>) => {
  if (!isMixpanelReady()) return

  mixpanel.track("BLOKWEB Screen Viewed", {
    screen_name: screenName,
    ...properties,
  })
}

// Track session start
export const trackSessionStart = (properties?: Record<string, any>) => {
  if (!isMixpanelReady()) return
  if (typeof window === "undefined") return

  // Check if session already started in this browser session
  const sessionStarted = sessionStorage.getItem("mixpanel_session_started")
  if (sessionStarted) return

  // Mark session as started
  sessionStorage.setItem("mixpanel_session_started", "true")

  mixpanel.track("BLOKWEB Session Start", {
    timestamp: new Date().toISOString(),
    ...properties,
  })
}

// Track A/B test variant
export const trackABTestVariant = (variant: string) => {
  if (!isMixpanelReady()) return

  mixpanel.register({
    ab_test_variant: variant,
  })

  mixpanel.track("BLOKWEB AB Test Variant Assigned", {
    variant,
  })
}

// Track Shopify button click
export const trackShopifyButtonClick = (variant: string, properties?: Record<string, any>) => {
  if (!isMixpanelReady()) return

  mixpanel.track("BLOKWEB Shopify Button Clicked", {
    variant,
    ...properties,
  })
}

// Add UTM parameters to URL
export const addUTMParameters = (url: string, variant: string): string => {
  try {
    const urlObj = new URL(url)
    urlObj.searchParams.set("utm_source", "onboarding_flow")
    urlObj.searchParams.set("utm_medium", "web")
    urlObj.searchParams.set("utm_campaign", "blok_onboarding")
    urlObj.searchParams.set("utm_content", variant)
    return urlObj.toString()
  } catch (error) {
    // If URL parsing fails, append query string manually
    const separator = url.includes("?") ? "&" : "?"
    return `${url}${separator}utm_source=onboarding_flow&utm_medium=web&utm_campaign=blok_onboarding&utm_content=${variant}`
  }
}

// Track custom event
export const trackEvent = (eventName: string, properties?: Record<string, any>) => {
  if (!isMixpanelReady()) return

  mixpanel.track(eventName, properties)
}

// Identify user (if you have user ID)
export const identifyUser = (userId: string, properties?: Record<string, any>) => {
  if (!isMixpanelReady()) return

  mixpanel.identify(userId)
  if (properties) {
    mixpanel.people.set(properties)
  }
}
