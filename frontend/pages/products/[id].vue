<template>
  <div class="product-page">
    <div v-if="pending" class="container loading">
      <div class="skeleton h-500 w-full mb-8"></div>
    </div>

    <div v-else-if="product" class="container">

      <div class="product-top grid grid-cols-2">

        <div class="gallery-wrapper">
          <div class="main-image card">
            <img :src="imageSrc" :alt="product.title" @error="handleImageError" />
            <span v-if="product.discountPercentage" class="discount-badge">
              -{{ Math.round(product.discountPercentage) }}%
            </span>
          </div>
          <div class="thumbnails">
             <div
               v-for="img in product.images"
               :key="img"
               class="thumb card"
               :class="{ active: (activeImage || product.thumbnail) === img }"
               @click="activeImage = img"
             >
               <img :src="img" />
             </div>
          </div>
        </div>


        <div class="info-wrapper">
          <div class="breadcrumbs">
            <NuxtLink to="/">Home</NuxtLink> / <NuxtLink to="/products">Products</NuxtLink> / {{ product.category }}
          </div>

          <h1 class="product-title">{{ product.title }}</h1>

          <div class="rating-row">
            <span class="stars">★★★★★</span>
            <span class="rating-text">{{ product.rating }} Rating ({{ product.reviews?.length || 120 }} Reviews)</span>
          </div>

          <div class="price-block">
            <span class="current-price">{{ format(product.price) }}</span>
            <span v-if="product.discountPercentage" class="original-price">
              {{ format(product.price / (1 - product.discountPercentage/100)) }}
            </span>
          </div>

          <p class="description">{{ product.description }}</p>

          <div class="actions">
            <button @click="addToCart" class="btn btn-primary btn-block">
              Add to Cart - {{ format(product.price) }}
            </button>
            <button class="btn btn-outline btn-icon">♡</button>
          </div>

          <div class="meta-info card">
             <div class="meta-row"><span>Brand</span> <strong>{{ product.brand || 'LuxeCart' }}</strong></div>
             <div class="meta-row"><span>SKU</span> <strong>{{ product.sku }}</strong></div>
             <div class="meta-row"><span>Stock</span> <strong :class="{'text-red': product.stock < 10}">{{ product.stock }} Items Left</strong></div>
          </div>
        </div>
      </div>


      <div class="reviews-section mt-12">
        <h3>Customer Reviews</h3>
        <div class="grid grid-cols-2 mt-4">
          <div v-for="(review, idx) in (product.reviews || mockReviews)" :key="idx" class="review-card card">
            <div class="review-header">
              <strong>{{ review.reviewerName || 'Verified User' }}</strong>
              <span class="text-secondary text-sm">{{ new Date(review.date || Date.now()).toLocaleDateString() }}</span>
            </div>
            <div class="stars text-accent">★★★★★ <span class="text-xs text-secondary">({{ review.rating }}/5)</span></div>
            <p class="review-text">"{{ review.comment || 'Amazing product! Highly recommended.' }}"</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'
import { useCartStore } from '~/stores/cart'

const { format } = useCurrency()
const route = useRoute()
const cartStore = useCartStore()
const activeImage = ref(null)

const { data: product, pending } = await useFetch(() => `/api/products/${route.params.id}`, {
  baseURL: 'http://localhost:5000',
  transform: (res) => res.success ? res.data : null
})


const imageSrc = computed(() => {
  if (activeImage.value) return activeImage.value
  if (!product.value) return 'https://placehold.co/800x800?text=Loading...'

  return product.value.thumbnail || (product.value.images && product.value.images[0]) || 'https://placehold.co/800x800?text=Faisal+Kimz'
})

const handleImageError = (e) => {
  e.target.src = 'https://placehold.co/800x800?text=Image+Not+Found'
}

const addToCart = () => {
  if (product.value) {
    cartStore.addItem(product.value)
    cartStore.openCart()
  }
}

const mockReviews = [
  { rating: 5, comment: "Absolutely stunning quality. Exceeded my expectations!", date: "2024-02-15" },
  { rating: 4, comment: "Great design, fast shipping.", date: "2024-02-10" }
]

useHead({
  title: computed(() => product.value ? product.value.title : 'Loading...')
})
</script>

<style scoped>
.product-page { padding: 40px 0; }
.product-top { gap: 60px; }

.main-image {
  background: white;
  padding: 20px;
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  aspect-ratio: 1;
}

.main-image img { max-height: 400px; object-fit: contain; }

.discount-badge {
  position: absolute;
  top: 20px; left: 20px;
  background: var(--accent-color);
  color: white;
  padding: 4px 12px;
  border-radius: 99px;
  font-weight: 700;
}

.thumbnails {
  display: flex; margin-top: 20px; gap: 16px; overflow-x: auto;
}

.thumb {
  width: 80px; height: 80px; padding: 4px; cursor: pointer; border: 2px solid transparent;
}

.thumb.active { border-color: var(--accent-color); }
.thumb img { width: 100%; height: 100%; object-fit: cover; border-radius: 12px; }


.info-wrapper { display: flex; flex-direction: column; gap: 20px; }
.breadcrumbs { color: var(--text-secondary); font-size: 0.9rem; margin-bottom: 10px; }
.breadcrumbs a:hover { color: var(--accent-color); }

.product-title { font-size: 2.5rem; }

.price-block { display: flex; align-items: baseline; gap: 16px; margin-top: 10px; }
.current-price { font-size: 2rem; font-weight: 800; color: var(--text-primary); }
.original-price { text-decoration: line-through; color: var(--text-secondary); }

.actions { display: flex; gap: 16px; margin-top: 20px; }
.btn-block { flex: 1; padding: 18px; font-size: 1.1rem; }
.btn-icon { width: 50px; font-size: 1.5rem; padding: 0; }

.meta-info { padding: 20px; margin-top: 30px; background: #F8FAFC; border: none; }
.meta-row { display: flex; justify-content: space-between; margin-bottom: 8px; border-bottom: 1px solid #e2e8f0; padding-bottom: 8px; }
.meta-row:last-child { border: none; margin: 0; padding: 0; }


.reviews-section h3 { margin-bottom: 24px; }
.review-card { padding: 24px; background: white; }
.review-header { display: flex; justify-content: space-between; margin-bottom: 8px; }
.review-text { color: var(--text-secondary); font-style: italic; }

@media (max-width: 1024px) {
  .product-top { grid-template-columns: 1fr; }
}
</style>
