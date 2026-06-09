<template>
  <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
    
    <!-- Package Interest Bar Chart -->
    <div class="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-sm">
      <h3 class="text-base font-bold text-white mb-6 uppercase tracking-wider">Package Interest Breakdown</h3>
      <div class="space-y-6">
        <div>
          <div class="flex justify-between text-sm mb-2 text-slate-300">
            <span>Vigil Essential (₦30,000)</span>
            <span class="font-extrabold text-white">{{ stats.essentialInterestPct }}%</span>
          </div>
          <div class="w-full bg-slate-950 rounded-full h-3">
            <div 
              class="bg-brand-secondary h-3 rounded-full transition-all duration-500" 
              :style="{ width: stats.essentialInterestPct + '%' }"
            ></div>
          </div>
        </div>

        <div>
          <div class="flex justify-between text-sm mb-2 text-slate-300">
            <span>Vigil Guardian (₦70,000)</span>
            <span class="font-extrabold text-white">{{ stats.guardianInterestPct }}%</span>
          </div>
          <div class="w-full bg-slate-950 rounded-full h-3">
            <div 
              class="bg-brand-accent h-3 rounded-full transition-all duration-500" 
              :style="{ width: stats.guardianInterestPct + '%' }"
            ></div>
          </div>
        </div>
      </div>
    </div>

    <!-- Willing to Pay Preference Chart -->
    <div class="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-sm">
      <h3 class="text-base font-bold text-white mb-6 uppercase tracking-wider">Willing To Pay Ranges</h3>
      <div class="space-y-4">
        <div v-for="priceRange in stats.willingToPayDistribution" :key="priceRange.name" class="space-y-1">
          <div class="flex justify-between text-xs text-slate-400">
            <span class="capitalize font-medium">{{ formatPriceLabel(priceRange.name) }}</span>
            <span class="font-bold text-slate-200">{{ priceRange.count }} leads</span>
          </div>
          <div class="flex items-center">
            <div class="flex-grow bg-slate-950 h-2 rounded-full mr-3">
              <div 
                class="bg-blue-500 h-2 rounded-full" 
                :style="{ width: calculatePercentage(priceRange.count, stats.totalLeads) + '%' }"
              ></div>
            </div>
            <span class="text-xs font-bold text-slate-300 w-8 text-right">
              {{ calculatePercentage(priceRange.count, stats.totalLeads) }}%
            </span>
          </div>
        </div>
        <div v-if="stats.willingToPayDistribution.length === 0" class="text-slate-500 text-sm py-4 text-center">
          No survey pricing responses logged yet.
        </div>
      </div>
    </div>

    <!-- Referral Source Distribution -->
    <div class="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-sm">
      <h3 class="text-base font-bold text-white mb-6 uppercase tracking-wider">Referral Sources</h3>
      <div class="space-y-4">
        <div v-for="source in stats.sourceDistribution" :key="source.name" class="space-y-1">
          <div class="flex justify-between text-xs text-slate-400">
            <span class="capitalize font-medium">{{ source.name }}</span>
            <span class="font-bold text-slate-200">{{ source.count }} clicks</span>
          </div>
          <div class="flex items-center">
            <div class="flex-grow bg-slate-950 h-2 rounded-full mr-3">
              <div 
                class="bg-emerald-500 h-2 rounded-full" 
                :style="{ width: calculatePercentage(source.count, stats.totalLeads) + '%' }"
              ></div>
            </div>
            <span class="text-xs font-bold text-slate-300 w-8 text-right">
              {{ calculatePercentage(source.count, stats.totalLeads) }}%
            </span>
          </div>
        </div>
        <div v-if="stats.sourceDistribution.length === 0" class="text-slate-500 text-sm py-4 text-center">
          No referral source logs registered.
        </div>
      </div>
    </div>

    <!-- Top Cities Distribution -->
    <div class="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-sm">
      <h3 class="text-base font-bold text-white mb-6 uppercase tracking-wider">Top Cities Demographics</h3>
      <div class="space-y-4">
        <div v-for="city in stats.topCities.slice(0, 5)" :key="city.name" class="space-y-1">
          <div class="flex justify-between text-xs text-slate-400">
            <span class="font-medium">{{ city.name }}</span>
            <span class="font-bold text-slate-200">{{ city.count }} leads</span>
          </div>
          <div class="flex items-center">
            <div class="flex-grow bg-slate-950 h-2 rounded-full mr-3">
              <div 
                class="bg-purple-500 h-2 rounded-full" 
                :style="{ width: calculatePercentage(city.count, stats.totalLeads) + '%' }"
              ></div>
            </div>
            <span class="text-xs font-bold text-slate-300 w-8 text-right">
              {{ calculatePercentage(city.count, stats.totalLeads) }}%
            </span>
          </div>
        </div>
        <div v-if="stats.topCities.length === 0" class="text-slate-500 text-sm py-4 text-center">
          No location records logged yet.
        </div>
      </div>
    </div>

  </div>
</template>

<script setup>
defineProps({
  stats: {
    type: Object,
    required: true
  }
})

const calculatePercentage = (count, total) => {
  if (!total) return 0
  return Math.round((count / total) * 100)
}

const formatPriceLabel = (key) => {
  switch (key) {
    case 'under_20k': return 'Under ₦20,000'
    case '20k_30k': return '₦20,000 - ₦30,000'
    case '30k_50k': return '₦30,000 - ₦50,000'
    case '50k_70k': return '₦50,000 - ₦70,000'
    case '70k_plus': return '₦70,000 and above'
    default: return key
  }
}
</script>
