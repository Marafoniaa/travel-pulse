<template>
  <section class="planner">
    <div class="container">
      <h2 class="planner__title">{{ t.planTrip }}</h2>

      <!-- Табы фильтров -->
      <div class="planner__tabs">
        <button 
          v-for="tab in tabs" 
          :key="tab.id"
          class="planner__tab"
          :class="{ active: activeTab === tab.id }"
          @click="activeTab = tab.id"
        >
          {{ t[tab.labelKey] }}
        </button>
      </div>

      <!-- Сетка ссылок (3 колонки) -->
      <div class="planner__links">
        <a 
          v-for="(link, idx) in currentLinks" 
          :key="idx" 
          href="#" 
          class="planner__link"
        >
          {{ link }}
        </a>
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

const activeTab = ref('region')

const tabs = [
  { id: 'region', labelKey: 'region' },
  { id: 'country', labelKey: 'country' },
  { id: 'airport', labelKey: 'airport' },
  { id: 'city', labelKey: 'city' }
]

const linksData = {
  RUS: {
    region: [
      'Дешевые билеты туда-обратно в Париж',
      'Рейсы сюда: Токио',
      'Билеты сюда: Бангкок',
      'Билеты сюда: Канарские острова',
      'Дешевые билеты туда-обратно в Пекин',
      'Иркутск: дешевые билеты туда-обратно',
      'Билеты сюда: Каталония',
      'Билеты сюда: Ереван',
      'Рейсы сюда: Дубай'
    ],
    country: [
      'Авиабилеты в Таиланд',
      'Авиабилеты во Францию',
      'Авиабилеты в Китай',
      'Авиабилеты в Италию',
      'Авиабилеты в ОАЭ',
      'Авиабилеты в Японию'
    ],
    airport: [
      'Аэропорт Иркутск (IKT)',
      'Аэропорт Шереметьево (SVO)',
      'Аэропорт Пулково (LED)',
      'Аэропорт Дубай (DXB)',
      'Аэропорт Суварнабхуми (BKK)',
      'Аэропорт Шарль-де-Голль (CDG)'
    ],
    city: [
      'Дешевые рейсы в Москву',
      'Дешевые рейсы в Санкт-Петербург',
      'Дешевые рейсы в Сочи',
      'Дешевые рейсы в Рим',
      'Дешевые рейсы в Сеул',
      'Дешевые рейсы в Стамбул'
    ]
  },
  ENG: {
    region: [
      'Cheap roundtrip tickets to Paris',
      'Flights here: Tokyo',
      'Tickets here: Bangkok',
      'Tickets here: Canary Islands',
      'Cheap roundtrip tickets to Beijing',
      'Irkutsk: cheap roundtrip tickets',
      'Tickets here: Catalonia',
      'Tickets here: Yerevan',
      'Flights to: Dubai'
    ],
    country: [
      'Flights to Thailand',
      'Flights to France',
      'Flights to China',
      'Flights to Italy',
      'Flights to UAE',
      'Flights to Japan'
    ],
    airport: [
      'Irkutsk Airport (IKT)',
      'Sheremetyevo Airport (SVO)',
      'Pulkovo Airport (LED)',
      'Dubai Airport (DXB)',
      'Suvarnabhumi Airport (BKK)',
      'Charles de Gaulle Airport (CDG)'
    ],
    city: [
      'Cheap flights to Moscow',
      'Cheap flights to Saint Petersburg',
      'Cheap flights to Sochi',
      'Cheap flights to Rome',
      'Cheap flights to Seoul',
      'Cheap flights to Istanbul'
    ]
  }
}

const currentLinks = computed(() => {
  const langSet = linksData[props.currentLang] || linksData.RUS
  return langSet[activeTab.value]
})
</script>

<style scoped>
.planner {
  padding: 20px 0 48px;
}

.planner__title {
  font-size: 22px;
  font-weight: 700;
  margin-bottom: 16px;
}

.planner__tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 22px;
}

.planner__tab {
  padding: 6px 18px;
  border-radius: 20px;
  border: 1px solid #9CA3AF;
  font-size: 13px;
  font-weight: 500;
  color: var(--text-dark);
  background: var(--white);
  transition: 0.2s;
}

.planner__tab:hover,
.planner__tab.active {
  background: var(--primary-blue);
  color: var(--white);
  border-color: var(--primary-blue);
}

.planner__links {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px 24px;
}

.planner__link {
  font-size: 13px;
  color: var(--text-dark);
  text-decoration: none;
}

.planner__link:hover {
  color: var(--primary-blue);
  text-decoration: underline;
}

@media (max-width: 768px) {
  .planner__links {
    grid-template-columns: 1fr;
    gap: 10px;
  }
}
</style>
