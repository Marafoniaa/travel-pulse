<template>
  <footer class="footer">
    <div class="container">
      <div class="footer__grid">
        <!-- Колонка 1 -->
        <div class="footer__col">
          <a href="#">{{ currentLang === 'ENG' ? 'More details' : 'Подробнее' }}</a>
          <a href="#">{{ currentLang === 'ENG' ? 'About Us' : 'О нас' }}</a>
          <a href="#">{{ currentLang === 'ENG' ? 'For partners' : 'Партнерам' }}</a>
          <a href="#">{{ currentLang === 'ENG' ? 'Trips' : 'Поездки' }}</a>
        </div>

        <!-- Колонка 2 -->
        <div class="footer__col">
          <a href="#">{{ currentLang === 'ENG' ? 'Reference' : 'Справка' }}</a>
          <a href="#">{{ currentLang === 'ENG' ? 'Privacy Settings' : 'Настройки конфиденциальности' }}</a>
          <a href="#" @click.prevent="$emit('open-auth')">
            {{ currentLang === 'ENG' ? 'Login' : 'Войти' }}
          </a>
        </div>

        <!-- Колонка 3 -->
        <div class="footer__col">
          <a href="#">{{ currentLang === 'ENG' ? 'Cookie Policy' : 'Политика использования файлов cookie' }}</a>
          <a href="#">{{ currentLang === 'ENG' ? 'Privacy Policy' : 'Политика конфиденциальности' }}</a>
          <a href="#">{{ currentLang === 'ENG' ? 'Terms of Service' : 'Условия предоставления услуг' }}</a>
          <a href="#">{{ currentLang === 'ENG' ? 'Our contacts' : 'Наши контакты' }}</a>
        </div>
      </div>

      <!-- Кнопка региона и валюты -->
      <div class="footer__locale-row">
        <button class="locale-pill">
          {{ currentLang === 'ENG' ? 'Russia · english · ₽ RUB' : 'Россия · русский · ₽ RUB' }}
        </button>
      </div>

      <!-- Копирайт -->
      <div class="footer__copy">
        {{ currentLang === 'ENG' 
          ? 'TravelPulse © 2020-2025. Find the best tours anywhere in the world.' 
          : 'TravelPulse © 2020-2025. Поиск лучших туров в любой точке мира.' 
        }}
      </div>
    </div>
  </footer>
</template>

<script setup>
defineProps({
  currentLang: String
})

defineEmits(['open-auth'])
</script>

<style scoped>
.footer {
  background-color: var(--primary-blue);
  color: var(--white);
  padding: 36px 0 20px;
}

.footer__grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
  max-width: 780px;
  margin-bottom: 24px;
}

.footer__col {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.footer__col a {
  color: var(--white);
  text-decoration: none;
  font-size: 13px;
  opacity: 0.92;
  transition: opacity 0.2s;
}

.footer__col a:hover {
  opacity: 1;
  text-decoration: underline;
}

.footer__locale-row {
  display: flex;
  justify-content: flex-end;
  margin-bottom: 24px;
}

.locale-pill {
  background: var(--white);
  color: var(--text-dark);
  padding: 6px 14px;
  border-radius: 6px;
  font-size: 12px;
  font-weight: 500;
}

.footer__copy {
  text-align: center;
  font-size: 11px;
  opacity: 0.85;
}

@media (max-width: 768px) {
  .footer__grid {
    grid-template-columns: 1fr;
    gap: 12px;
  }
  .footer__locale-row {
    justify-content: flex-start;
    margin-top: 20px;
  }
  .footer__copy {
    text-align: left;
  }
}
</style>
