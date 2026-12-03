<template>
  <section class="hero">
    <div class="container">
      <!-- Табы категорий (только десктоп) -->
      <div class="hero__tabs">
        <button 
          class="hero__tab" 
          :class="{ active: activeTab === 'cars' }"
          @click="activeTab = 'cars'"
        >
          <span>🚗</span> {{ t.carRental }}
        </button>
        <button 
          class="hero__tab" 
          :class="{ active: activeTab === 'flights' }"
          @click="activeTab = 'flights'"
        >
          <span>✈️</span> {{ t.flights }}
        </button>
        <button 
          class="hero__tab" 
          :class="{ active: activeTab === 'hotels' }"
          @click="activeTab = 'hotels'"
        >
          <span>🏨</span> {{ t.hotels }}
        </button>
      </div>

      <!-- Заголовок -->
      <h1 class="hero__title">{{ t.heroTitle }}</h1>

      <!-- Мобильный выбор города вылета -->
      <div class="mobile-origin" @click="toggleDropdown('from')">
        {{ currentLang === 'ENG' ? 'From' : 'Из' }} {{ displayedFrom }} <span>⌄</span>

        <div v-if="openDropdown === 'from'" class="dropdown dropdown--from" @click.stop>
          <button class="dropdown__close" @click="openDropdown = null">✕</button>
          <div 
            v-for="city in citiesList" 
            :key="city.ru" 
            class="dropdown__city-item"
            @click="selectCity(city)"
          >
            <span class="dropdown__icon">{{ city.icon }}</span>
            <div>
              <div class="dropdown__city-name">{{ currentLang === 'ENG' ? city.en : city.ru }}</div>
              <div class="dropdown__city-sub">{{ currentLang === 'ENG' ? city.countryEn : city.countryRu }}</div>
            </div>
          </div>
        </div>
      </div>

      <!-- Форма поиска -->
      <div class="search-bar">
        
        <!-- 1. ОТКУДА -->
        <div class="search-field search-field--from" @click="toggleDropdown('from')">
          <span class="search-field__label">{{ t.from }}</span>
          <input type="text" :value="displayedFrom" readonly />
          
          <div v-if="openDropdown === 'from'" class="dropdown dropdown--from" @click.stop>
            <button class="dropdown__close" @click="openDropdown = null">✕</button>
            <div 
              v-for="city in citiesList" 
              :key="city.ru" 
              class="dropdown__city-item"
              @click="selectCity(city)"
            >
              <span class="dropdown__icon">{{ city.icon }}</span>
              <div>
                <div class="dropdown__city-name">{{ currentLang === 'ENG' ? city.en : city.ru }}</div>
                <div class="dropdown__city-sub">{{ currentLang === 'ENG' ? city.countryEn : city.countryRu }}</div>
              </div>
            </div>
          </div>
        </div>

        <!-- 2. КУДА -->
        <div class="search-field search-field--to" @click="toggleDropdown('to')">
          <span class="search-field__label">{{ t.to }}</span>
          <input type="text" v-model="selectedTo" :placeholder="t.toPlaceholder" />

          <div v-if="openDropdown === 'to'" class="dropdown dropdown--to" @click.stop>
            <button class="dropdown__close" @click="openDropdown = null">✕</button>
            <div class="dropdown__simple-item" @click="selectDestination(t.searchEverywhere)">
              <span>🔍</span> {{ t.searchEverywhere }}
            </div>
            <div class="dropdown__simple-item" @click="selectDestination(t.multiCity)">
              <span>🔀</span> {{ t.multiCity }}
            </div>
          </div>
        </div>

        <!-- 3. ТУДА -->
        <div class="search-field" @click="toggleDropdown('calendar')">
          <span class="search-field__label">{{ t.depart }}</span>
          <div class="search-field__value" :class="{ placeholder: !departDate }">
            {{ departDate || t.selectDate }}
          </div>
        </div>

        <!-- 4. ОБРАТНО -->
        <div class="search-field" @click="toggleDropdown('calendar')">
          <span class="search-field__label">{{ t.return }}</span>
          <div class="search-field__value" :class="{ placeholder: !returnDate }">
            {{ returnDate || t.selectDate }}
          </div>
        </div>

        <!-- Календарь -->
        <div v-if="openDropdown === 'calendar'" class="dropdown dropdown--calendar" @click.stop>
          <button class="dropdown__close" @click="openDropdown = null">✕</button>
          <div class="cal-tabs">
            <button :class="{ active: calMode === 'exact' }" @click="calMode = 'exact'">{{ t.exactDates }}</button>
            <button :class="{ active: calMode === 'flex' }" @click="calMode = 'flex'">{{ t.flexDates }}</button>
          </div>

          <div class="cal-months">
            <div class="cal-month">
              <div class="cal-month__title">{{ t.june }}</div>
              <div class="cal-grid">
                <span 
                  v-for="day in 30" 
                  :key="'jun-' + day"
                  class="cal-day"
                  :class="{ selected: departDate === `${day} ${t.june.slice(0,3).toLowerCase()}` }"
                  @click="pickDate(`${day} ${t.june.slice(0,3).toLowerCase()}`)"
                >{{ day }}</span>
              </div>
            </div>
            <div class="cal-month">
              <div class="cal-month__title">{{ t.july }}</div>
              <div class="cal-grid">
                <span 
                  v-for="day in 31" 
                  :key="'jul-' + day"
                  class="cal-day"
                  :class="{ selected: returnDate === `${day} ${t.july.slice(0,3).toLowerCase()}` }"
                  @click="pickDate(`${day} ${t.july.slice(0,3).toLowerCase()}`, true)"
                >{{ day }}</span>
              </div>
            </div>
          </div>

          <div class="cal-footer">
            <span class="cal-hint">{{ t.selectDepartHint }}</span>
            <button class="cal-apply" @click="openDropdown = null">{{ t.apply }}</button>
          </div>
        </div>

        <!-- 5. ПУТЕШЕСТВЕННИКИ -->
        <div class="search-field" @click="toggleDropdown('travelers')">
          <span class="search-field__label">{{ t.travelers }}</span>
          <div class="search-field__value">{{ travelersSummary }}</div>

          <div v-if="openDropdown === 'travelers'" class="dropdown dropdown--travelers" @click.stop>
            <button class="dropdown__close" @click="openDropdown = null">✕</button>
            <div class="counter-row">
              <div>
                <div class="counter-title">{{ t.adults }}</div>
                <div class="counter-sub">{{ t.adultsSub }}</div>
              </div>
              <div class="counter-controls">
                <button @click="adults > 1 && adults--">−</button>
                <span>{{ adults }}</span>
                <button @click="adults++">+</button>
              </div>
            </div>
            <div class="counter-row">
              <div>
                <div class="counter-title">{{ t.children }}</div>
                <div class="counter-sub">{{ t.childrenSub }}</div>
              </div>
              <div class="counter-controls">
                <button @click="children > 0 && children--">−</button>
                <span>{{ children }}</span>
                <button @click="children++">+</button>
              </div>
            </div>
          </div>
        </div>

        <!-- 6. КЛАСС -->
        <div class="search-field" @click="toggleDropdown('class')">
          <span class="search-field__label">{{ t.class }}</span>
          <div class="search-field__value">{{ displayedClass }}</div>

          <div v-if="openDropdown === 'class'" class="dropdown dropdown--class" @click.stop>
            <button class="dropdown__close" @click="openDropdown = null">✕</button>
            <div class="dropdown__class-header">{{ t.cabinClass }}</div>
            <div 
              v-for="(cls, index) in t.classesList" 
              :key="index"
              class="dropdown__class-item"
              :class="{ active: selectedClassIndex === index }"
              @click="selectClass(index)"
            >
              {{ cls }}
            </div>
          </div>
        </div>

        <!-- КНОПКА ПОИСК -->
        <button class="search-submit" @click="handleSearch">
          {{ t.searchBtn }}
        </button>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed } from 'vue'

