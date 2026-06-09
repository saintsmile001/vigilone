<template>
  <footer class="bg-brand-primary text-slate-400 py-12 border-t border-slate-900">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between">
      <div class="mb-4 md:mb-0">
        <span class="text-lg font-bold tracking-widest text-brand-accent">VIGILONE</span>
        <p class="text-xs mt-1 text-slate-500">© {{ new Date().getFullYear() }} VigilOne Nigeria. All rights reserved.</p>
      </div>

      <div class="flex space-x-6 text-sm">
        <a href="#problem" class="hover:text-white transition">Safety Gap</a>
        <a href="#how-it-works" class="hover:text-white transition">How It Works</a>
        <a href="#pricing" class="hover:text-white transition">Plans</a>
        <router-link to="/admin" class="hover:text-white transition text-xs text-slate-600">Admin Console</router-link>
      </div>
    </div>
  </footer>
</template>

<script setup>
</script>
