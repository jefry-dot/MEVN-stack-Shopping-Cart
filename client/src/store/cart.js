import { defineStore } from 'pinia'

export const useCartStore = defineStore('cart', {
  state: () => ({
    items: JSON.parse(localStorage.getItem('cart')) || []
  }),

  getters: {
    cartItems: (state) => state.items,

    cartTotal: (state) => {
      return state.items.reduce((total, item) => {
        return total + (item.price * item.quantity)
      }, 0)
    },

    cartCount: (state) => {
      return state.items.reduce((count, item) => count + item.quantity, 0)
    },

    taxAmount: (state) => {
      const subtotal = state.items.reduce((total, item) => {
        return total + (item.price * item.quantity)
      }, 0)
      return subtotal * 0.1 // 10% tax
    },

    shippingCost: (state) => {
      return state.items.length > 0 ? 10 : 0
    },

    grandTotal() {
      return this.cartTotal + this.taxAmount + this.shippingCost
    }
  },

  actions: {
    addToCart(product) {
      const existingItem = this.items.find(item => item._id === product._id)

      if (existingItem) {
        existingItem.quantity++
      } else {
        this.items.push({
          _id: product._id,
          name: product.name,
          price: product.price,
          image: product.image,
          quantity: 1,
          stock: product.stock
        })
      }

      this.saveToLocalStorage()
    },

    removeFromCart(productId) {
      this.items = this.items.filter(item => item._id !== productId)
      this.saveToLocalStorage()
    },

    updateQuantity(productId, quantity) {
      const item = this.items.find(item => item._id === productId)
      if (item) {
        item.quantity = quantity
        if (item.quantity <= 0) {
          this.removeFromCart(productId)
        } else {
          this.saveToLocalStorage()
        }
      }
    },

    incrementQuantity(productId) {
      const item = this.items.find(item => item._id === productId)
      if (item && item.quantity < item.stock) {
        item.quantity++
        this.saveToLocalStorage()
      }
    },

    decrementQuantity(productId) {
      const item = this.items.find(item => item._id === productId)
      if (item) {
        item.quantity--
        if (item.quantity <= 0) {
          this.removeFromCart(productId)
        } else {
          this.saveToLocalStorage()
        }
      }
    },

    clearCart() {
      this.items = []
      this.saveToLocalStorage()
    },

    saveToLocalStorage() {
      localStorage.setItem('cart', JSON.stringify(this.items))
    }
  }
})
