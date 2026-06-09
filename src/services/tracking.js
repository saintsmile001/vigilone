import { supabase } from './supabase'

// Event Names Constants
export const TRACKING_EVENTS = {
  PAGE_VIEW: 'page_view',
  HERO_CTA_CLICK: 'hero_cta_click',
  LEARN_MORE_CLICK: 'learn_more_click',
  PACKAGE_SELECTED: 'package_selected',
  WAITLIST_FORM_STARTED: 'waitlist_form_started',
  WAITLIST_FORM_SUBMITTED: 'waitlist_form_submitted',
  DEMO_REQUESTED: 'demo_requested',
  WHATSAPP_CLICKED: 'whatsapp_clicked',
}

// Generate or retrieve persistent Session ID
const SESSION_KEY = 'vigilone_session_id'

export function getSessionId() {
  let sessionId = localStorage.getItem(SESSION_KEY)
  if (!sessionId) {
    // Upgraded to a cryptographically secure, collision-free unique identifier
    sessionId = `session_${crypto.randomUUID()}`
    localStorage.setItem(SESSION_KEY, sessionId)
  }
  return sessionId
}

/**
 * Tracks user events to Supabase database.
 * @param {string} eventName - One of the TRACKING_EVENTS
 * @param {Object} metadata - Optional payload with additional event details
 */
export async function trackEvent(eventName, metadata = {}) {
  const sessionId = getSessionId()
  
  // Extract tracking parameters dynamically
  const pageUrl = window.location.href
  const referrer = document.referrer || null
  const userAgent = navigator.userAgent
  
  console.log(`[Tracking] ${eventName}`, { 
    sessionId, 
    pageUrl, 
    referrer, 
    userAgent, 
    metadata 
  })
  
  // 1. Send analytics to Supabase async (fire-and-forget so your UI stays blazing fast)
  supabase
    .from('analytics_events')
    .insert({
      session_id: sessionId,
      event_name: eventName,
      page_url: pageUrl,
      referrer: referrer,
      user_agent: userAgent,
      metadata: metadata
    })
    .then(({ error }) => {
      if (error) console.error('Failed to log analytics event to database:', error)
    })
    .catch(err => console.error('Database connection error during analytics tracking:', err))

  // 2. Trigger Meta Pixel tracking if initialized on the client window
  if (typeof window.fbq === 'function') {
    try {
      if (eventName === TRACKING_EVENTS.WAITLIST_FORM_SUBMITTED) {
        // Safe object evaluation logic to prevent empty payload calculations from assigning 30000 NGN values blindly
        const hasInterest = !!metadata?.packageInterest
        const isGuardian = hasInterest && metadata.packageInterest.includes('Guardian')
        const conversionValue = isGuardian ? 70000 : (hasInterest ? 30000 : 0)

        window.fbq('track', 'Lead', {
          content_name: metadata.packageInterest || 'Vigil Plan',
          content_category: 'Waitlist Registration',
          value: conversionValue,
          currency: 'NGN',
          predicted_willingness: metadata.willingToPay || 'Not Provided',
          traffic_channel: metadata.source || 'Direct'
        })
      } else if (eventName === TRACKING_EVENTS.PAGE_VIEW) {
        window.fbq('track', 'PageView')
      } else {
        window.fbq('trackCustom', eventName, metadata)
      }
    } catch (fbqErr) {
      console.warn('Meta Pixel tracking call failed:', fbqErr)
    }
  }
}