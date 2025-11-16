<template>
  <div>
    <div v-if="loading" class="text-center">
      <div class="spinner-border" role="status">
        <span class="visually-hidden">Loading...</span>
      </div>
    </div>

    <div v-else-if="product" class="row">
      <div class="col-md-6">
        <img :src="product.image" class="img-fluid rounded" :alt="product.name">
      </div>
      <div class="col-md-6">
        <h1>{{ product.name }}</h1>
        <div class="mb-3">
          <span class="badge bg-secondary me-2">{{ product.category }}</span>
          <span :class="stockClass">
            {{ product.stock > 0 ? `In Stock (${product.stock})` : 'Out of Stock' }}
          </span>
        </div>

        <h2 class="text-primary mb-3">${{ product.price.toFixed(2) }}</h2>

        <p class="lead">{{ product.description }}</p>

        <div class="mb-3">
          <label class="form-label">Quantity</label>
          <div class="input-group" style="max-width: 200px;">
            <button class="btn btn-outline-secondary" @click="decrementQty">
              <i class="bi bi-dash"></i>
            </button>
            <input
              type="number"
              class="form-control text-center"
              v-model.number="quantity"
              min="1"
              :max="product.stock"
            >
            <button
              class="btn btn-outline-secondary"
              @click="incrementQty"
              :disabled="quantity >= product.stock"
            >
              <i class="bi bi-plus"></i>
            </button>
          </div>
        </div>

        <button
          class="btn btn-primary btn-lg"
          @click="addToCart"
          :disabled="product.stock === 0"
        >
          <i class="bi bi-cart-plus"></i> Add to Cart
        </button>

        <router-link to="/products" class="btn btn-outline-secondary btn-lg ms-2">
          Back to Products
        </router-link>
      </div>
    </div>

    <div v-else class="text-center py-5">
      <p class="text-muted">Product not found</p>
    </div>
  </div>
</template>

<script>
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { productAPI } from '../services/api'
import { useCartStore } from '../store/cart'

export default {
  name: 'ProductDetail',
  setup() {
    const route = useRoute()
    const router = useRouter()
    const cartStore = useCartStore()

    const product = ref(null)
    const loading = ref(true)
    const quantity = ref(1)

    const stockClass = computed(() => {
      return product.value?.stock > 0 ? 'badge bg-success' : 'badge bg-danger'
    })

    const fetchProduct = async () => {
      try {
        loading.value = true
        const response = await productAPI.getProduct(route.params.id)
        product.value = response.data.data
      } catch (error) {
        console.error('Error fetching product:', error)
      } finally {
        loading.value = false
      }
    }

    const incrementQty = () => {
      if (quantity.value < product.value.stock) {
        quantity.value++
      }
    }

    const decrementQty = () => {
      if (quantity.value > 1) {
        quantity.value--
      }
    }

    const addToCart = () => {
      for (let i = 0; i < quantity.value; i++) {
        cartStore.addToCart(product.value)
      }
      alert(`${quantity.value} item(s) added to cart!`)
      router.push('/cart')
    }

    onMounted(() => {
      fetchProduct()
    })

    return {
      product,
      loading,
      quantity,
      stockClass,
      incrementQty,
      decrementQty,
      addToCart
    }
  }
}
</script>
