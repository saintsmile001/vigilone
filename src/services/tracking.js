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
    sessionId = 'session_' + Math.random().toString(36).substring(2, 15) + Date.now().toString(36)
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
  
  try {
    const { error } = await supabase
      .from('analytics_events')
      .insert({
        session_id: sessionId,
        event_name: eventName,
        page_url: pageUrl,
        referrer: referrer,
        user_agent: userAgent,
        metadata: metadata
      })
    
    if (error) throw error
  } catch (err) {
    console.error('Failed to log analytics event:', err)
  }

  // Trigger Meta Pixel tracking if initialized on the client window
  if (typeof window.fbq === 'function') {
    try {
      if (eventName === TRACKING_EVENTS.WAITLIST_FORM_SUBMITTED) {
        window.fbq('track', 'Lead', {
          content_name: metadata.packageInterest || 'Vigil Plan',
          content_category: 'Waitlist Registration',
          value: metadata.packageInterest?.includes('Guardian') ? 70000 : 30000,
          currency: 'NGN',
          predicted_willingness: metadata.willingToPay,
          traffic_channel: metadata.source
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
