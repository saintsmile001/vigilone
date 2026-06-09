<template>
  <div class="bg-slate-900 border border-slate-800 rounded-xl p-6 overflow-hidden shadow-sm">
    <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
      <div>
        <h3 class="text-lg font-bold text-white uppercase tracking-wider">Prospect Details</h3>
        <p class="text-slate-500 text-xs mt-1">Total: {{ filteredProspects.length }} prospects</p>
      </div>
      <input 
        type="text" 
        v-model="searchQuery"
        placeholder="Search prospects (name, email, city, source...)"
        class="bg-slate-950 border border-slate-800 rounded-lg px-4 py-2.5 text-sm text-slate-300 w-full sm:w-80 focus:outline-none focus:border-brand-secondary focus:ring-1 focus:ring-brand-secondary transition"
      />
    </div>

    <!-- Responsive Table -->
    <div class="overflow-x-auto">
      <table class="w-full text-left text-sm text-slate-400">
        <thead class="bg-slate-950 text-slate-300 uppercase text-xs tracking-wider border-b border-slate-800">
          <tr>
            <th class="px-6 py-4">Date</th>
            <th class="px-6 py-4">Name / Contacts</th>
            <th class="px-6 py-4">Demographics</th>
            <th class="px-6 py-4">Plan Selected</th>
            <th class="px-6 py-4">Willing to Pay / Concern</th>
            <th class="px-6 py-4 text-center">Status</th>
            <th class="px-6 py-4">Notes</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-slate-850">
          <tr v-for="prospect in filteredProspects" :key="prospect.id" class="hover:bg-slate-850/30 transition">
            <!-- Date -->
            <td class="px-6 py-4 text-xs whitespace-nowrap text-slate-500">
              {{ formatDate(prospect.created_at) }}
            </td>
            <!-- Name / Contacts -->
            <td class="px-6 py-4 space-y-1">
              <div class="font-semibold text-white">{{ prospect.full_name }}</div>
              <div class="text-xs text-slate-400">{{ prospect.email }}</div>
              <div class="text-xs text-slate-500">{{ prospect.phone }}</div>
            </td>
            <!-- Demographics -->
            <td class="px-6 py-4 text-xs space-y-1">
              <div>📍 <span class="text-slate-300">{{ prospect.city }}</span></div>
              <div class="text-slate-500">💼 {{ prospect.occupation }}</div>
              <div class="text-slate-500">👪 For: {{ prospect.buyer_type }}</div>
            </td>
            <!-- Plan Selected -->
            <td class="px-6 py-4 whitespace-nowrap">
              <span 
                class="px-2.5 py-1 rounded-full text-xs font-semibold"
                :class="prospect.package_interest.includes('Guardian') ? 'bg-blue-900/40 text-blue-300 border border-blue-800/40' : 'bg-slate-800 text-slate-300'"
              >
                {{ prospect.package_interest.split('(')[0].trim() }}
              </span>
            </td>
            <!-- Willing to Pay / Concern -->
            <td class="px-6 py-4 text-xs space-y-1 max-w-xs">
              <div>Price Limit: <span class="font-bold text-white">{{ formatPrice(prospect.willing_to_pay) }}</span></div>
              <div class="text-slate-500 truncate">Concern: {{ prospect.primary_concern }}</div>
              <div class="text-slate-500">Channel: <span class="text-brand-accent/80 font-bold uppercase text-[10px]">{{ prospect.source || 'referral' }}</span></div>
            </td>
            <!-- Status Dropdown (Premium Inline Edit) -->
            <td class="px-6 py-4 text-center whitespace-nowrap">
              <select 
                v-model="prospect.prospect_status"
                @change="updateProspectStatus(prospect.id, prospect.prospect_status)"
                class="bg-slate-950 border border-slate-850 rounded px-2.5 py-1 text-xs font-semibold focus:outline-none focus:border-brand-secondary cursor-pointer"
                :class="getStatusColorClass(prospect.prospect_status)"
              >
                <option value="new">New</option>
                <option value="contacted">Contacted</option>
                <option value="interested">Interested</option>
                <option value="demo_booked">Demo Booked</option>
                <option value="waiting">Waiting</option>
                <option value="converted">Converted</option>
              </select>
            </td>
            <!-- Editable Notes Area -->
            <td class="px-6 py-4 min-w-[200px]">
              <div class="flex items-center space-x-2">
                <input 
                  type="text" 
                  v-model="prospect.notes" 
                  @blur="updateProspectNotes(prospect.id, prospect.notes)"
                  placeholder="Click to add note..."
                  class="w-full bg-slate-950 border border-transparent hover:border-slate-800 focus:border-slate-750 rounded px-2 py-1 text-xs text-slate-300 focus:outline-none transition"
                />
              </div>
            </td>
          </tr>
          <tr v-if="filteredProspects.length === 0">
            <td colspan="7" class="px-6 py-12 text-center text-slate-500">
              No prospects found matching your search parameters.
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { supabaseAdmin } from '../../services/supabase'

