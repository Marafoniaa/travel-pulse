<template>
  <div v-if="isOpen" class="modal-backdrop" @click.self="closeModal">
    <div class="modal-card">
      <button class="modal-close" @click="closeModal" aria-label="Закрыть">✕</button>

      <!-- Логотип -->
      <div class="modal-logo">
        <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
          <circle cx="16" cy="16" r="14" fill="#FF9900"/>
          <path d="M8 18C12 12 20 12 24 18" stroke="white" stroke-width="2.5" stroke-linecap="round"/>
          <circle cx="12" cy="12" r="2" fill="white"/>
          <circle cx="20" cy="12" r="2" fill="white"/>
        </svg>
        <span>TravelPulse</span>
      </div>

      <!-- ЭКРАН 1: Выбор способа (Frame 18) -->
      <div v-if="step === 'choice'" class="modal-body">
        <h3 class="modal-title">
          {{ currentLang === 'ENG' ? 'Use all your opportunities!' : 'Используйте все свои возможности!' }}
        </h3>

        <button class="social-btn" @click="step = 'login'">
          {{ currentLang === 'ENG' ? 'Login with email' : 'Войти с помощью электронной почты' }}
        </button>
        <button class="social-btn" @click="fakeAuth('Facebook')">
          <span class="icon-fb">f</span> Facebook
        </button>
        <button class="social-btn" @click="fakeAuth('Google')">
          <span class="icon-g">G</span> Google
        </button>
        <button class="social-btn" @click="fakeAuth('Apple')">
          <span></span> Apple
        </button>

        <label class="checkbox-row">
          <input type="checkbox" v-model="rememberMe" />
          <span>{{ currentLang === 'ENG' ? 'Remember me' : 'Запомнить меня' }}</span>
        </label>

        <p class="modal-legal">
          Продолжая, вы принимаете наши <a href="#">Условия предоставления услуг</a> и <a href="#">Политику конфиденциальности</a>
        </p>
      </div>

      <!-- ЭКРАН 2: Вход в профиль (Frame 21) -->
      <form v-else-if="step === 'login'" class="modal-body" @submit.prevent="submitLogin">
        <h3 class="modal-title center">Вход в профиль</h3>

        <input type="email" v-model="email" placeholder="Адрес электронной почты" class="modal-input" required />
        <input type="password" v-model="password" placeholder="Пароль" class="modal-input" required />

        <button type="submit" class="submit-btn">Войти</button>

        <label class="checkbox-row">
          <input type="checkbox" v-model="rememberMe" />
          <span>Запомнить меня</span>
        </label>

        <div class="switch-mode">
          Не зарегистрированы? <a href="#" @click.prevent="step = 'register'">Зарегистрируйтесь</a>
        </div>
      </form>

      <!-- ЭКРАН 3: Регистрация (Frame 22) -->
      <form v-else-if="step === 'register'" class="modal-body" @submit.prevent="submitRegister">
        <h3 class="modal-title center">Регистрация</h3>

        <input type="text" placeholder="Имя" class="modal-input" required />
        <input type="text" placeholder="Фамилия" class="modal-input" required />
        <input type="email" placeholder="Адрес электронной почты" class="modal-input" required />
        <input type="password" placeholder="Пароль" class="modal-input" required />
        <input type="password" placeholder="Подтверждение пароля" class="modal-input" required />

        <label class="checkbox-row">
          <input type="checkbox" required />
          <span>Я принимаю <a href="#">Условия обслуживания TravelPulse</a></span>
        </label>

        <button type="submit" class="submit-btn">Зарегистрироваться</button>

        <div class="switch-mode">
          Уже есть аккаунт? <a href="#" @click.prevent="step = 'login'">Войти</a>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

defineProps({
  isOpen: Boolean,
  currentLang: String
})

const emit = defineEmits(['close'])

const step = ref('choice')
const rememberMe = ref(false)
const email = ref('')
const password = ref('')

const closeModal = () => {
  step.value = 'choice'
  emit('close')
}

const fakeAuth = (provider) => {
  alert(`Авторизация через ${provider} выполнена!`)
  closeModal()
}

const submitLogin = () => {
  alert(`Добро пожаловать, ${email.value}!`)
  closeModal()
}

const submitRegister = () => {
  alert('Регистрация прошла успешно!')
  closeModal()
}
</script>

<style scoped>
.modal-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.45);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
  z-index: 1000;
}

.modal-card {
  position: relative;
  width: 100%;
  max-width: 340px;
  background: var(--white);
  border-radius: 16px;
  padding: 24px 24px 28px;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.25);
}

.modal-close {
  position: absolute;
  top: 14px;
  right: 16px;
  font-size: 16px;
  color: var(--text-dark);
}

.modal-logo {
  display: flex;
  align-items: center;
  gap: 8px;
  font-weight: 700;
  font-size: 16px;
  color: #FF9900;
  margin-bottom: 18px;
}

.modal-title {
  font-size: 19px;
  font-weight: 700;
  margin-bottom: 18px;
  line-height: 1.25;
}

.modal-title.center {
  text-align: center;
}

.social-btn {
  width: 100%;
  padding: 10px 14px;
  margin-bottom: 12px;
  background: #E5E7EB;
  border: 1px solid #9CA3AF;
  border-radius: 8px;
  font-size: 13px;
  font-weight: 500;
  color: var(--text-dark);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  transition: background 0.2s;
}

.social-btn:hover {
  background: #D1D5DB;
}

.icon-fb {
  color: #1877F2;
  font-weight: 800;
}

.icon-g {
  color: #EA4335;
  font-weight: 800;
}

.modal-input {
  width: 100%;
  padding: 10px 16px;
  margin-bottom: 10px;
  border: 1px solid #9CA3AF;
  border-radius: 20px;
  font-size: 12px;
}

.submit-btn {
  display: block;
  width: 70%;
  margin: 12px auto;
  padding: 9px;
  background: #D1D5DB;
  color: var(--text-dark);
  border-radius: 20px;
  font-size: 13px;
  font-weight: 600;
  transition: 0.2s;
}

.submit-btn:hover {
  background: var(--primary-blue);
  color: var(--white);
}

.checkbox-row {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  margin: 10px 0 14px;
  cursor: pointer;
}

.checkbox-row a {
  color: var(--primary-blue);
  text-decoration: none;
}

.modal-legal {
  font-size: 11px;
  color: var(--text-gray);
  line-height: 1.35;
}

.modal-legal a {
  color: var(--primary-blue);
  text-decoration: none;
}

.switch-mode {
  text-align: center;
  font-size: 11px;
  color: var(--text-gray);
}

.switch-mode a {
  color: var(--text-dark);
  font-weight: 600;
  text-decoration: none;
}
</style>