const props = defineProps({
  t: Object,
  currentLang: String
})

const activeTab = ref('flights')
const openDropdown = ref(null)

const selectedCityObj = ref({ ru: 'Иркутск (IKT)', en: 'Irkutsk (IKT)' })
const selectedTo = ref('')
const departDate = ref('')
const returnDate = ref('')
const calMode = ref('exact')
const adults = ref(1)
const children = ref(0)
const selectedClassIndex = ref(0)

const citiesList = [
  { icon: '🇷🇺', ru: 'Россия (RU)', en: 'Russia (RU)', countryRu: 'Россия', countryEn: 'Russia' },
  { icon: '📍', ru: 'Москва (Любой)', en: 'Moscow (Any)', countryRu: 'Россия', countryEn: 'Russia' },
  { icon: '✈️', ru: 'Санкт-Петербург Пулково (LED)', en: 'Saint Petersburg Pulkovo (LED)', countryRu: 'Россия', countryEn: 'Russia' },
  { icon: '✈️', ru: 'Казань (KZN)', en: 'Kazan (KZN)', countryRu: 'Россия', countryEn: 'Russia' },
  { icon: '✈️', ru: 'Сочи (AER)', en: 'Sochi (AER)', countryRu: 'Россия', countryEn: 'Russia' },
  { icon: '✈️', ru: 'Москва Шереметьево (SVO)', en: 'Moscow Sheremetyevo (SVO)', countryRu: 'Россия', countryEn: 'Russia' },
  { icon: '✈️', ru: 'Москва Внуково (VKO)', en: 'Moscow Vnukovo (VKO)', countryRu: 'Россия', countryEn: 'Russia' }
]

