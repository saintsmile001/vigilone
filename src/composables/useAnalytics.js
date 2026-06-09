import { ref } from 'vue'
import { supabaseAdmin } from '../services/supabase'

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

  const fetchDashboardData = async () => {
    loading.value = true
    error.value = null

    try {
      // Fetch all prospects using admin client (bypasses select RLS restriction)
      const { data: prospects, error: prospectsErr } = await supabaseAdmin
        .from('prospects')
        .select('*')
        .order('created_at', { ascending: false })

      if (prospectsErr) throw prospectsErr

      // Fetch all analytics events using admin client
      const { data: events, error: eventsErr } = await supabaseAdmin
        .from('analytics_events')
        .select('*')

      if (eventsErr) throw eventsErr

      prospectsList.value = prospects || []
      
      calculateMetrics(prospects || [], events || [])
    } catch (err) {
      error.value = err.message || 'Failed to fetch analytics data.'
      console.error(err)
    } finally {
      loading.value = false
    }
  }

  const calculateMetrics = (prospects, events) => {
    const totalLeads = prospects.length
    
    // Unique session tracking based on session_id in analytics_events
    const uniqueSessions = new Set(events.map(e => e.session_id))
    const totalVisitors = Math.max(uniqueSessions.size, totalLeads) // Visitors should be at least total leads

    // Rates
    const conversionRate = totalVisitors > 0 ? (totalLeads / totalVisitors) * 100 : 0
    
    // Package Interest
    const essentialCount = prospects.filter(l => l.package_interest && l.package_interest.toLowerCase().includes('essential')).length
    const guardianCount = prospects.filter(l => l.package_interest && l.package_interest.toLowerCase().includes('guardian')).length
    const essentialInterestPct = totalLeads > 0 ? (essentialCount / totalLeads) * 100 : 0
    const guardianInterestPct = totalLeads > 0 ? (guardianCount / totalLeads) * 100 : 0

    // Demo Requests
    const demoRequests = prospects.filter(l => l.wants_demo).length

    // Helper function for distribution frequency mapping
    const getFrequencyMap = (arr, key) => {
      const freq = {}
      arr.forEach(item => {
        const val = item[key]
        if (val) freq[val] = (freq[val] || 0) + 1
      })
      return Object.entries(freq)
        .sort((a, b) => b[1] - a[1])
        .map(([name, count]) => ({ name, count }))
    }

    const topCities = getFrequencyMap(prospects, 'city')
    const topOccupations = getFrequencyMap(prospects, 'occupation')
    const willingToPayDistribution = getFrequencyMap(prospects, 'willing_to_pay')
    const sourceDistribution = getFrequencyMap(prospects, 'source')

    stats.value = {
      totalVisitors,
      totalLeads,
      conversionRate: parseFloat(conversionRate.toFixed(1)),
      essentialInterestPct: parseFloat(essentialInterestPct.toFixed(1)),
      guardianInterestPct: parseFloat(guardianInterestPct.toFixed(1)),
      topCities,
      topOccupations,
      demoRequests,
      willingToPayDistribution,
      sourceDistribution,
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
