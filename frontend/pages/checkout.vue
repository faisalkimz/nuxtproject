<template>
  <div class="checkout-container">
    <div class="container grid-layout">
      <div class="form-column">
        <h1 class="page-title">CHECKOUT<span class="text-accent">_FLOW</span></h1>
        
        <form @submit.prevent="submitOrder" class="checkout-form">
          <div class="form-section">
            <h3 class="section-title">01 CONTACT INFO</h3>
            <div class="form-group">
              <label>EMAIL ADDRESS</label>
              <input type="email" v-model="form.email" class="input-field" placeholder="customer@faisalkimz.com" required />
            </div>
          </div>

          <div class="form-section">
            <h3 class="section-title">02 SHIPPING</h3>
            <div class="row-2">
              <div class="form-group">
                <label>FIRST NAME</label>
                <input v-model="form.firstName" class="input-field" required />
              </div>
              <div class="form-group">
                <label>LAST NAME</label>
                <input v-model="form.lastName" class="input-field" required />
              </div>
            </div>
            <div class="form-group">
              <label>ADDRESS</label>
              <input v-model="form.address" class="input-field" placeholder="Gulu Town, Plot 42" required />
            </div>
            <div class="row-3">
              <div class="form-group">
                <label>CITY</label>
                <input v-model="form.city" class="input-field" required />
              </div>
              <div class="form-group">
                <label>ZIP</label>
                <input v-model="form.zip" class="input-field" required />
              </div>
            </div>
          </div>

          <div class="form-section">
            <h3 class="section-title">03 PAYMENT</h3>
            <div class="payment-tabs">
              <button type="button" class="tab active">MOBILE MONEY</button>
              <button type="button" class="tab">CARD</button>
            </div>
            <div class="form-group">
              <label>PHONE NUMBER (MTN/AIRTEL)</label>
              <input class="input-field" placeholder="+256 ..." />
            </div>
          </div>

          <button type="submit" class="btn btn-primary submit-btn">
            PAY {{ format(cartStore.total) }} [SECURE]
          </button>
        </form>
      </div>

      <div class="summary-column">
        <div class="summary-box">
          <h3>YOUR ORDER</h3>
          <div v-if="cartStore.items.length === 0" class="empty-msg">CART IS EMPTY</div>
          
          <div v-else class="items-scroll">
            <div v-for="item in cartStore.items" :key="item.id" class="summary-item">
              <div class="item-info">
                <span class="item-name">{{ item.title }}</span>
                <span class="item-meta">QTY: {{ item.quantity }}</span>
              </div>
              <span class="item-price">{{ format(item.price * item.quantity) }}</span>
            </div>
          </div>

          <div class="totals-block">
            <div class="total-row">
              <span>SUBTOTAL</span>
              <span>{{ format(cartStore.subtotal) }}</span>
            </div>
            <div class="total-row">
              <span>SHIPPING</span>
              <span>FREE</span>
            </div>
            <div class="total-row">
              <span>TAX (10%)</span>
              <span>{{ format(cartStore.tax) }}</span>
            </div>
            <div class="total-row grand-total">
              <span>TOTAL</span>
              <span class="text-accent">{{ format(cartStore.total) }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive } from 'vue'
import { useCartStore } from '~/stores/cart'
import { useCurrency } from '~/composables/useCurrency'

const cartStore = useCartStore()
const { format } = useCurrency()

const form = reactive({
  email: '',
  firstName: '',
  lastName: '',
  address: '',
  city: '',
  zip: ''
})

const submitOrder = () => {
  if (cartStore.items.length === 0) return alert('Cart is empty')
  console.log('Order submitted', form, cartStore.items)
  alert('ORDER SUCCESSFUL - THANK YOU FOR SHOPPING AT FAISAL KIMZ')
  cartStore.clearCart()
  navigateTo('/')
}

useHead({
  title: 'Checkout - Faisal Kimz'
})
</script>

<style scoped>
.checkout-container { padding: 80px 0; min-height: 100vh; }
.grid-layout { display: grid; grid-template-columns: 1.5fr 1fr; gap: 80px; }
.page-title { font-size: 3rem; margin-bottom: 60px; }
.form-section { margin-bottom: 60px; }
.section-title { font-family: 'Space Mono', monospace; font-size: 14px; color: var(--text-secondary); margin-bottom: 24px; border-bottom: 1px solid var(--border-color); padding-bottom: 10px; }
.form-group { margin-bottom: 24px; }
.form-group label { display: block; font-family: 'Space Mono', monospace; font-size: 12px; margin-bottom: 8px; color: var(--text-secondary); }
.input-field { width: 100%; background: var(--bg-color); border: 1px solid var(--border-color); color: var(--text-primary); padding: 16px; font-family: var(--font-main); font-size: 16px; transition: border-color 0.3s; }
.input-field:focus { border-color: var(--accent-color); }
.row-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
.row-3 { display: grid; grid-template-columns: 2fr 1fr; gap: 20px; }
.payment-tabs { display: flex; margin-bottom: 24px; border-bottom: 1px solid var(--border-color); }
.tab { flex: 1; padding: 16px; background: transparent; color: var(--text-secondary); border: none; border-bottom: 2px solid transparent; cursor: pointer; font-weight: 700; }
.tab.active { color: var(--text-primary); border-bottom-color: var(--accent-color); }
.submit-btn { width: 100%; padding: 24px; font-size: 18px; }
.summary-box { background: var(--surface-color); border: 1px solid var(--border-color); padding: 40px; position: sticky; top: 120px; }
.summary-item { display: flex; justify-content: space-between; margin-bottom: 20px; padding-bottom: 20px; border-bottom: 1px solid #222; }
.item-info { display: flex; flex-direction: column; }
.item-name { font-weight: 700; }
.item-meta { font-size: 12px; color: var(--text-secondary); }
.totals-block { margin-top: 40px; }
.total-row { display: flex; justify-content: space-between; margin-bottom: 12px; font-family: 'Space Mono', monospace; font-size: 14px; }
.grand-total { font-size: 1.5rem; font-family: var(--font-display); font-weight: 800; margin-top: 24px; border-top: 1px dashed var(--border-color); padding-top: 24px; }
@media (max-width: 1024px) { .grid-layout { grid-template-columns: 1fr; } .summary-column { grid-row: 1; margin-bottom: 60px; } }
</style>
