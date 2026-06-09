<template>
  <div class="min-h-screen bg-slate-950 text-slate-100 p-6">
    
    <!-- Login Screen Lock (Local Passcode Auth Option A) -->
    <div v-if="!isAuthenticated" class="max-w-md mx-auto mt-28 p-8 bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl relative overflow-hidden">
      <!-- Glow effect -->
      <div class="absolute -top-10 -right-10 w-32 h-32 bg-brand-secondary/10 rounded-full filter blur-2xl"></div>

      <div class="text-center mb-8">
        <h2 class="text-2xl font-black text-white tracking-wide uppercase">VigilOne Console</h2>
        <p class="text-slate-400 text-xs mt-1.5">Enter passcode to view market validation details</p>
      </div>

      <div class="mb-6">
        <label for="passcode" class="block text-xs uppercase tracking-wider font-bold text-slate-400 mb-2">Admin Passcode</label>
        <input 
          id="passcode"
          type="password" 
          v-model="passcode" 
          class="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-brand-secondary focus:ring-1 focus:ring-brand-secondary transition"
          @keyup.enter="handleLogin"
          placeholder="••••••"
        />
      </div>

      <button 
        @click="handleLogin" 
        class="w-full bg-brand-secondary hover:bg-blue-700 text-white font-bold py-3.5 rounded-xl transition shadow-lg shadow-blue-500/10 active:scale-[0.99]"
      >
        Authenticate Admin
      </button>
      <p v-if="loginError" class="text-red-500 text-sm font-semibold text-center mt-4 bg-red-950/20 border border-red-900/30 py-2 rounded-lg">
        {{ loginError }}
      </p>
    </div>

    <!-- Authenticated Dashboard -->
    <div v-else>
      <header class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-10 pb-6 border-b border-slate-850">
        <div>
          <div class="flex items-center space-x-3">
            <span class="text-xl font-black tracking-widest text-brand-accent">VIGILONE</span>
            <span class="px-2 py-0.5 bg-slate-900 text-slate-400 border border-slate-800 rounded text-[10px] uppercase font-bold tracking-widest">Admin Control</span>
          </div>
          <h1 class="text-3xl font-black text-white mt-1.5 tracking-tight">Market Validation Analytics</h1>
        </div>
        <div class="flex items-center space-x-4">
          <button 
            @click="fetchDashboardData" 
            class="bg-slate-900 hover:bg-slate-850 border border-slate-800 text-slate-300 px-4 py-2.5 rounded-xl text-xs font-semibold transition flex items-center space-x-2"
          >
            <span>🔄 Refresh</span>
          </button>
          <button 
            @click="handleLogout" 
            class="bg-slate-900 hover:bg-slate-850 border border-slate-800 text-slate-400 hover:text-white px-4 py-2.5 rounded-xl text-xs font-semibold transition"
          >
            Logout
          </button>
        </div>
      </header>

      <div v-if="loading" class="text-center py-24">
        <div class="inline-block animate-spin rounded-full h-8 w-8 border-4 border-brand-secondary border-t-transparent mb-4"></div>
        <p class="text-sm text-slate-400 tracking-wider font-medium">Fetching VigilOne database analytics...</p>
      </div>

      <div v-else-if="error" class="bg-red-950/20 border border-red-800/50 p-6 rounded-xl text-center max-w-xl mx-auto my-10 text-red-400">
        <h4 class="font-bold text-lg mb-2">Database Connection Failed</h4>
        <p class="text-sm">{{ error }}</p>
      </div>

      <div v-else class="space-y-10">
        <!-- Stats Component -->
        <AnalyticsStats :stats="stats" />

        <!-- Charts Component -->
        <AnalyticsCharts :stats="stats" />

        <!-- Prospects Data Table Component -->
        <ProspectsTable :prospects="prospectsList" />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import AnalyticsStats from '../components/admin/AnalyticsStats.vue'
import AnalyticsCharts from '../components/admin/AnalyticsCharts.vue'
import ProspectsTable from '../components/admin/ProspectsTable.vue'
import { useAnalytics } from '../composables/useAnalytics'

const { loading, error, stats, prospectsList, fetchDashboardData } = useAnalytics()

const isAuthenticated = ref(false)
const passcode = ref('')
const loginError = ref('')

const handleLogin = () => {
  const correctPasscode = import.meta.env.VITE_ADMIN_PASSCODE || '123456'
  if (passcode.value === correctPasscode) {
    isAuthenticated.value = true
    localStorage.setItem('vigilone_admin_auth', 'true')
    fetchDashboardData()
  } else {
    loginError.value = 'Invalid admin passcode'
  }
}

const handleLogout = () => {
  isAuthenticated.value = false
  localStorage.removeItem('vigilone_admin_auth')
  passcode.value = ''
}

onMounted(() => {
  if (localStorage.getItem('vigilone_admin_auth') === 'true') {
    isAuthenticated.value = true
    fetchDashboardData()
  }
})
</script>
