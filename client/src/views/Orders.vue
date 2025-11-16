<template>
  <div>
    <h1 class="mb-4">My Orders</h1>

    <div v-if="loading" class="text-center">
      <div class="spinner-border" role="status">
        <span class="visually-hidden">Loading...</span>
      </div>
    </div>

    <div v-else-if="orders.length === 0" class="text-center py-5">
      <i class="bi bi-inbox fs-1 text-muted"></i>
      <p class="mt-3 text-muted">No orders yet</p>
      <router-link to="/products" class="btn btn-primary">
        Start Shopping
      </router-link>
    </div>

    <div v-else>
      <div class="table-responsive">
        <table class="table table-hover">
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Date</th>
              <th>Total</th>
              <th>Status</th>
              <th>Payment</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="order in orders" :key="order._id">
              <td>{{ order._id.substring(0, 10) }}...</td>
              <td>{{ formatDate(order.createdAt) }}</td>
              <td>${{ order.totalPrice.toFixed(2) }}</td>
              <td>
                <span :class="getStatusBadge(order.status)">
                  {{ order.status }}
                </span>
              </td>
              <td>
                <span :class="order.isPaid ? 'badge bg-success' : 'badge bg-warning'">
                  {{ order.isPaid ? 'Paid' : 'Unpaid' }}
                </span>
              </td>
              <td>
                <router-link :to="`/orders/${order._id}`" class="btn btn-sm btn-primary">
                  View Details
                </router-link>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, onMounted } from 'vue'
import { orderAPI } from '../services/api'

export default {
  name: 'Orders',
  setup() {
    const orders = ref([])
    const loading = ref(true)

    const formatDate = (dateString) => {
      return new Date(dateString).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
      })
    }

    const getStatusBadge = (status) => {
      const badges = {
        'Pending': 'badge bg-warning',
        'Processing': 'badge bg-info',
        'Shipped': 'badge bg-primary',
        'Delivered': 'badge bg-success',
        'Cancelled': 'badge bg-danger'
      }
      return badges[status] || 'badge bg-secondary'
    }

    const fetchOrders = async () => {
      try {
        loading.value = true
        const response = await orderAPI.getMyOrders()
        orders.value = response.data.data
      } catch (error) {
        console.error('Error fetching orders:', error)
      } finally {
        loading.value = false
      }
    }

    onMounted(() => {
      fetchOrders()
    })

    return {
      orders,
      loading,
      formatDate,
      getStatusBadge
    }
  }
}
</script>
