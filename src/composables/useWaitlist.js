import { ref } from 'vue'
import { supabase } from '../services/supabase'
import { trackEvent, TRACKING_EVENTS } from '../services/tracking'

// Extract referral source securely
const getReferralSource = () => {
  if (typeof window === 'undefined') return 'referral'
  const urlParams = new URLSearchParams(window.location.search)
  return urlParams.get('source') || urlParams.get('utm_source') || 'referral'
}

export function useWaitlist() {
  const form = ref({
    fullName: '',
    phone: '',
    email: '',
    city: '',
    occupation: '',
    buyerType: '',
    packageInterest: '',
    purchaseIntent: '',
    primaryConcern: '',
    wantsDemo: false,
    willingToPay: '',
    source: getReferralSource(),
  })

  const loading = ref(false)
  const success = ref(false)
  const error = ref(null)
  
  // Guard flag to prevent input switching from spamming the "form_started" analytics
  const formStartedLogged = ref(false)

  // Start tracking form engagement exactly once per mount context
  const handleFormFocus = () => {
    if (!formStartedLogged.value) {
      trackEvent(TRACKING_EVENTS.WAITLIST_FORM_STARTED)
      formStartedLogged.value = true
    }
  }

  // Handle option selection tracking and reactive state updates
  const handlePackageSelection = (packageName) => {
    form.value.packageInterest = packageName
    trackEvent(TRACKING_EVENTS.PACKAGE_SELECTED, { package: packageName })
  }

  // Field validation gateway
  const validateForm = () => {
    error.value = null

    if (!form.value.fullName || !form.value.email || !form.value.phone || !form.value.city || !form.value.occupation) {
      error.value = 'Please fill out all required contact fields.'
      return false
    }

    // Phone validation (length >= 10 digits)
    if (form.value.phone.replace(/\D/g, '').length < 10) {
      error.value = 'Please enter a valid phone number (at least 10 digits).'
      return false
    }

    // Email regex validation
    const emailRegex = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/
    if (!emailRegex.test(form.value.email)) {
      error.value = 'Please enter a valid email address.'
      return false
    }

    if (!form.value.buyerType || !form.value.packageInterest || !form.value.purchaseIntent || !form.value.primaryConcern || !form.value.willingToPay) {
      error.value = 'Please answer all survey questions.'
      return false
    }

    return true
  }

  // Submission handler to prospects table
  const submitWaitlist = async () => {
    if (!validateForm()) return

    loading.value = true
    error.value = null

    try {
      const { error: dbError } = await supabase
        .from('prospects')
        .insert({
          full_name: form.value.fullName,
          phone: form.value.phone,
          email: form.value.email,
          city: form.value.city,
          occupation: form.value.occupation,
          buyer_type: form.value.buyerType,
          package_interest: form.value.packageInterest,
          purchase_intent: form.value.purchaseIntent,
          primary_concern: form.value.primaryConcern,
          wants_demo: form.value.wantsDemo,
          willing_to_pay: form.value.willingToPay,
          source: form.value.source,
          prospect_status: 'new'
        })

      if (dbError) throw dbError

      // Record successful registrations cleanly
      await trackEvent(TRACKING_EVENTS.WAITLIST_FORM_SUBMITTED, {
        packageInterest: form.value.packageInterest,
        city: form.value.city,
        willingToPay: form.value.willingToPay,
        source: form.value.source
      })

      if (form.value.wantsDemo) {
        await trackEvent(TRACKING_EVENTS.DEMO_REQUESTED)
      }

      success.value = true
    } catch (err) {
      error.value = err.message || 'An error occurred while submitting.'
      console.error(err)
    } finally {
      loading.value = false
    }
  }

  return {
    form,
    loading,
    success,
    error,
    handleFormFocus,
    handlePackageSelection,
    submitWaitlist,
  }
}