const displayedFrom = computed(() => {
  return props.currentLang === 'ENG' ? selectedCityObj.value.en : selectedCityObj.value.ru
})

const displayedClass = computed(() => {
  return props.t.classesList[selectedClassIndex.value]
})

const toggleDropdown = (name) => {
  openDropdown.value = openDropdown.value === name ? null : name
}

const selectCity = (city) => {
  selectedCityObj.value = city
  openDropdown.value = null
}

const selectDestination = (val) => {
  selectedTo.value = val
  openDropdown.value = null
}

const pickDate = (dateStr, isReturn = false) => {
  if (!isReturn) {
    departDate.value = dateStr
  } else {
    returnDate.value = dateStr
  }
}

const selectClass = (index) => {
  selectedClassIndex.value = index
  openDropdown.value = null
}

const travelersSummary = computed(() => {
  const total = adults.value + children.value
  if (total === 1 && adults.value === 1) return props.t.adult1
  return `${total} ${props.t.peopleSuffix}`
})
const handleSearch = () => {
  openDropdown.value = null
  const destination = selectedTo.value || props.t.searchEverywhere
  alert(displayedFrom.value + ' -> ' + destination + ', ' + travelersSummary.value + ', ' + displayedClass.value)
}
</script>

<style scoped>
.hero {
  background-color: var(--primary-blue);
  color: var(--white);
  padding: 10px 0 36px;
}

.hero__tabs {
  display: flex;
  gap: 10px;
  margin-bottom: 16px;
}

