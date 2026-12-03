<template>
  <header class="header">
    <div class="container header__inner">
      <!-- Логотип -->
      <a href="#" class="logo">
        <div class="logo__icon">
          <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
            <circle cx="16" cy="16" r="14" fill="#FF9900"/>
            <path d="M8 18C12 12 20 12 24 18" stroke="white" stroke-width="2.5" stroke-linecap="round"/>
            <circle cx="12" cy="12" r="2" fill="white"/>
            <circle cx="20" cy="12" r="2" fill="white"/>
          </svg>
        </div>
        <span class="logo__text">Travel<br>Pulse</span>
      </a>

      <!-- Поисковая строка (только десктоп) -->
      <div class="header__search">
        <input type="text" :placeholder="t.searchPlaceholder" />
        <button class="header__search-btn" aria-label="Поиск">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1A1A1A" stroke-width="2">
            <circle cx="11" cy="11" r="8"></circle>
            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
          </svg>
        </button>
      </div>

      <!-- Правая панель: Язык, Вход, Бургер -->
      <div class="header__actions">
        <!-- Переключатель языка -->
        <div class="lang-selector" @click="isLangOpen = !isLangOpen">
          <span class="lang-selector__current">{{ currentLang }}</span>
          
          <div v-if="isLangOpen" class="lang-dropdown">
            <div 
              v-for="lang in ['RUS', 'ENG', '中国人']" 
              :key="lang"
              class="lang-dropdown__item"
              :class="{ active: currentLang === lang }"
              @click.stop="selectLang(lang)"
            >
              {{ lang }}
            </div>
            <div class="lang-dropdown__dot"></div>
          </div>
        </div>

        <!-- Кнопка Вход -->
        <button class="login-btn" @click="$emit('open-auth')">
          <span class="login-btn__avatar">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="#0062D1">
              <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
            </svg>
          </span>
          <span>{{ t.login }}</span>
        </button>

        <!-- Бургер меню -->
        <button class="burger-btn" aria-label="Меню">
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </div>
  </header>
</template>

<script setup>
import { ref } from 'vue'

defineProps({
  t: Object,
  currentLang: String
})

const emit = defineEmits(['change-lang', 'open-auth'])
const isLangOpen = ref(false)

const selectLang = (lang) => {
  emit('change-lang', lang === '中国人' ? 'ENG' : lang) // для китайского оставим ENG словарь или можно расширить
  isLangOpen.value = false
}
</script>

<style scoped>
.header {
  background-color: var(--primary-blue);
  color: var(--white);
  padding: 14px 0;
}

.header__inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
}

.logo {
  display: flex;
  align-items: center;
  gap: 8px;
  text-decoration: none;
  color: var(--white);
  font-weight: 700;
  font-size: 14px;
  line-height: 1.1;
}

.header__search {
  flex: 1;
  max-width: 620px;
  background: var(--white);
  border-radius: 20px;
  display: flex;
  align-items: center;
  padding: 6px 16px;
}

.header__search input {
  width: 100%;
  border: none;
  font-size: 14px;
}

.header__actions {
  display: flex;
  align-items: center;
  gap: 20px;
}

.lang-selector {
  position: relative;
  cursor: pointer;
  font-size: 14px;
  font-weight: 500;
  user-select: none;
}

.lang-dropdown {
  position: absolute;
  top: 28px;
  left: 50%;
  transform: translateX(-50%);
  background-color: var(--accent-orange);
  border-radius: 6px;
  padding: 6px 0;
  min-width: 64px;
  text-align: center;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  z-index: 50;
}

.lang-dropdown__item {
  padding: 4px 10px;
  font-size: 13px;
  color: var(--white);
  transition: background 0.2s;
}

.lang-dropdown__item:hover {
  background: rgba(255, 255, 255, 0.2);
}

.lang-dropdown__dot {
  width: 6px;
  height: 6px;
  background: var(--white);
  border-radius: 50%;
  margin: 4px auto 2px;
}

.login-btn {
  display: flex;
  align-items: center;
  gap: 8px;
  color: var(--white);
  font-size: 14px;
  font-weight: 500;
}

.login-btn__avatar {
  width: 24px;
  height: 24px;
  background: var(--white);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.burger-btn {
  display: flex;
  flex-direction: column;
  gap: 4px;
  width: 22px;
}

.burger-btn span {
  display: block;
  height: 2px;
  width: 100%;
  background-color: var(--white);
  border-radius: 2px;
}

@media (max-width: 768px) {
  .header__search {
    display: none;
  }
}
</style>
