<template>
  <div class="card h-100 shadow-sm">
    <img :src="product.image" class="card-img-top" :alt="product.name" style="height: 200px; object-fit: cover;">
    <div class="card-body d-flex flex-column">
      <h5 class="card-title">{{ product.name }}</h5>
      <p class="card-text text-muted small">{{ truncateText(product.description, 80) }}</p>
      <div class="mt-auto">
        <div class="d-flex justify-content-between align-items-center mb-2">
          <span class="badge bg-secondary">{{ product.category }}</span>
          <span class="text-muted small">Stock: {{ product.stock }}</span>
        </div>
        <div class="d-flex justify-content-between align-items-center">
          <h4 class="text-primary mb-0">${{ product.price.toFixed(2) }}</h4>
          <div>
            <router-link :to="`/products/${product._id}`" class="btn btn-sm btn-outline-primary me-2">
              <i class="bi bi-eye"></i>
            </router-link>
            <button
              @click="addToCart"
              class="btn btn-sm btn-primary"
              :disabled="product.stock === 0"
            >
              <i class="bi bi-cart-plus"></i>
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { useCartStore } from '../store/cart'

export default {
  name: 'ProductCard',
  props: {
    product: {
      type: Object,
      required: true
    }
  },
  setup(props) {
    const cartStore = useCartStore()

    const addToCart = () => {
      cartStore.addToCart(props.product)
      alert('Product added to cart!')
    }

    const truncateText = (text, length) => {
      if (text.length <= length) return text
      return text.substring(0, length) + '...'
    }

    return {
      addToCart,
      truncateText
    }
  }
}
</script>
