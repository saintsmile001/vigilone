<template>
  <div class="bg-slate-900 border border-slate-800 rounded-2xl p-8 max-w-xl mx-auto shadow-2xl text-center space-y-6">
    <div class="w-16 h-16 bg-brand-accent/10 border border-brand-accent/25 text-brand-accent rounded-full flex items-center justify-center mx-auto text-3xl">
      ✓
    </div>
    
    <div class="space-y-2">
      <h3 class="text-2xl font-bold text-white">Thank you for joining!</h3>
      <p class="text-slate-400 text-sm">
        You are now on the VigilOne early access list. We will reach out to you as soon as early batches are ready.
      </p>
    </div>

    <!-- WhatsApp Redirect -->
    <div class="bg-slate-950 p-6 border border-slate-800 rounded-xl space-y-4">
      <p class="text-xs text-slate-400 uppercase tracking-widest font-bold">Get Instant Updates</p>
      <p class="text-sm text-slate-300">
        Want to discuss product specs, request custom packages, or ask questions directly? Chat with our team now.
      </p>
      <a 
        :href="whatsappUrl" 
        target="_blank"
        rel="noopener noreferrer"
        @click="handleWhatsappClick"
        class="inline-flex items-center justify-center space-x-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-2.5 px-6 rounded-lg text-sm transition"
      >
        <span>💬 Chat on WhatsApp</span>
      </a>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { trackEvent, TRACKING_EVENTS } from '../../services/tracking'

const whatsappNumber = import.meta.env.VITE_WHATSAPP_PHONE || '2348000000000'
const whatsappUrl = computed(() => {
  const text = encodeURIComponent('Hello VigilOne, I just joined the early access waitlist!')
  return `https://wa.me/${whatsappNumber}?text=${text}`
})

const handleWhatsappClick = () => {
  trackEvent(TRACKING_EVENTS.WHATSAPP_CLICKED)
}
</script>
