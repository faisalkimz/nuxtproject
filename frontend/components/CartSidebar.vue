<template>
  <Transition name="slide">
    <div v-if="cartStore.isOpen" class="cart-sidebar-overlay" @click="cartStore.closeCart()">
      <div class="cart-sidebar" @click.stop>

        <div class="cart-header">
          <h3>Shopping Cart</h3>
          <button @click="cartStore.closeCart()" class="close-btn">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
            </svg>
          </button>
        </div>


        <div class="cart-items">
          <div v-if="cartStore.items.length === 0" class="empty-cart">
            <svg width="64" height="64" viewBox="0 0 24 24" fill="none">
              <path d="M9 2L7 6M17 2l2 4M3 6h18M5 6l2 14h10l2-14" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
            </svg>
            <p>Your cart is empty</p>
            <button @click="cartStore.closeCart()" class="btn btn-primary">
              Continue Shopping
            </button>
          </div>

          <div v-else>
            <div v-for="item in cartStore.items" :key="item.id" class="cart-item">
              <img :src="item.image" :alt="item.title" class="item-image" />
              <div class="item-details">
                <h4 class="item-title">{{ item.title }}</h4>
                <p class="item-price">{{ format(item.price) }}</p>

                <div class="item-quantity">
                  <button @click="cartStore.updateQuantity(item.id, item.quantity - 1)" class="qty-btn">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                      <path d="M5 12h14" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                    </svg>
                  </button>
                  <span class="qty-value">{{ item.quantity }}</span>
                  <button @click="cartStore.updateQuantity(item.id, item.quantity + 1)" class="qty-btn">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                      <path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                    </svg>
                  </button>
                </div>
              </div>

              <button @click="cartStore.removeItem(item.id)" class="remove-btn">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path d="M3 6h18M8 6V4a2 2 0 012-2h4a2 2 0 012 2v2M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                </svg>
              </button>
            </div>
          </div>
        </div>


        <div v-if="cartStore.items.length > 0" class="cart-summary">
          <div class="summary-row">
            <span>Subtotal</span>
            <span>{{ format(cartStore.subtotal) }}</span>
          </div>
          <div class="summary-row">
            <span>Tax (10%)</span>
            <span>{{ format(cartStore.tax) }}</span>
          </div>
          <div class="summary-row total">
            <span>Total</span>
            <span>{{ format(cartStore.total) }}</span>
          </div>

          <NuxtLink to="/checkout" @click="cartStore.closeCart()" class="btn btn-primary btn-lg">
            Proceed to Checkout
          </NuxtLink>
        </div>
      </div>
    </div>
  </Transition>
</template>

<script setup>
import { useCartStore } from '~/stores/cart'

const cartStore = useCartStore()
const { format } = useCurrency()
</script>

<style scoped>
.cart-sidebar-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  z-index: var(--z-modal);
  display: flex;
  justify-content: flex-end;
}

.cart-sidebar {
  width: 100%;
  max-width: 450px;
  background: var(--color-white);
  height: 100vh;
  display: flex;
  flex-direction: column;
  box-shadow: var(--shadow-2xl);
}

.cart-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: var(--space-6);
  border-bottom: 1px solid var(--color-gray-lightest);
}

.cart-header h3 {
  font-size: var(--text-2xl);
  margin: 0;
}

.close-btn {
  background: transparent;
  border: none;
  color: var(--color-gray);
  cursor: pointer;
  padding: var(--space-2);
  border-radius: var(--radius-lg);
  transition: all var(--transition-fast);
}

.close-btn:hover {
  background: var(--color-gray-lightest);
  color: var(--color-dark);
}

.cart-items {
  flex: 1;
  overflow-y: auto;
  padding: var(--space-6);
}

.empty-cart {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100%;
  gap: var(--space-4);
  color: var(--color-gray);
}

.empty-cart svg {
  color: var(--color-gray-light);
}

.cart-item {
  display: flex;
  gap: var(--space-4);
  padding: var(--space-4);
  background: var(--color-background);
  border-radius: var(--radius-lg);
  margin-bottom: var(--space-4);
  position: relative;
}

.item-image {
  width: 80px;
  height: 80px;
  object-fit: cover;
  border-radius: var(--radius-md);
}

.item-details {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}

.item-title {
  font-size: var(--text-base);
  font-weight: 600;
  margin: 0;
  color: var(--color-dark);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.item-price {
  font-size: var(--text-lg);
  font-weight: 700;
  color: var(--color-primary);
  margin: 0;
}

.item-quantity {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  margin-top: auto;
}

.qty-btn {
  width: 28px;
  height: 28px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--color-white);
  border: 1px solid var(--color-gray-lighter);
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: all var(--transition-fast);
}

.qty-btn:hover {
  border-color: var(--color-primary);
  color: var(--color-primary);
}

.qty-value {
  min-width: 30px;
  text-align: center;
  font-weight: 600;
}

.remove-btn {
  position: absolute;
  top: var(--space-2);
  right: var(--space-2);
  background: transparent;
  border: none;
  color: var(--color-gray-light);
  cursor: pointer;
  padding: var(--space-1);
  border-radius: var(--radius-md);
  transition: all var(--transition-fast);
}

.remove-btn:hover {
  color: var(--color-error);
  background: rgba(239, 68, 68, 0.1);
}

.cart-summary {
  padding: var(--space-6);
  border-top: 1px solid var(--color-gray-lightest);
  background: var(--color-background);
}

.summary-row {
  display: flex;
  justify-content: space-between;
  margin-bottom: var(--space-3);
  color: var(--color-gray);
}

.summary-row.total {
  font-size: var(--text-xl);
  font-weight: 700;
  color: var(--color-dark);
  padding-top: var(--space-3);
  border-top: 2px solid var(--color-gray-lighter);
  margin-top: var(--space-3);
}

.cart-summary .btn {
  width: 100%;
  margin-top: var(--space-4);
}


.slide-enter-active,
.slide-leave-active {
  transition: opacity var(--transition-base);
}

.slide-enter-active .cart-sidebar,
.slide-leave-active .cart-sidebar {
  transition: transform var(--transition-base);
}

.slide-enter-from,
.slide-leave-to {
  opacity: 0;
}

.slide-enter-from .cart-sidebar,
.slide-leave-to .cart-sidebar {
  transform: translateX(100%);
}

@media (max-width: 480px) {
  .cart-sidebar {
    max-width: 100%;
  }
}
</style>
