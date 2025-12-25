import { defineStore } from 'pinia'

export const useProductStore = defineStore('products', {
    state: () => ({
        products: [],
        categories: [],
        selectedCategory: null,
        searchQuery: '',
        loading: false,
        error: null
    }),

    getters: {
        filteredProducts: (state) => {
            let filtered = state.products


            if (state.selectedCategory) {
                filtered = filtered.filter(p => p.category === state.selectedCategory)
            }


            if (state.searchQuery) {
                const query = state.searchQuery.toLowerCase()
                filtered = filtered.filter(p =>
                    p.title.toLowerCase().includes(query) ||
                    p.description.toLowerCase().includes(query)
                )
            }

            return filtered
        },

        featuredProducts: (state) => {
            return state.products
                .filter(p => p.rating >= 4.5)
                .slice(0, 8)
        }
    },

    actions: {
        async fetchProducts() {
            this.loading = true
            this.error = null

            try {
                const config = useRuntimeConfig()
                const response = await $fetch(`${config.public.apiBase}/products?limit=100`)

                if (response.success) {
                    this.products = response.data.products || response.data
                }
            } catch (error) {
                console.error('Error fetching products:', error)
                this.error = 'Failed to load products'
            } finally {
                this.loading = false
            }
        },

        async fetchCategories() {
            try {
                const config = useRuntimeConfig()
                const response = await $fetch(`${config.public.apiBase}/products/categories`)

                if (response.success) {
                    this.categories = response.data
                }
            } catch (error) {
                console.error('Error fetching categories:', error)
            }
        },

        async searchProducts(query) {
            this.searchQuery = query

            if (!query) {
                return
            }

            this.loading = true
            try {
                const config = useRuntimeConfig()
                const response = await $fetch(`${config.public.apiBase}/products/search?q=${query}`)

                if (response.success) {
                    this.products = response.data.products || response.data
                }
            } catch (error) {
                console.error('Error searching products:', error)
            } finally {
                this.loading = false
            }
        },

        setCategory(category) {
            this.selectedCategory = category
        },

        clearFilters() {
            this.selectedCategory = null
            this.searchQuery = ''
        }
    }
})
