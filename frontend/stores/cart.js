import { defineStore } from 'pinia'

export const useCartStore = defineStore('cart', {
    state: () => ({
        items: [],
        isOpen: false
    }),

    getters: {
        itemCount: (state) => {
            return state.items.reduce((total, item) => total + item.quantity, 0)
        },

        subtotal: (state) => {
            return state.items.reduce((total, item) => {
                return total + (item.price * item.quantity)
            }, 0)
        },

        total: (state) => {
            const subtotal = state.items.reduce((total, item) => {
                return total + (item.price * item.quantity)
            }, 0)
            const tax = subtotal * 0.1
            return subtotal + tax
        },

        tax: (state) => {
            const subtotal = state.items.reduce((total, item) => {
                return total + (item.price * item.quantity)
            }, 0)
            return subtotal * 0.1
        }
    },

    actions: {
        addItem(product) {
            const existingItem = this.items.find(item => item.id === product.id)

            if (existingItem) {
                existingItem.quantity++
            } else {
                this.items.push({
                    id: product.id,
                    title: product.title,
                    price: product.price,
                    image: product.thumbnail || product.image,
                    quantity: 1
                })
            }

            this.saveToLocalStorage()
        },

        removeItem(productId) {
            this.items = this.items.filter(item => item.id !== productId)
            this.saveToLocalStorage()
        },

        updateQuantity(productId, quantity) {
            const item = this.items.find(item => item.id === productId)
            if (item) {
                item.quantity = Math.max(1, quantity)
                this.saveToLocalStorage()
            }
        },

        clearCart() {
            this.items = []
            this.saveToLocalStorage()
        },

        toggleCart() {
            this.isOpen = !this.isOpen
        },

        openCart() {
            this.isOpen = true
        },

        closeCart() {
            this.isOpen = false
        },

        saveToLocalStorage() {
            if (process.client) {
                localStorage.setItem('luxecart-items', JSON.stringify(this.items))
            }
        },

        loadFromLocalStorage() {
            if (process.client) {
                const saved = localStorage.getItem('luxecart-items')
                if (saved) {
                    this.items = JSON.parse(saved)
                }
            }
        }
    }
})
