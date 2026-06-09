import { ref } from 'vue'
import { supabase } from '../services/supabase' // Uses standard public client securely

export function useAnalytics() {
  const loading = ref(false)
  const error = ref(null)
  
  const stats = ref({
    totalVisitors: 0,
    totalLeads: 0,
    conversionRate: 0,
    essentialInterestPct: 0,
    guardianInterestPct: 0,
    topCities: [],
    topOccupations: [],
    demoRequests: 0,
    willingToPayDistribution: [],
    sourceDistribution: [],
  })
  
  const prospectsList = ref([])

  const fetchDashboardData = async (page = 0, pageSize = 50) => {
    loading.value = true
    error.value = null

    try {
      // 1. Fetch aggregated stats instantly via Postgres server RPC function
      const { data: serverStats, error: rpcErr } = await supabase.rpc('get_dashboard_analytics')
      if (rpcErr) throw rpcErr
      if (serverStats) stats.value = serverStats

      // 2. Fetch paginated prospects (keeps the UI fast and responsive)
      const fromRow = page * pageSize
      const toRow = fromRow + pageSize - 1

      const { data: prospects, error: prospectsErr } = await supabase
        .from('prospects')
        .select('*')
        .order('created_at', { ascending: false })
        .range(fromRow, toRow) // Pagination boundary layout limits data payload sizing

      if (prospectsErr) throw prospectsErr
      prospectsList.value = prospects || []

    } catch (err) {
      error.value = err.message || 'Failed to fetch analytics data safely.'
      console.error(err)
    } finally {
      loading.value = false
    }
  }

  return {
    loading,
    error,
    stats,
    prospectsList,
    fetchDashboardData,
  }
}