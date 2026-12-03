<template>
  <div class="app">
    <AppHeader 
      :t="t" 
      :currentLang="currentLang" 
      @change-lang="currentLang = $event"
      @open-auth="isAuthOpen = true"
    />

    <main>
      <HeroSearch :t="t" :currentLang="currentLang" />
      <PopularDestinations :t="t" :currentLang="currentLang" />
      <PopularTours :t="t" :currentLang="currentLang" />
      <TripPlanner :t="t" :currentLang="currentLang" />
    </main>

    <AppFooter 
      :currentLang="currentLang" 
      @open-auth="isAuthOpen = true" 
    />

    <AuthModal 
      :isOpen="isAuthOpen" 
      :currentLang="currentLang"
      @close="isAuthOpen = false" 
    />
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { translations } from './data/translations.js'
import AppHeader from './components/AppHeader.vue'
import HeroSearch from './components/HeroSearch.vue'
import PopularDestinations from './components/PopularDestinations.vue'
import PopularTours from './components/PopularTours.vue'
import TripPlanner from './components/TripPlanner.vue'
import AppFooter from './components/AppFooter.vue'
import AuthModal from './components/AuthModal.vue'

const currentLang = ref('RUS')
const isAuthOpen = ref(false)
const t = computed(() => translations[currentLang.value])
</script>
