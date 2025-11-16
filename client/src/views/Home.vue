<template>
  <div>
    <!-- Hero Section -->
    <div class="bg-light p-5 rounded-3 mb-4">
      <div class="container-fluid py-5">
        <h1 class="display-5 fw-bold">Welcome to MEVN Shop</h1>
        <p class="col-md-8 fs-4">Your one-stop shop for amazing products. Browse our collection and find exactly what you need.</p>
        <router-link to="/products" class="btn btn-primary btn-lg">
          Shop Now <i class="bi bi-arrow-right"></i>
        </router-link>
      </div>
    </div>

    <!-- Featured Categories -->
    <div class="mb-5">
      <h2 class="mb-4">Shop by Category</h2>
      <div class="row g-3">
        <div class="col-md-3" v-for="category in categories" :key="category">
          <div class="card text-center h-100 category-card" @click="goToCategory(category)">
            <div class="card-body">
              <i :class="`bi bi-${getCategoryIcon(category)} fs-1 text-primary`"></i>
              <h5 class="mt-3">{{ category }}</h5>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Featured Products -->
    <div v-if="loading" class="text-center">
      <div class="spinner-border" role="status">
        <span class="visually-hidden">Loading...</span>
      </div>
    </div>

    <div v-else>
      <h2 class="mb-4">Featured Products</h2>
      <div class="row row-cols-1 row-cols-md-3 row-cols-lg-4 g-4">
        <div class="col" v-for="product in featuredProducts" :key="product._id">
          <ProductCard :product="product" />
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { productAPI } from '../services/api'
import ProductCard from '../components/ProductCard.vue'

export default {
  name: 'Home',
  components: {
    ProductCard
  },
  setup() {
    const router = useRouter()
    const featuredProducts = ref([])
    const loading = ref(true)

    const categories = [
      'Electronics',
      'Clothing',
      'Food',
      'Books',
      'Home',
      'Sports'
    ]

    const getCategoryIcon = (category) => {
      const icons = {
        'Electronics': 'laptop',
        'Clothing': 'bag',
        'Food': 'basket',
        'Books': 'book',
        'Home': 'house',
        'Sports': 'trophy'
      }
      return icons[category] || 'tag'
    }

    const goToCategory = (category) => {
      router.push(`/products?category=${category}`)
    }

    const fetchFeaturedProducts = async () => {
      try {
        loading.value = true
        const response = await productAPI.getProducts()
        featuredProducts.value = response.data.data.slice(0, 8)
      } catch (error) {
        console.error('Error fetching products:', error)
      } finally {
        loading.value = false
      }
    }

    onMounted(() => {
      fetchFeaturedProducts()
    })

    return {
      featuredProducts,
      loading,
      categories,
      getCategoryIcon,
      goToCategory
    }
  }
}
</script>

<style scoped>
.category-card {
  cursor: pointer;
  transition: transform 0.3s, box-shadow 0.3s;
}

.category-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
}
</style>
