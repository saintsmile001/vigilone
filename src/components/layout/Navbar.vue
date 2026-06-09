<template>
  <nav class="sticky top-0 z-50 bg-brand-primary/80 backdrop-blur-md border-b border-slate-800 text-white">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-16">
        <!-- Logo -->
        <div class="flex-shrink-0 flex items-center">
          <span class="text-xl font-bold tracking-widest text-brand-accent">VIGILONE</span>
        </div>

        <!-- Desktop Navigation Links -->
        <div class="hidden md:flex space-x-8 items-center">
          <!-- Navigation skeleton items will go here -->
          <a href="#problem" class="hover:text-brand-secondary transition text-sm">The Safety Gap</a>
          <a href="#how-it-works" class="hover:text-brand-secondary transition text-sm">How It Works</a>
          <a href="#pricing" class="hover:text-brand-secondary transition text-sm">Product Plans</a>
          <a href="#waitlist" class="bg-brand-secondary hover:bg-blue-700 px-4 py-2 rounded-lg text-sm font-medium transition">
            Join Early Access
          </a>
        </div>

        <!-- Mobile Menu Button -->
        <div class="md:hidden">
          <button @click="$emit('open-drawer')" class="text-slate-400 hover:text-white p-2">
            <span class="sr-only">Open Menu</span>
            <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16m-7 6h7" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  </nav>
</template>

<script setup>
defineEmits(['open-drawer'])
</script>
