<template>
  <div class="listing-wrapper container">
    <div class="listing-header">
      <div>
        <h1>Shop Collection</h1>
        <p class="text-secondary">{{ filteredProducts.length }} products found</p>
      </div>

      <div class="controls flex gap-4">

        <div class="view-toggle">
          <button
            @click="viewMode = 'grid'"
            class="view-btn"
            :class="{ active: viewMode === 'grid' }"
            title="Grid View"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <rect x="3" y="3" width="7" height="7"></rect>
              <rect x="14" y="3" width="7" height="7"></rect>
              <rect x="14" y="14" width="7" height="7"></rect>
              <rect x="3" y="14" width="7" height="7"></rect>
            </svg>
          </button>
          <button
            @click="viewMode = 'list'"
            class="view-btn"
            :class="{ active: viewMode === 'list' }"
            title="List View"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <line x1="8" y1="6" x2="21" y2="6"></line>
              <line x1="8" y1="12" x2="21" y2="12"></line>
              <line x1="8" y1="18" x2="21" y2="18"></line>
              <line x1="3" y1="6" x2="3.01" y2="6"></line>
              <line x1="3" y1="12" x2="3.01" y2="12"></line>
              <line x1="3" y1="18" x2="3.01" y2="18"></line>
            </svg>
          </button>
        </div>

        <select v-model="sortBy" class="sort-select">
          <option value="default">Sort by: Featured</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
          <option value="rating">Highest Rated</option>
        </select>
      </div>
    </div>

    <div class="listing-layout">

      <aside class="filters-sidebar">
        <div class="filter-card">
          <h3>Categories</h3>
          <ul class="filter-list">
            <li
              :class="{ active: !selectedCategory }"
              @click="selectedCategory = null"
            >
              All Products
            </li>
            <li
              v-for="cat in productStore.categories"
              :key="cat.slug || cat"
              :class="{ active: selectedCategory === (cat.slug || cat) }"
              @click="selectedCategory = (cat.slug || cat)"
            >
              {{ typeof cat === 'string' ? cat : cat.name }}
            </li>
          </ul>
        </div>

        <div class="filter-card mt-6">
          <h3>Max Price: {{ format(maxPrice) }}</h3>
          <input
            type="range"
            v-model="maxPrice"
            min="0"
            max="3000"
            step="10"
            class="range-slider"
          />
        </div>
      </aside>


      <main class="products-main">
        <div v-if="productStore.loading" class="grid-layout">
          <div v-for="i in 6" :key="i" class="skeleton h-400"></div>
        </div>

        <div v-else-if="filteredProducts.length === 0" class="empty-state">
           <div class="card p-20 text-center">
             <h3>No matches found</h3>
             <p>Try adjusting your filters.</p>
             <button @click="resetFilters" class="btn btn-primary mt-4">Clear Filters</button>
           </div>
        </div>

        <div
           v-else
           class="grid-layout transition-all"
           :class="viewMode === 'grid' ? 'grid-cols-3' : 'grid-cols-1 list-view'"
        >
          <ProductCard
            v-for="product in filteredProducts"
            :key="product.id"
            :product="product"
            :class="{ 'list-item': viewMode === 'list' }"
          />
        </div>
      </main>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useProductStore } from '~/stores/products'
import { useCurrency } from '~/composables/useCurrency'

const route = useRoute()
const productStore = useProductStore()
const { format } = useCurrency()

const sortBy = ref('default')
const selectedCategory = ref(route.query.category || null)
const maxPrice = ref(3000)
const viewMode = ref('grid')

useHead({
  title: 'Shop - Faisal Kimz Collection'
})

onMounted(async () => {
  if (productStore.products.length === 0) await productStore.fetchProducts()
  if (productStore.categories.length === 0) await productStore.fetchCategories()

  if (route.query.category) {
    selectedCategory.value = route.query.category
  }
})

const resetFilters = () => {
  selectedCategory.value = null
  maxPrice.value = 3000
  sortBy.value = 'default'
}

const filteredProducts = computed(() => {
  let items = [...productStore.products]


  if (selectedCategory.value) {
    items = items.filter(p => p.category === selectedCategory.value || (p.category.slug === selectedCategory.value))
  }


  items = items.filter(p => p.price <= maxPrice.value)


  if (sortBy.value === 'price-asc') {
    items.sort((a, b) => a.price - b.price)
  } else if (sortBy.value === 'price-desc') {
    items.sort((a, b) => b.price - a.price)
  } else if (sortBy.value === 'rating') {
    items.sort((a, b) => b.rating - a.rating)
  }

  return items
})
</script>

<style scoped>
.listing-wrapper { padding: 40px 24px; }
.listing-header {
  display: flex; justify-content: space-between; align-items: flex-end; margin-bottom: 40px;
}

.controls { display: flex; gap: 16px; align-items: center; }


.view-toggle {
  display: flex;
  background: white;
  border: 1px solid var(--border-color);
  border-radius: var(--radius-full);
  padding: 4px;
  gap: 4px;
}

.view-btn {
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  border: none;
  background: transparent;
  color: var(--text-secondary);
  cursor: pointer;
  transition: all 0.2s;
}

.view-btn.active {
  background: var(--bg-color);
  color: var(--accent-color);
}

.sort-select {
  padding: 12px 20px;
  border-radius: var(--radius-full);
  border: 1px solid var(--border-color);
  background: white;
  font-family: var(--font-main);
  cursor: pointer;
  min-width: 200px;
}

.listing-layout {
  display: grid;
  grid-template-columns: 280px 1fr;
  gap: 40px;
}

.filter-card {
  background: var(--surface-color);
  padding: 24px;
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-sm);
  border: 1px solid white;
}

.filter-card h3 { font-size: 1.1rem; margin-bottom: 16px; }

.filter-list { list-style: none; }
.filter-list li {
  padding: 8px 12px;
  border-radius: 8px;
  cursor: pointer;
  color: var(--text-secondary);
  transition: all 0.2s;
  margin-bottom: 4px;
}
.filter-list li:hover { background: var(--bg-color); color: var(--text-primary); }
.filter-list li.active { background: var(--text-primary); color: white; }

.range-slider { width: 100%; accent-color: var(--accent-color); }

.grid-layout {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
}

.list-view {
  grid-template-columns: 1fr;
}


:deep(.list-item) {
  display: flex;
  flex-direction: row;
  align-items: center;
  height: auto;
  max-height: 250px;
}

:deep(.list-item .product-image-wrapper) {
  width: 250px;
  height: 250px;
  flex-shrink: 0;
}

:deep(.list-item .product-info) {
  flex: 1;
  padding: 24px 32px;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

:deep(.list-item .product-title) {
  font-size: 1.5rem;
  margin-bottom: 8px;
}

:deep(.list-item .add-btn) {
  position: static;
  width: auto;
  align-self: flex-start;
  margin-top: 16px;
  opacity: 1;
  transform: none;
}

.h-400 { height: 400px; }
.p-20 { padding: 80px; }
.mt-6 { margin-top: 24px; }
.mt-4 { margin-top: 16px; }

@media (max-width: 1024px) {
  .listing-layout { grid-template-columns: 1fr; }
  .grid-layout { grid-template-columns: repeat(2, 1fr); }
  .filters-sidebar { display: none; }
}
</style>