const props = defineProps({
  prospects: {
    type: Array,
    required: true
  }
})

const searchQuery = ref('')

// Filter prospects list based on search term
const filteredProspects = computed(() => {
  const query = searchQuery.value.toLowerCase().trim()
  if (!query) return props.prospects

  return props.prospects.filter(prospect => {
    return (
      prospect.full_name?.toLowerCase().includes(query) ||
      prospect.email?.toLowerCase().includes(query) ||
      prospect.phone?.toLowerCase().includes(query) ||
      prospect.city?.toLowerCase().includes(query) ||
      prospect.occupation?.toLowerCase().includes(query) ||
      prospect.source?.toLowerCase().includes(query) ||
      prospect.willing_to_pay?.toLowerCase().includes(query) ||
      prospect.prospect_status?.toLowerCase().includes(query)
    )
  })
})

// Update prospect status field directly in DB
const updateProspectStatus = async (id, status) => {
  try {
    const { error } = await supabaseAdmin
      .from('prospects')
      .update({ prospect_status: status })
      .eq('id', id)
    
    if (error) throw error
    console.log(`Prospect ${id} status updated to ${status}`)
  } catch (err) {
    console.error('Failed to update prospect status:', err)
    alert('Failed to update status in database.')
  }
}

// Update prospect notes field on input blur
const updateProspectNotes = async (id, notes) => {
  try {
    const { error } = await supabaseAdmin
      .from('prospects')
      .update({ notes: notes })
      .eq('id', id)
      
    if (error) throw error
    console.log(`Prospect ${id} notes saved`)
  } catch (err) {
    console.error('Failed to update notes:', err)
  }
}

// Helper formatting utilities
const formatDate = (isoString) => {
  if (!isoString) return ''
  const date = new Date(isoString)
  return date.toLocaleDateString('en-NG', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })
}

const formatPrice = (priceVal) => {
  switch (priceVal) {
    case 'under_20k': return 'Under ₦20k'
    case '20k_30k': return '₦20k - ₦30k'
    case '30k_50k': return '₦30k - ₦50k'
    case '50k_70k': return '₦50k - ₦70k'
    case '70k_plus': return '₦70k+'
    default: return priceVal || 'N/A'
  }
}

const getStatusColorClass = (status) => {
  switch (status) {
    case 'new': return 'text-sky-400 bg-sky-950/40 border border-sky-900/40'
    case 'contacted': return 'text-amber-400 bg-amber-950/40 border border-amber-900/40'
    case 'interested': return 'text-pink-400 bg-pink-950/40 border border-pink-900/40'
    case 'demo_booked': return 'text-purple-400 bg-purple-950/40 border border-purple-900/40'
    case 'waiting': return 'text-blue-400 bg-blue-950/40 border border-blue-900/40'
    case 'converted': return 'text-brand-accent bg-emerald-950/40 border border-emerald-900/40'
    default: return 'text-slate-400 bg-slate-900'
  }
}
</script>
