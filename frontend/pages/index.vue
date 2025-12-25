<template>
  <div class="home-wrapper">

    <section class="hero-section">
      <div class="container hero-grid">
        <div class="hero-content">
          <div class="badge-pill">New Collection 2025</div>
          <h1 class="hero-title">
            Redefining <span class="text-accent">Luxury</span> <br>
            For The Modern Era
          </h1>
          <p class="hero-desc">
            Experience the ultimate synthesis of design and functionality.
            Curated pieces for those who seek perfection in every detail.
          </p>
          <div class="hero-actions">
            <NuxtLink to="/products" class="btn btn-primary btn-lg">
              Explore Collection
            </NuxtLink>
            <NuxtLink to="/stores" class="btn btn-outline btn-lg">
              Find a Store
            </NuxtLink>
          </div>

          <div class="hero-stats">
            <div class="stat">
              <span class="stat-val">24k+</span>
              <span class="stat-label">Premium Products</span>
            </div>
            <div class="stat border-l">
              <span class="stat-val">98%</span>
              <span class="stat-label">Customer Satisfaction</span>
            </div>
          </div>
        </div>

        <div class="hero-visual">
          <div class="visual-card">
            <template v-for="(slide, index) in slides" :key="index">
              <img
                :src="slide.img"
                :alt="slide.title"
                class="hero-img absolute"
                :class="{ active: currentSlide === index }"
              />
              <div
                class="floating-card glass"
                :class="{ active: currentSlide === index }"
              >
                <span>★ {{ slide.tag }}</span>
                <strong>{{ slide.title }}</strong>
              </div>
            </template>


            <div class="slide-indicators">
              <span
                v-for="(slide, index) in slides"
                :key="index"
                class="dot"
                :class="{ active: currentSlide === index }"
                @click="currentSlide = index"
              ></span>
            </div>
          </div>
        </div>
      </div>
    </section>


    <section class="categories-section">
      <div class="container">
        <div class="section-header">
           <h2>Curated Categories</h2>
           <NuxtLink to="/products" class="link-arrow">View All</NuxtLink>
        </div>

        <div class="grid grid-cols-4">
          <NuxtLink
            v-for="cat in displayCategories"
            :key="cat.slug"
            :to="`/products?category=${cat.slug}`"
            class="cat-card"
          >
            <div class="cat-icon" v-html="cat.icon"></div>
            <span class="cat-name">{{ cat.name }}</span>
          </NuxtLink>
        </div>
      </div>
    </section>


    <section class="featured-section">
      <div class="container">
        <div class="section-header">
          <h2>Trending Now</h2>
          <p>Hand-picked essentials just for you.</p>
        </div>

        <div v-if="productStore.loading" class="grid grid-cols-4">
          <div v-for="i in 4" :key="i" class="skeleton h-400"></div>
        </div>

        <div v-else class="grid grid-cols-4">
          <ProductCard
            v-for="product in productStore.featuredProducts.slice(0, 4)"
            :key="product.id"
            :product="product"
          />
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { onMounted, computed } from 'vue'
import { useProductStore } from '~/stores/products'

useHead({
  title: 'LuxeCart - Premium Shopping'
})

const productStore = useProductStore()

const currentSlide = ref(0)
const slides = [
  { img: 'https://cdn.dummyjson.com/products/images/furniture/Knoll%20Saarinen%20Executive%20Conference%20Chair/thumbnail.png', title: 'Executive Series', tag: 'Top Rated' },
  { img: 'https://cdn.dummyjson.com/products/images/womens-bags/Blue%20Women\'s%20Handbag/thumbnail.png', title: 'Summer Collection', tag: 'New Arrival' },
  { img: 'https://cdn.dummyjson.com/products/images/sunglasses/Green%20and%20Black%20Glasses/thumbnail.png', title: 'Urban Style', tag: 'Trending' }
]

const displayCategories = computed(() => {
  const icons = {
    'beauty': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>',
    'fragrances': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
    'furniture': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M19 22H5a3 3 0 01-3-3V5a3 3 0 013-3h14a3 3 0 013 3v14a3 3 0 01-3 3z"/><path d="M3 9h18"/></svg>',
    'groceries': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"/></svg>',
    'laptops': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="2" y1="20" x2="22" y2="20"/></svg>',
    'smartphones': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="5" y="2" width="14" height="20" rx="2" ry="2"/><line x1="12" y1="18" x2="12" y2="18"/></svg>',
    'sunglasses': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="6" cy="12" r="3"/><circle cx="18" cy="12" r="3"/><path d="M9 12h6"/></svg>',
    'womens-bags': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"/></svg>'
  }
  return productStore.categories.slice(0, 8).map(cat => ({
    slug: cat.slug || cat,
    name: (cat.name || cat).split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' '),
    icon: icons[cat.slug || cat] || '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/></svg>'
  }))
})

