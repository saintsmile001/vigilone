<template>
  <section id="pricing" class="py-20 bg-slate-50 text-slate-900 border-t border-slate-200">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      <!-- Section Header -->
      <div class="text-center mb-16 space-y-4">
        <h2 class="text-3xl sm:text-4xl font-extrabold text-brand-primary">Choose Your Safety Plan</h2>
        <p class="text-slate-600 max-w-lg mx-auto text-sm">Compare options tailored to your personal or workplace safety profile.</p>
      </div>

      <!-- Pricing Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
        
        <!-- SafeTap Essential -->
        <div class="bg-white border border-slate-200 rounded-2xl p-8 shadow-sm flex flex-col justify-between hover:shadow-md transition duration-300">
          <div>
            <!-- Product Image -->
            <div class="w-full h-48 bg-slate-100 rounded-xl overflow-hidden mb-6 border border-slate-200/50 flex items-center justify-center p-4">
              <img 
                :src="essentialImage" 
                alt="Vigil Essential device" 
                class="w-full h-full object-contain hover:scale-105 transition duration-500"
              />
            </div>

            <h3 class="text-xl font-bold text-slate-900">VigilOne Essential</h3>
            <p class="text-slate-500 text-xs mt-1">Reliable daily protection</p>
            <div class="mt-4 flex items-baseline">
              <span class="text-4xl font-black text-slate-900">₦30,000</span>
              <span class="text-slate-500 text-sm ml-2">one-time cost</span>
            </div>
            
            <ul class="mt-8 space-y-4 border-t border-slate-100 pt-6">
              <li class="flex items-center text-sm text-slate-600">
                <span class="text-brand-accent mr-3 font-semibold">✓</span> SOS Button
              </li>
              <li class="flex items-center text-sm text-slate-600">
                <span class="text-brand-accent mr-3 font-semibold">✓</span> Emergency Contact Alerts
              </li>
              <li class="flex items-center text-sm text-slate-600">
                <span class="text-brand-accent mr-3 font-semibold">✓</span> GPS Location Sharing
              </li>
              <li class="flex items-center text-sm text-slate-600">
                <span class="text-brand-accent mr-3 font-semibold">✓</span> Loud Safety Alarm
              </li>
              <li class="flex items-center text-sm text-slate-600">
                <span class="text-brand-accent mr-3 font-semibold">✓</span> Smartphone Connected
              </li>
            </ul>
          </div>
          <div class="mt-8">
            <a 
              href="#waitlist" 
              @click="selectPlan('VigilOne Essential (₦30,000)')"
              class="block w-full text-center bg-slate-900 text-white hover:bg-slate-800 py-3.5 rounded-xl font-semibold text-sm transition"
            >
              Select Essential
            </a>
          </div>
        </div>

        <!-- SafeTap Guardian -->
        <div class="bg-slate-900 border-2 border-brand-secondary rounded-2xl p-8 shadow-xl flex flex-col justify-between text-white relative hover:shadow-2xl transition duration-300">
          <!-- Featured Badge -->
          <div class="absolute -top-3.5 left-1/2 transform -translate-x-1/2 bg-brand-secondary text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
            Most Advanced Protection
          </div>
          
          <div>
            <!-- Product Image -->
            <div class="w-full h-48 bg-slate-950 rounded-xl overflow-hidden mb-6 border border-slate-800 flex items-center justify-center p-4">
              <img 
                :src="guardianImage" 
                alt="VigilOne Guardian device" 
                class="w-full h-full object-contain hover:scale-105 transition duration-500 opacity-95"
              />
            </div>

            <h3 class="text-xl font-bold text-white">VigilOne Guardian</h3>
            <p class="text-slate-400 text-xs mt-1">High-risk & critical situation response</p>
            <div class="mt-4 flex items-baseline text-white">
              <span class="text-4xl font-black">₦70,000</span>
              <span class="text-slate-400 text-sm ml-2">one-time cost</span>
            </div>
            
            <ul class="mt-8 space-y-4 border-t border-slate-800 pt-6">
              <li class="flex items-center text-sm text-slate-300">
                <span class="text-brand-accent mr-3 font-semibold">✓</span> Advanced SOS Protection
              </li>
              <li class="flex items-center text-sm text-slate-300">
                <span class="text-brand-accent mr-3 font-semibold">✓</span> Real-Time Tracking
              </li>
              <li class="flex items-center text-sm text-slate-300">
                <span class="text-brand-accent mr-3 font-semibold">✓</span> Enhanced Monitoring
              </li>
              <li class="flex items-center text-sm text-slate-300">
                <span class="text-brand-accent mr-3 font-semibold">✓</span> Priority Emergency Features
              </li>
              <li class="flex items-center text-sm text-slate-300">
                <span class="text-brand-accent mr-3 font-semibold">✓</span> Designed for high-risk situations
              </li>
            </ul>
          </div>
          <div class="mt-8">
            <a 
              href="#waitlist" 
              @click="selectPlan('VigilOne Guardian (₦70,000)')"
              class="block w-full text-center bg-brand-secondary text-white hover:bg-blue-700 py-3.5 rounded-xl font-semibold text-sm transition"
            >
              Select Guardian
            </a>
          </div>
        </div>

      </div>

    </div>
  </section>
</template>

<script setup>
import { useWaitlist } from '../../composables/useWaitlist'
import essentialImage from '../../assets/image_a.png'
import guardianImage from '../../assets/image_b.png'

const { handlePackageSelection } = useWaitlist()

const selectPlan = (planName) => {
  handlePackageSelection(planName)
}
</script>
