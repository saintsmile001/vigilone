<template>
  <div class="bg-slate-900 border border-slate-800 rounded-2xl p-8 max-w-2xl mx-auto shadow-2xl relative overflow-hidden">
    <!-- Glowing background accent -->
    <div class="absolute -top-12 -right-12 w-40 h-40 bg-brand-accent/5 rounded-full filter blur-2xl pointer-events-none"></div>

    <div class="mb-8 text-center relative z-10">
      <h3 class="text-2xl font-bold text-white mb-2 tracking-tight">Join the Waitlist & Validate Offer</h3>
      <p class="text-slate-400 text-sm max-w-md mx-auto">
        VigilOne is launching soon in Nigeria. Fill in your details below to help us gauge initial inventory and prioritize your batch.
      </p>
    </div>

    <form @submit.prevent="handleSubmit" class="space-y-6 relative z-10" @focusin="handleFormFocus">
      
      <!-- Core Contact row -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label for="fullName" class="block text-xs uppercase tracking-wider font-bold text-slate-400 mb-2">Full Name *</label>
          <input 
            id="fullName" 
            type="text" 
            v-model="form.fullName" 
            required 
            class="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white placeholder-slate-600 focus:outline-none focus:border-brand-secondary focus:ring-1 focus:ring-brand-secondary transition" 
            placeholder="e.g. Chinelo Obi" 
          />
        </div>
        <div>
          <label for="email" class="block text-xs uppercase tracking-wider font-bold text-slate-400 mb-2">Email Address *</label>
          <input 
            id="email" 
            type="email" 
            v-model="form.email" 
            required 
            class="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white placeholder-slate-600 focus:outline-none focus:border-brand-secondary focus:ring-1 focus:ring-brand-secondary transition" 
            placeholder="e.g. chinelo@gmail.com" 
          />
        </div>
      </div>

      <!-- Verification details row -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div>
          <label for="phone" class="block text-xs uppercase tracking-wider font-bold text-slate-400 mb-2">Phone Number *</label>
          <input 
            id="phone" 
            type="tel" 
            v-model="form.phone" 
            required 
            class="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white placeholder-slate-600 focus:outline-none focus:border-brand-secondary focus:ring-1 focus:ring-brand-secondary transition" 
            placeholder="e.g. 08012345678" 
          />
        </div>
        <div>
          <label for="city" class="block text-xs uppercase tracking-wider font-bold text-slate-400 mb-2">City *</label>
          <input 
            id="city" 
            type="text" 
            v-model="form.city" 
            required 
            class="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white placeholder-slate-600 focus:outline-none focus:border-brand-secondary focus:ring-1 focus:ring-brand-secondary transition" 
            placeholder="e.g. Lagos" 
          />
        </div>
        <div>
          <label for="occupation" class="block text-xs uppercase tracking-wider font-bold text-slate-400 mb-2">Occupation *</label>
          <input 
            id="occupation" 
            type="text" 
            v-model="form.occupation" 
            required 
            class="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white placeholder-slate-600 focus:outline-none focus:border-brand-secondary focus:ring-1 focus:ring-brand-secondary transition" 
            placeholder="e.g. Professional" 
          />
        </div>
      </div>

      <hr class="border-slate-800 my-6" />

      <!-- Form Select Options -->
      <div>
        <label for="buyerType" class="block text-xs uppercase tracking-wider font-bold text-slate-400 mb-2">Who is this safety device primarily for? *</label>
        <select 
          id="buyerType" 
          v-model="form.buyerType" 
          required 
          class="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-slate-300 focus:outline-none focus:border-brand-secondary focus:ring-1 focus:ring-brand-secondary transition"
        >
          <option value="" disabled>Select recipient...</option>
          <option value="Myself">Myself</option>
          <option value="My Child">My Child</option>
          <option value="My Wife">My Wife</option>
          <option value="My Husband">My Husband</option>
          <option value="My Parent">My Parent</option>
          <option value="My Employees">My Employees</option>
          <option value="Other">Other</option>
        </select>
      </div>

      <div>
        <label for="packageInterest" class="block text-xs uppercase tracking-wider font-bold text-slate-400 mb-2">Which package interests you most? *</label>
        <select 
          id="packageInterest" 
          :value="form.packageInterest" 
          @change="handlePackageSelection($event.target.value)" 
          required 
          class="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-slate-300 focus:outline-none focus:border-brand-secondary focus:ring-1 focus:ring-brand-secondary transition"
        >
          <option value="" disabled>Select package interest...</option>
          <option value="Vigil Essential (₦30,000)">Vigil Essential (₦30,000)</option>
          <option value="Vigil Guardian (₦70,000)">Vigil Guardian (₦70,000)</option>
        </select>
      </div>

      <!-- Purchase Intent Radio Selection Group -->
      <div>
        <label class="block text-xs uppercase tracking-wider font-bold text-slate-400 mb-2">How likely are you to buy within 30 days of launch? *</label>
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <label 
            class="flex items-center justify-center p-3.5 rounded-xl border text-sm font-semibold cursor-pointer select-none transition" 
            :class="form.purchaseIntent === 'Very likely' ? 'bg-brand-secondary border-brand-secondary text-white' : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white hover:border-slate-700'"
          >
            <input type="radio" v-model="form.purchaseIntent" value="Very likely" class="sr-only" required /> Very Likely
          </label>
          <label 
            class="flex items-center justify-center p-3.5 rounded-xl border text-sm font-semibold cursor-pointer select-none transition" 
            :class="form.purchaseIntent === 'Somewhat likely' ? 'bg-brand-secondary border-brand-secondary text-white' : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white hover:border-slate-700'"
          >
            <input type="radio" v-model="form.purchaseIntent" value="Somewhat likely" class="sr-only" /> Somewhat Likely
          </label>
          <label 
            class="flex items-center justify-center p-3.5 rounded-xl border text-sm font-semibold cursor-pointer select-none transition" 
            :class="form.purchaseIntent === 'Just exploring' ? 'bg-brand-secondary border-brand-secondary text-white' : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white hover:border-slate-700'"
          >
            <input type="radio" v-model="form.purchaseIntent" value="Just exploring" class="sr-only" /> Just Exploring
          </label>
        </div>
      </div>

      <div>
        <label for="willingToPay" class="block text-xs uppercase tracking-wider font-bold text-slate-400 mb-2">How much are you willing to pay for personal safety? *</label>
        <select 
          id="willingToPay" 
          v-model="form.willingToPay" 
          required 
          class="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-slate-300 focus:outline-none focus:border-brand-secondary focus:ring-1 focus:ring-brand-secondary transition"
        >
          <option value="" disabled>Select price range option...</option>
          <option value="under_30k">Under ₦30,000</option>
          <option value="30k_40k">₦30,000 - ₦40,000</option>
          <option value="40k_50k">₦40,000 - ₦50,000</option>
          <option value="50k_70k">₦50,000 - ₦70,000</option>
          <option value="70k_plus">₦70,000 and above</option>
        </select>
      </div>

      <div>
        <label for="primaryConcern" class="block text-xs uppercase tracking-wider font-bold text-slate-400 mb-2">What concerns you most? *</label>
        <select 
          id="primaryConcern" 
          v-model="form.primaryConcern" 
          required 
          class="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-slate-300 focus:outline-none focus:border-brand-secondary focus:ring-1 focus:ring-brand-secondary transition"
        >
          <option value="" disabled>Select primary safety concern...</option>
          <option value="Personal safety">Personal safety</option>
          <option value="Kidnapping">Kidnapping</option>
          <option value="Child safety">Child safety</option>
          <option value="Elderly safety">Elderly safety</option>
          <option value="Business travel">Business travel</option>
          <option value="General emergencies">General emergencies</option>
        </select>
      </div>

      <div class="flex items-start space-x-3 bg-slate-950 p-4 border border-slate-800 rounded-xl">
        <input id="wantsDemo" type="checkbox" v-model="form.wantsDemo" class="w-5 h-5 rounded border-slate-800 text-brand-accent bg-slate-900 mt-0.5" />
        <label for="wantsDemo" class="text-sm text-slate-300 cursor-pointer select-none">Yes, I would like a live video/product demo of the device when ready.</label>
      </div>

      <!-- Response Action Area -->
      <div class="space-y-4 pt-4">
        <p v-if="error" class="text-red-500 text-sm text-center font-medium bg-red-950/25 border border-red-900/40 py-2.5 rounded-lg">
          {{ error }}
        </p>
        
        <button 
          type="submit" 
          :disabled="loading" 
          class="w-full bg-brand-accent hover:bg-emerald-500 disabled:bg-emerald-800 text-slate-950 font-bold py-4 rounded-xl transition shadow-lg shadow-emerald-500/10 active:scale-[0.99]"
        >
          <span v-if="loading" class="flex items-center justify-center space-x-2">
            <svg class="animate-spin h-5 w-5 text-slate-950" fill="none" viewBox="0 0 24 24">
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
              <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            <span>Submitting waitlist info...</span>
          </span>
          <span v-else>Join early access</span>
        </button>
      </div>
    </form>
  </div>
</template>

<script setup>
import { useWaitlist } from '../../composables/useWaitlist'

// Declare the clean event name to hook straight into your parent template setup
const emit = defineEmits(['submitted'])

const { 
  form, 
  loading, 
  error, 
  handleFormFocus, 
  handlePackageSelection, 
  submitWaitlist 
} = useWaitlist()

const handleSubmit = async () => {
  await submitWaitlist()
  
  // Custom tracking triggers automatically via parent wrapper if this bubble fires
  if (!error.value) {
    emit('submitted')
  }
}
</script>