onMounted(async () => {

  setInterval(() => {
    currentSlide.value = (currentSlide.value + 1) % slides.length
  }, 5000)

  if (productStore.products.length === 0) await productStore.fetchProducts()
  if (productStore.categories.length === 0) await productStore.fetchCategories()
})
</script>

<style scoped>
.home-wrapper {
  padding-bottom: 100px;
}

.hero-section {
  padding: 80px 0;
  background: radial-gradient(circle at 10% 20%, rgba(79, 70, 229, 0.05) 0%, transparent 40%);
}

.hero-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  align-items: center;
  gap: 60px;
}

.badge-pill {
  display: inline-block;
  padding: 8px 16px;
  background: #E0E7FF;
  color: var(--accent-color);
  border-radius: 99px;
  font-weight: 600;
  font-size: 0.9rem;
  margin-bottom: 24px;
}

.hero-title {
  font-size: 4rem;
  margin-bottom: 24px;
  color: #111;
}

.text-accent {
  color: var(--accent-color);
}

.hero-desc {
  font-size: 1.25rem;
  color: var(--text-secondary);
  margin-bottom: 40px;
  max-width: 500px;
}

.hero-actions {
  display: flex;
  gap: 16px;
  margin-bottom: 60px;
}

.hero-stats {
  display: flex;
  gap: 40px;
}

.stat {
  display: flex;
  flex-direction: column;
}

.stat.border-l {
  padding-left: 40px;
  border-left: 1px solid var(--border-color);
}

.stat-val {
  font-size: 2rem;
  font-weight: 800;
  color: var(--text-primary);
}

.stat-label {
  color: var(--text-secondary);
  font-size: 0.9rem;
}


.visual-card {
  position: relative;
  background: #Eef2ff;
  border-radius: 40px;
  padding: 40px;
  display: flex;
  justify-content: center;
  align-items: center;
  height: 500px;
  overflow: hidden;
}

.hero-img {
  width: 90%;
  filter: drop-shadow(0 20px 40px rgba(0,0,0,0.1));
  transition: all 0.8s cubic-bezier(0.4, 0, 0.2, 1);
  position: absolute;
  opacity: 0;
  transform: translateX(100px);
}

.hero-img.active {
  opacity: 1;
  transform: translateX(0) rotate(-2deg);
}


.floating-card {
  position: absolute;
  bottom: 40px;
  left: -20px;
  background: white;
  padding: 20px;
  border-radius: 20px;
  box-shadow: 0 20px 40px rgba(0,0,0,0.1);
  display: flex;
  flex-direction: column;
  transition: all 0.5s ease;
  opacity: 0;
  transform: translateY(20px);
  z-index: 10;
}

.floating-card.active {
  opacity: 1;
  transform: translateY(0);
}

.slide-indicators {
  position: absolute;
  bottom: 30px;
  display: flex;
  gap: 8px;
  z-index: 20;
}

.dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: rgba(0,0,0,0.2);
  cursor: pointer;
  transition: all 0.3s;
}

.dot.active {
  background: var(--accent-color);
  width: 24px;
  border-radius: 99px;
}


.categories-section {
  padding: 80px 0;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  margin-bottom: 40px;
}

.cat-card {
  background: var(--surface-color);
  padding: 30px;
  border-radius: var(--radius-lg);
  text-align: center;
  transition: all 0.3s ease;
  border: 1px solid white;
  box-shadow: var(--shadow-sm);
}

.cat-card:hover {
  transform: translateY(-5px);
  box-shadow: var(--shadow-card);
}

.cat-icon { width: 64px; height: 64px; margin: 0 auto 16px; color: var(--accent-color); }
.cat-icon svg { width: 100%; height: 100%; }
.cat-name { font-weight: 600; color: var(--text-primary); }

.featured-section { padding: 40px 0; }
.h-400 { height: 400px; }

@media (max-width: 1024px) {
  .hero-grid { grid-template-columns: 1fr; }
  .visual-card { height: 300px; margin-top: 40px; }
}
</style>
