<template>
  <div v-if="isOpen" class="fixed inset-0 z-50 overflow-hidden md:hidden">
    <!-- Overlay -->
    <div class="absolute inset-0 bg-slate-950/75 backdrop-blur-sm" @click="$emit('close-drawer')"></div>

    <!-- Drawer Panel -->
    <div class="absolute inset-y-0 right-0 max-w-xs w-full bg-brand-primary border-l border-slate-800 p-6 flex flex-col justify-between text-white">
      <div>
        <div class="flex items-center justify-between mb-8">
          <span class="text-xl font-bold tracking-widest text-brand-accent">VIGILONE</span>
          <button @click="$emit('close-drawer')" class="text-slate-400 hover:text-white p-2">
            <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <nav class="flex flex-col space-y-6">
          <a href="#problem" @click="$emit('close-drawer')" class="text-lg text-slate-300 hover:text-white transition">The Safety Gap</a>
          <a href="#how-it-works" @click="$emit('close-drawer')" class="text-lg text-slate-300 hover:text-white transition">How It Works</a>
          <a href="#pricing" @click="$emit('close-drawer')" class="text-lg text-slate-300 hover:text-white transition">Product Plans</a>
        </nav>
      </div>

      <div>
        <a 
          href="#waitlist" 
          @click="$emit('close-drawer')"
          class="block w-full text-center bg-brand-secondary hover:bg-blue-700 py-3 rounded-lg text-sm font-semibold transition"
        >
          Join Early Access
        </a>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  isOpen: {
    type: Boolean,
    required: true
  }
})

defineEmits(['close-drawer'])
</script>
