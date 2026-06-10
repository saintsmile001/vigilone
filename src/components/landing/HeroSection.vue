<template>
  <section class="relative bg-brand-primary text-white overflow-hidden py-20 sm:py-28">
    <!-- Ambient glowing backgrounds -->
    <div class="absolute top-0 left-1/4 w-96 h-96 bg-brand-secondary/15 rounded-full filter blur-3xl"></div>
    <div class="absolute bottom-0 right-1/4 w-96 h-96 bg-brand-accent/10 rounded-full filter blur-3xl"></div>

    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        <!-- Text Content -->
        <div class="lg:col-span-7 space-y-8 text-left">
          <!-- Nigeria Badge -->
          <div class="inline-flex items-center space-x-2 bg-slate-900 border border-slate-800 rounded-full px-4 py-1.5 text-sm text-brand-accent font-medium">
            <span>Launching Soon in Nigeria 🇳🇬</span>
          </div>

          <!-- Headline & Subheadline -->
          <div class="space-y-4">
            <h1 class="text-4xl sm:text-6xl font-black tracking-tight text-white leading-none">
              Stay Connected. <br class="hidden sm:inline" />
              <span class="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">Stay Safe.</span>
            </h1>
            <p class="text-base sm:text-lg text-slate-300 max-w-xl">
              A personal safety device designed to instantly alert trusted contacts, share your location, and help you get assistance faster during emergencies.
            </p>
          </div>

          <!-- CTAs -->
          <div class="flex flex-col sm:flex-row gap-4">
            <a 
              href="#waitlist" 
              @click="handleHeroCta"
              class="inline-flex justify-center items-center px-6 py-3.5 border border-transparent text-base font-semibold rounded-xl text-white bg-brand-secondary hover:bg-blue-700 shadow-lg shadow-blue-500/20 transition"
            >
              Join Early Access
            </a>
            <a 
              :href="whatsappUrl" 
              target="_blank"
              rel="noopener noreferrer"
              @click="handleWhatsappChat"
              class="inline-flex justify-center items-center gap-2 px-6 py-3.5 border border-emerald-800/60 text-base font-semibold rounded-xl text-white bg-emerald-700 hover:bg-emerald-600 shadow-lg shadow-emerald-600/15 transition"
            >
              <svg class="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
              Chat Us on WhatsApp
            </a>
          </div>

          <!-- Trust line -->
          <div class="pt-6 border-t border-slate-900">
            <p class="text-xs uppercase tracking-widest text-slate-500 font-bold">Built For</p>
            <p class="text-sm text-slate-400 mt-1">
              Students • Women • Families • Travelers • Business Owners
            </p>
          </div>
        </div>

        <!-- SafeTap Visual Device Mockup -->
        <div class="lg:col-span-5 flex justify-center relative">
          <!-- Outer pulsing ring -->
          <div class="absolute inset-0 bg-brand-secondary/5 rounded-full filter blur-xl scale-75 animate-pulse"></div>
          
          <div class="relative w-72 h-72 sm:w-80 sm:h-80 bg-gradient-to-br from-slate-900 to-slate-950 rounded-full border border-slate-850 flex items-center justify-center shadow-2xl">
            <!-- Simulated SafeTap SOS button UI/Mockup placeholder -->
            <div class="absolute inset-4 rounded-full border border-dashed border-slate-800/40 animate-spin-slow"></div>
            
            <!-- Hero Product Image -->
            <div class="absolute inset-8 rounded-full overflow-hidden flex items-center justify-center bg-slate-950/80 border border-slate-800 shadow-inner">
              <img 
                :src="heroImage" 
                alt="VigilOne Device" 
                class="w-full h-full object-cover opacity-90 hover:scale-105 transition duration-500" 
              />
            </div>

            <!-- Overlay Touch SOS Button -->
            <button class="absolute bottom-6 right-6 w-16 h-16 bg-red-600 hover:bg-red-700 rounded-full shadow-lg flex flex-col items-center justify-center border-2 border-slate-950 active:scale-95 transition-all">
              <span class="text-white font-extrabold text-xs tracking-wider">SOS</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import { trackEvent, TRACKING_EVENTS } from '../../services/tracking'
import heroImage from '../../assets/hero.png'

const whatsappNumber = import.meta.env.VITE_WHATSAPP_PHONE || '2348000000000'
const whatsappUrl = computed(() => {
  const text = encodeURIComponent('Hi, I just came across VigilOne and I\'m really interested in learning more about the personal safety device. Could you share details on pricing, features, and availability?')
  return `https://wa.me/${whatsappNumber}?text=${text}`
})

const handleHeroCta = () => {
  trackEvent(TRACKING_EVENTS.HERO_CTA_CLICK)
}

const handleWhatsappChat = () => {
  trackEvent(TRACKING_EVENTS.WHATSAPP_CLICKED, { source: 'hero_section' })
}
</script>

<style scoped>
.animate-spin-slow {
  animation: spin 25s linear infinite;
}
@keyframes spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}
</style>
