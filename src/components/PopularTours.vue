<template>
  <section class="tours">
    <div class="container">
      <div class="section-header">
        <h2 class="section-title">{{ t.findTours }}</h2>
        <a href="#" class="see-all see-all--desktop">{{ t.seeAll }}</a>
      </div>

      <div class="tours__grid">
        <article v-for="tour in tours" :key="tour.title" class="tour-card">
          <div class="tour-card__img">
            <img :src="tour.image" :alt="tour.title" />
          </div>
          <div class="tour-card__body">
            <div class="tour-card__location">{{ tour.location }}</div>
            <div class="tour-card__bottom">
              <p class="tour-card__desc">
                {{ currentLang === 'ENG' ? tour.descEn : tour.descRu }}
              </p>
              <div class="tour-card__rating">
                <span>{{ tour.rating }}</span>
                <span class="star">★</span>
              </div>
            </div>
          </div>
        </article>
      </div>

      <div class="tours__mobile-more">
        <a href="#">{{ t.seeAll }}</a>
      </div>
    </div>
  </section>
</template>

<script setup>
defineProps({
  t: Object,
  currentLang: String
})

const tours = [
  {
    location: 'France, Paris',
    descRu: 'DisneyLand - экскурсия, питание, отель.',
    descEn: 'DisneyLand - excursion, food, hotel.',
    rating: '4.7',
    image: 'images/tour-disney.jpg'
  },
  {
    location: 'Italy, Roma',
    descRu: 'Coliseum - экскурсия, питание, отель.',
    descEn: 'Coliseum - excursion, food, hotel.',
    rating: '4.2',
    image: 'images/tour-rome.jpg'
  },
  {
    location: 'Indonesia, Bali',
    descRu: 'Tanakh-Lot - экскурсия, питание, отель.',
    descEn: 'Tanakh-Lot - excursion, food, hotel.',
    rating: '5.0',
    image: 'images/tour-bali.jpg'
  },
  {
    location: 'Russia, Irkutsk',
    descRu: 'Olkhon - экскурсия, питание, отель.',
    descEn: 'Olkhon - excursion, food, hotel.',
    rating: '4.0',
    image: 'images/tour-baikal.jpg'
  },
  {
    location: 'China',
    descRu: 'The Great Wall of China - экскурсия, питание, отель.',
    descEn: 'The Great Wall of China - excursion, food, hotel.',
    rating: '4.1',
    image: 'images/tour-china.jpg'
  },
  {
    location: 'UAE, Dubai',
    descRu: 'Burj Khalifa - экскурсия, питание, отель.',
    descEn: 'Burj Khalifa - excursion, food, hotel.',
    rating: '4.8',
    image: 'images/tour-dubai.jpg'
  }
]

</script>

<style scoped>
.tours {
  padding: 24px 0 40px;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
}

.section-title {
  font-size: 22px;
  font-weight: 700;
}

.see-all {
  font-size: 13px;
  color: var(--text-dark);
  text-decoration: none;
  font-weight: 500;
}

.tours__grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 28px;
}

.tour-card {
  border: 1px solid #D1D5DB;
  border-radius: 14px;
  padding: 14px;
  background: var(--white);
  transition: box-shadow 0.2s, transform 0.2s;
  cursor: pointer;
}

.tour-card:hover {
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.08);
  transform: translateY(-2px);
}

.tour-card__img {
  width: 100%;
  height: 200px;
  border-radius: 10px;
  overflow: hidden;
  margin-bottom: 12px;
}

.tour-card__img img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.tour-card__location {
  font-size: 12px;
  color: var(--text-gray);
  margin-bottom: 4px;
}

.tour-card__bottom {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 10px;
}

.tour-card__desc {
  font-size: 13px;
  font-weight: 600;
  color: var(--text-dark);
  line-height: 1.35;
}

.tour-card__rating {
  display: flex;
  align-items: center;
  gap: 3px;
  font-size: 13px;
  font-weight: 700;
  white-space: nowrap;
}

.star {
  color: #FBBF24;
  font-size: 15px;
}

.tours__mobile-more {
  display: none;
  text-align: right;
  margin-top: 12px;
}

.tours__mobile-more a {
  font-size: 12px;
  color: var(--text-dark);
  text-decoration: none;
  font-weight: 500;
}

@media (max-width: 900px) {
  .tours__grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 14px;
  }
}

@media (max-width: 600px) {
  .see-all--desktop {
    display: none;
  }
  .tours__mobile-more {
    display: block;
  }
  .tour-card {
    padding: 8px;
  }
  .tour-card__img {
    height: 120px;
  }
  .tour-card__desc {
    font-size: 11px;
  }
}
</style>
