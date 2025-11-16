<template>
  <div>
    <h1 class="mb-4">Products</h1>

    <!-- Filters -->
    <div class="row mb-4">
      <div class="col-md-3">
        <label class="form-label">Category</label>
        <select class="form-select" v-model="filters.category" @change="fetchProducts">
          <option value="">All Categories</option>
          <option v-for="cat in categories" :key="cat" :value="cat">{{ cat }}</option>
        </select>
      </div>
      <div class="col-md-6">
        <label class="form-label">Search</label>
        <input
          type="text"
          class="form-control"
          v-model="filters.search"
          @input="fetchProducts"
          placeholder="Search products..."
        >
      </div>
      <div class="col-md-3">
        <label class="form-label">&nbsp;</label>
        <button class="btn btn-secondary w-100" @click="clearFilters">
          Clear Filters
        </button>
      </div>
    </div>

    <!-- Loading State -->
    <div v-if="loading" class="text-center">
      <div class="spinner-border" role="status">
        <span class="visually-hidden">Loading...</span>
      </div>
    </div>

    <!-- Products Grid -->
    <div v-else-if="products.length > 0" class="row row-cols-1 row-cols-md-3 row-cols-lg-4 g-4">
      <div class="col" v-for="product in products" :key="product._id">
        <ProductCard :product="product" />
      </div>
    </div>

    <!-- No Products -->
    <div v-else class="text-center py-5">
      <i class="bi bi-inbox fs-1 text-muted"></i>
      <p class="mt-3 text-muted">No products found</p>
    </div>
  </div>
</template>

<script>
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { productAPI } from '../services/api'
import ProductCard from '../components/ProductCard.vue'

export default {
  name: 'Products',
  components: {
    ProductCard
  },
  setup() {
    const route = useRoute()
    const products = ref([])
    const loading = ref(true)

    const categories = [
      'Electronics',
      'Clothing',
      'Food',
      'Books',
      'Home',
      'Sports',
      'Other'
    ]

    const filters = ref({
      category: route.query.category || '',
      search: ''
    })

    const fetchProducts = async () => {
      try {
        loading.value = true
        const params = {}
        if (filters.value.category) params.category = filters.value.category
        if (filters.value.search) params.search = filters.value.search

        const response = await productAPI.getProducts(params)
        products.value = response.data.data
      } catch (error) {
        console.error('Error fetching products:', error)
      } finally {
        loading.value = false
      }
    }

    const clearFilters = () => {
      filters.value = {
        category: '',
        search: ''
      }
      fetchProducts()
    }

    onMounted(() => {
      fetchProducts()
    })

    return {
      products,
      loading,
      filters,
      categories,
      fetchProducts,
      clearFilters
    }
  }
}
</script>
