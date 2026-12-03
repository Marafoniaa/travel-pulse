<template>
  <section class="destinations">
    <div class="container">
      <div class="section-header">
        <h2 class="section-title">{{ t.popularDest }}</h2>
        <a href="#" class="see-all">{{ t.seeAll }}</a>
      </div>

      <div class="destinations__wrapper">
        <button class="nav-arrow nav-arrow--prev" aria-label="Назад">‹</button>
        
        <div class="destinations__grid">
          <div 
            v-for="item in destinations" 
            :key="item.nameRu" 
            class="dest-card"
          >
            <div class="dest-card__img-wrap">
              <img :src="item.image" :alt="item.nameRu" />
            </div>
            <div class="dest-card__name">
              {{ currentLang === 'ENG' ? item.nameEn : item.nameRu }}
            </div>
          </div>
        </div>

        <button class="nav-arrow nav-arrow--next" aria-label="Вперёд">›</button>
      </div>

      <!-- Индикатор пагинации под кругами -->
      <div class="dots">
        <span class="dot active"></span>
        <span class="dot"></span>
        <span class="dot"></span>
        <span class="dot"></span>
        <span class="dot"></span>
      </div>
    </div>
  </section>
</template>

<script setup>
defineProps({
  t: Object,
  currentLang: String
})

const destinations = [
  { nameRu: 'Париж', nameEn: 'Paris', image: 'images/dest-paris.jpg' },
  { nameRu: 'Рим', nameEn: 'Rome', image: 'images/dest-rome.jpg' },
  { nameRu: 'Бали', nameEn: 'Bali', image: 'images/dest-bali.jpg' },
  { nameRu: 'Байкал', nameEn: 'Baikal', image: 'images/dest-baikal.jpg' }
]

</script>

<style scoped>
.destinations {
  padding: 40px 0 20px;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 28px;
}

.section-title {
  font-size: 22px;
  font-weight: 700;
  letter-spacing: 0.02em;
}

.see-all {
  font-size: 13px;
  color: var(--text-dark);
  text-decoration: none;
  font-weight: 500;
}

.see-all:hover {
  text-decoration: underline;
}

.destinations__wrapper {
  position: relative;
  display: flex;
  align-items: center;
}

.destinations__grid {
  width: 100%;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 24px;
}

.dest-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  cursor: pointer;
}

.dest-card__img-wrap {
  width: 165px;
  height: 165px;
  border-radius: 50%;
  overflow: hidden;
  margin-bottom: 12px;
  transition: transform 0.25s ease;
}

.dest-card:hover .dest-card__img-wrap {
  transform: scale(1.04);
}

.dest-card__img-wrap img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.dest-card__name {
  font-size: 15px;
  font-weight: 600;
}

.nav-arrow {
  display: none;
  font-size: 28px;
  color: var(--text-gray);
  padding: 0 8px;
}

.dots {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 5px;
  margin-top: 22px;
}

.dot {
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background-color: #1A1A1A;
}

.dot.active {
  width: 12px;
  height: 3px;
  border-radius: 2px;
}

@media (max-width: 768px) {
  .see-all, .dots {
    display: none;
  }
  .destinations__grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 16px;
  }
  .dest-card__img-wrap {
    width: 135px;
    height: 135px;
  }
  .nav-arrow {
    display: block;
  }
}
</style>
