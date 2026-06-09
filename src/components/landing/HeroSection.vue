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
              href="#problem" 
              @click="handleLearnMore"
              class="inline-flex justify-center items-center px-6 py-3.5 border border-slate-800 text-base font-semibold rounded-xl text-slate-300 bg-slate-900 hover:bg-slate-800 transition"
            >
              Learn More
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
import { trackEvent, TRACKING_EVENTS } from '../../services/tracking'
import heroImage from '../../assets/hero.png'

const handleHeroCta = () => {
  trackEvent(TRACKING_EVENTS.HERO_CTA_CLICK)
}

const handleLearnMore = () => {
  trackEvent(TRACKING_EVENTS.LEARN_MORE_CLICK)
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
