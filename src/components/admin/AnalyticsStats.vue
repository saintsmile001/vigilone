<template>
  <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
    <!-- Total Visitors Card -->
    <div class="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-sm">
      <div class="text-xs font-bold text-slate-500 uppercase tracking-wider">Total Visitors</div>
      <div class="text-3xl font-black text-white mt-2">{{ stats.totalVisitors }}</div>
      <p class="text-xs text-slate-400 mt-2">Unique session tracking</p>
    </div>

    <!-- Total Leads Card -->
    <div class="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-sm">
      <div class="text-xs font-bold text-slate-500 uppercase tracking-wider">Total Leads</div>
      <div class="text-3xl font-black text-brand-accent mt-2">{{ stats.totalLeads }}</div>
      <p class="text-xs text-slate-400 mt-2">Waitlist submissions</p>
    </div>

    <!-- Conversion Rate Card -->
    <div class="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-sm">
      <div class="text-xs font-bold text-slate-500 uppercase tracking-wider">Conversion Rate</div>
      <div class="text-3xl font-black text-white mt-2">{{ stats.conversionRate }}%</div>
      <p class="text-xs text-slate-400 mt-2">Lead / visitor ratio</p>
    </div>

    <!-- Demo Requests Card -->
    <div class="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-sm">
      <div class="text-xs font-bold text-slate-500 uppercase tracking-wider">Demo Requests</div>
      <div class="text-3xl font-black text-brand-secondary mt-2">{{ stats.demoRequests }}</div>
      <p class="text-xs text-slate-400 mt-2">Interested in video demonstration</p>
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
</script>