.hero__tab {
  background: var(--white);
  color: var(--text-dark);
  padding: 6px 14px;
  border-radius: 20px;
font-size: 12px;
font-weight: 600;
display: flex;
align-items: center;
gap: 6px;
opacity: 0.9;
transition: 0.2s;
}
.hero__tab.active,
.hero__tab:hover {
opacity: 1;
box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
}
.hero__title {
font-size: 28px;
font-weight: 700;
margin-bottom: 20px;
}
.mobile-origin {
display: none;
}
/* Панель поиска */
.search-bar {
position: relative;
display: grid;
grid-template-columns: 1.1fr 1.1fr 1fr 1fr 1.1fr 1fr 110px;
gap: 6px;
align-items: stretch;
}
.search-field {
position: relative;
background: var(--white);
color: var(--text-dark);
border-radius: 6px;
padding: 8px 12px;
cursor: pointer;
display: flex;
flex-direction: column;
justify-content: center;
min-height: 54px;
}
.search-field__label {
font-size: 11px;
color: var(--text-gray);
margin-bottom: 2px;
}
.search-field input {
border: none;
font-size: 13px;
font-weight: 500;
color: var(--text-dark);
width: 100%;
background: transparent;
cursor: pointer;
}
.search-field__value {
font-size: 13px;
font-weight: 500;
white-space: nowrap;
overflow: hidden;
text-overflow: ellipsis;
}
.search-field__value.placeholder {
color: var(--text-gray);
font-weight: 400;
}
.search-submit {
background-color: var(--accent-orange);
color: var(--white);
font-weight: 600;
font-size: 14px;
border-radius: 8px;
transition: background 0.2s;
}
.search-submit:hover {
background-color: var(--accent-orange-hover);
}
/* Выпадающие окна */
.dropdown {
position: absolute;
top: calc(100% + 8px);
left: 0;
background: var(--white);
color: var(--text-dark);
border-radius: 12px;
box-shadow: 0 10px 30px rgba(0, 0, 0, 0.18);
padding: 16px;
z-index: 100;
border: 1px solid var(--border-color);
cursor: default;
}
.dropdown__close {
position: absolute;
top: 10px;
right: 12px;
width: 20px;
height: 20px;
border-radius: 50%;
background: #1a1a1a;
color: #fff;
font-size: 11px;
display: flex;
align-items: center;
justify-content: center;
}
.dropdown--from {
width: 290px;
}
.dropdown__city-item {
display: flex;
align-items: center;
gap: 10px;
padding: 8px;
border-radius: 8px;
cursor: pointer;
}
.dropdown__city-item:hover {
background: var(--bg-light);
}
.dropdown__city-name {
font-size: 13px;
font-weight: 500;
}
.dropdown__city-sub {
font-size: 11px;
color: var(--text-gray);
}
.dropdown--to {
width: 240px;
}
.dropdown__simple-item {
display: flex;
align-items: center;
gap: 8px;
padding: 10px 8px;
font-size: 13px;
font-weight: 500;
border-radius: 8px;
cursor: pointer;
}
.dropdown__simple-item:hover {
background: var(--bg-light);
}
/* Календарь */
.dropdown--calendar {
left: 50%;
transform: translateX(-50%);
width: 460px;
}
.cal-tabs {
display: flex;
justify-content: center;
gap: 16px;
margin-bottom: 16px;
border-bottom: 1px solid var(--border-color);
padding-bottom: 8px;
}
.cal-tabs button {
font-size: 13px;
font-weight: 600;
color: var(--text-gray);
padding-bottom: 4px;
}
.cal-tabs button.active {
color: var(--text-dark);
border-bottom: 2px solid var(--primary-blue);
}
.cal-months {
display: grid;
grid-template-columns: 1fr 1fr;
gap: 20px;
}
.cal-month__title {
text-align: center;
font-weight: 700;
font-size: 14px;
margin-bottom: 10px;
}
.cal-grid {
display: grid;
grid-template-columns: repeat(7, 1fr);
gap: 4px;
text-align: center;
}
.cal-day {
font-size: 12px;
padding: 6px 0;
border-radius: 50%;
cursor: pointer;
}
.cal-day:hover {
background: var(--bg-light);
}
.cal-day.selected {
background: var(--primary-blue);
color: var(--white);
font-weight: 600;
}
.cal-footer {
display: flex;
justify-content: space-between;
align-items: center;
margin-top: 16px;
padding-top: 12px;
border-top: 1px solid var(--border-color);
}
.cal-hint {
font-size: 12px;
color: var(--text-gray);
}
.cal-apply {
background: var(--primary-blue);
color: var(--white);
padding: 6px 16px;
border-radius: 6px;
font-size: 13px;
font-weight: 500;
}
/* Пассажиры */
.dropdown--travelers {
width: 260px;
}
.counter-row {
display: flex;
justify-content: space-between;
align-items: center;
margin-top: 12px;
}
.counter-title {
font-size: 14px;
font-weight: 600;
}
.counter-sub {
font-size: 11px;
color: var(--text-gray);
}
.counter-controls {
display: flex;
align-items: center;
gap: 10px;
}
.counter-controls button {
width: 26px;
height: 26px;
border-radius: 6px;
background: var(--bg-light);
font-weight: 700;
}
/* Класс */
.dropdown--class {
width: 210px;
}
.dropdown__class-header {
font-weight: 700;
font-size: 14px;
margin-bottom: 8px;
}
.dropdown__class-item {
padding: 8px;
font-size: 13px;
border-radius: 6px;
cursor: pointer;
}
.dropdown__class-item:hover,
.dropdown__class-item.active {
background: var(--bg-light);
font-weight: 600;
}
/* Мобильный адаптив (iPhone 14 Plus) */
@media (max-width: 900px) {
.search-bar {
grid-template-columns: 1fr 1fr;
}
.search-submit {
grid-column: span 2;
padding: 14px;
}
}
@media (max-width: 600px) {
.hero__tabs {
display: none;
}
.hero__title {
font-size: 20px;
margin-bottom: 10px;
}
.mobile-origin {
position: relative;
display: inline-block;
font-size: 13px;
margin-bottom: 12px;
cursor: pointer;
  }
}
.search-field--from {
display: none;
}
.search-field--to {
grid-column: span 2;
}
.dropdown--calendar {
width: 320px;
}
.cal-months {
grid-template-columns: 1fr;
}
</style>