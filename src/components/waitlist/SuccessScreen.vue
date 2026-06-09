<template>
  <div class="bg-slate-900 border border-slate-800 rounded-2xl p-8 max-w-2xl mx-auto shadow-2xl relative overflow-hidden text-center space-y-6 py-12">
    <!-- Glowing background accent -->
    <div class="absolute -top-12 -right-12 w-40 h-40 bg-brand-accent/5 rounded-full filter blur-2xl pointer-events-none"></div>

    <div class="w-16 h-16 bg-brand-accent/10 border border-brand-accent/25 text-brand-accent rounded-full flex items-center justify-center mx-auto text-3xl relative z-10">
      ✓
    </div>
    
    <div class="space-y-2 relative z-10">
      <h3 class="text-2xl font-bold text-white tracking-tight">Thank you for joining!</h3>
      <p class="text-slate-400 text-sm max-w-md mx-auto">
        You are now on the VigilOne early access list. We have prioritized your batch access and will reach out as soon as early configurations are ready in Nigeria.
      </p>
    </div>

    <!-- WhatsApp Redirect Context Box -->
    <div class="bg-slate-950 p-6 border border-slate-800 rounded-xl space-y-4 max-w-xl mx-auto relative z-10">
      <p class="text-xs text-slate-400 uppercase tracking-widest font-bold">Get Instant Updates</p>
      <p class="text-sm text-slate-300 max-w-sm mx-auto">
        Want to discuss product specs, request custom packages, or ask questions directly? Chat with our team now.
      </p>
      <a 
        :href="whatsappUrl" 
        target="_blank"
        rel="noopener noreferrer"
        @click="handleWhatsappClick"
        class="inline-flex items-center justify-center space-x-2 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold py-3 px-6 rounded-xl text-sm transition active:scale-[0.98] w-full sm:w-auto shadow-lg shadow-emerald-600/10"
      >
        <span>💬 Chat on WhatsApp</span>
      </a>
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted } from 'vue'
import { trackEvent, TRACKING_EVENTS } from '../../services/tracking'


onMounted(() => {
  // Safe execution pattern for Meta Pixel if attached globally to window context
  if (typeof window !== 'undefined' && window.fbq) {
    window.fbq('track', 'Lead')
  }
  
  // Custom abstract layer tracking system
  trackEvent(TRACKING_EVENTS.LEAD_SUBMITTED || 'Lead') 
})

const whatsappNumber = import.meta.env.VITE_WHATSAPP_PHONE || '2348119727850'

const whatsappUrl = computed(() => {
  const message = 'Hello VigilOne, I just joined the early access waitlist and want to validate my order!'
  const cleanNumber = whatsappNumber.replace(/[\s+--------]/g, '')
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`
})

const handleWhatsappClick = () => {
  trackEvent(TRACKING_EVENTS.WHATSAPP_CLICKED || 'WhatsappClick')
}
</script>