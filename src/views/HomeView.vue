<template>
  <div class="min-h-screen bg-brand-background text-brand-primary flex flex-col">
    <!-- Navbar -->
    <Navbar @open-drawer="toggleDrawer" />

    <!-- Mobile Navigation Drawer -->
    <MobileDrawer :isOpen="isDrawerOpen" @close-drawer="toggleDrawer" />

    <main class="flex-grow">
      <!-- Hero Section -->
      <HeroSection />

      <!-- Problem Section -->
      <ProblemSection />

      <!-- How It Works Section -->
      <HowItWorks />

      <!-- Product Comparison -->
      <ProductComparison />

      <!-- Why Choose SafeTap -->
      <WhyChoose />

      <!-- Social Proof / Testimonials -->
      <SocialProof />

      <!-- Lead Capture Form / Waitlist -->
      <section id="waitlist" class="py-20 bg-slate-900 text-white">
        <div class="max-w-4xl mx-auto px-4">
          <!-- The parent swaps elements seamlessly based on local reactive state -->
          <SuccessScreen v-if="isFormSubmitted" />

          <!-- FIXED: Changed @success to listen for @submitted as emitted by your WaitlistCard component -->
          <WaitlistForm v-else @submitted="isFormSubmitted = true" />
        </div>
      </section>
    </main>

    <!-- Footer -->
    <Footer />
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import Navbar from "../components/layout/Navbar.vue";
import MobileDrawer from "../components/layout/MobileDrawer.vue";
import HeroSection from "../components/landing/HeroSection.vue";
import ProblemSection from "../components/landing/ProblemSection.vue";
import HowItWorks from "../components/landing/HowItWorks.vue";
import ProductComparison from "../components/landing/ProductComparison.vue";
import WhyChoose from "../components/landing/WhyChoose.vue";
import SocialProof from "../components/landing/SocialProof.vue";
import WaitlistForm from "../components/waitlist/WaitlistForm.vue";
import SuccessScreen from "../components/waitlist/SuccessScreen.vue";
import Footer from "../components/layout/Footer.vue";

import { trackEvent, TRACKING_EVENTS } from "../services/tracking";

const isDrawerOpen = ref(false);
const isFormSubmitted = ref(false);

const toggleDrawer = () => {
  isDrawerOpen.value = !isDrawerOpen.value;
};

onMounted(() => {
  // Trigger page view analytics event
  trackEvent(TRACKING_EVENTS.PAGE_VIEW);
});
</script>