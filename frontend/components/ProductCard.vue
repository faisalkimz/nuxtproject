<template>
  <div class="product-card">
    <div class="product-image-wrapper">
      <img
        :src="imageSrc"
        :alt="product.title"
        class="product-image"
        @error="handleImageError"
      />


      <div v-if="product.discountPercentage" class="discount-badge">
        -{{ Math.round(product.discountPercentage) }}%
      </div>


      <button @click.stop="addToCart" class="add-btn" title="Add to Cart">
        <div class="btn-icon-inner">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M12 5v14M5 12h14" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </div>
      </button>

      <NuxtLink :to="`/products/${product.id}`" class="absolute inset-0 z-0"></NuxtLink>
    </div>

    <div class="product-info">
      <span class="product-category">{{ product.category }}</span>
      <h3 class="product-title">
        <NuxtLink :to="`/products/${product.id}`">{{ product.title }}</NuxtLink>
      </h3>

      <div class="product-rating">
        <span class="stars">★★★★★</span>
        <span class="rating-val">{{ product.rating }}</span>
      </div>


      <div class="product-price">
        <span class="current-price">{{ format(product.price) }}</span>
        <span v-if="product.discountPercentage" class="original-price">
          {{ format(product.price / (1 - product.discountPercentage / 100)) }}
        </span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useCartStore } from '~/stores/cart'
import { useCurrency } from '~/composables/useCurrency'

const props = defineProps({
  product: {
    type: Object,
    required: true
  }
})

const cartStore = useCartStore()
const { format } = useCurrency()

const imageSrc = ref(props.product.thumbnail || props.product.image || 'https://placehold.co/400x400?text=Faisal+Kimz')

const handleImageError = () => {
  imageSrc.value = 'https://placehold.co/400x400?text=No+Image'
}

const addToCart = () => {
  cartStore.addItem(props.product)
  cartStore.openCart()
}
</script>

<style scoped>
.product-card {
  background: white;
  border-radius: var(--radius-lg);
  overflow: hidden;
  border: 1px solid rgba(0,0,0,0.05);
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  position: relative;
  display: flex;
  flex-direction: column;
  height: 100%;
}

.product-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 20px 40px -4px rgba(0,0,0,0.1);
  border-color: rgba(79, 70, 229, 0.1);
}

.product-image-wrapper {
  position: relative;
  padding-top: 100%;
  background: #F8FAFC;
  overflow: hidden;
}

.product-image {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: contain;
  padding: 20px;
  transition: transform 0.6s cubic-bezier(0.4, 0, 0.2, 1);
}

.product-card:hover .product-image {
  transform: scale(1.08);
}

.discount-badge {
  position: absolute;
  top: 12px;
  left: 12px;
  background: var(--color-secondary);
  color: white;
  padding: 4px 10px;
  border-radius: 99px;
  font-size: 0.75rem;
  font-weight: 700;
  z-index: 2;
}

.add-btn {
  position: absolute;
  bottom: 20px;
  right: 20px;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: var(--text-primary);
  color: white;
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  transform: translateY(10px);
  opacity: 0;
  box-shadow: 0 4px 12px rgba(0,0,0,0.2);
  z-index: 10;
}

.product-card:hover .add-btn {
  transform: translateY(0);
  opacity: 1;
}

.add-btn:hover {
  background: var(--accent-color);
  transform: scale(1.1);
}

.btn-icon-inner {
  transition: transform 0.3s;
}

.add-btn:active .btn-icon-inner {
  transform: scale(0.9);
}

.product-info {
  padding: 20px;
  flex: 1;
  display: flex;
  flex-direction: column;
}

.product-category {
  font-size: 0.75rem;
  color: var(--text-secondary);
  text-transform: uppercase;
  letter-spacing: 0.05em;
  margin-bottom: 8px;
}

.product-title {
  margin-bottom: 8px;
}

.product-title a {
  font-size: 1rem;
  font-weight: 600;
  color: var(--text-primary);
  line-height: 1.4;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  height: 2.8em;
  text-decoration: none;
  transition: color 0.2s;
}

.product-card:hover .product-title a {
  color: var(--accent-color);
}

.product-rating {
  display: flex;
  align-items: center;
  gap: 4px;
  margin-bottom: 16px;
  font-size: 0.85rem;
  color: #FBBF24;
}

.rating-val { color: var(--text-secondary); margin-left: 4px; }

.product-price {
  margin-top: auto;
  display: flex;
  align-items: baseline;
  gap: 8px;
}

.current-price {
  font-size: 1.25rem;
  font-weight: 700;
  color: var(--text-primary);
}

.original-price {
  font-size: 0.9rem;
  text-decoration: line-through;
  color: var(--text-secondary);
}

.absolute.inset-0 {
  position: absolute;
  top: 0; left: 0; width: 100%; height: 100%;
}
</style>
