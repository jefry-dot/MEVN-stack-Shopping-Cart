<template>
  <div>
    <div v-if="loading" class="text-center">
      <div class="spinner-border" role="status">
        <span class="visually-hidden">Loading...</span>
      </div>
    </div>

    <div v-else-if="order">
      <div class="d-flex justify-content-between align-items-center mb-4">
        <h1>Order Details</h1>
        <router-link to="/orders" class="btn btn-outline-secondary">
          Back to Orders
        </router-link>
      </div>

      <div class="row">
        <div class="col-lg-8">
          <!-- Order Info -->
          <div class="card mb-4">
            <div class="card-body">
              <h5 class="card-title">Order Information</h5>
              <div class="row">
                <div class="col-md-6">
                  <p><strong>Order ID:</strong> {{ order._id }}</p>
                  <p><strong>Date:</strong> {{ formatDate(order.createdAt) }}</p>
                  <p><strong>Status:</strong>
                    <span :class="getStatusBadge(order.status)">
                      {{ order.status }}
                    </span>
                  </p>
                </div>
                <div class="col-md-6">
                  <p><strong>Payment Method:</strong> {{ order.paymentMethod }}</p>
                  <p><strong>Payment Status:</strong>
                    <span :class="order.isPaid ? 'badge bg-success' : 'badge bg-warning'">
                      {{ order.isPaid ? 'Paid' : 'Unpaid' }}
                    </span>
                  </p>
                  <p v-if="order.isPaid"><strong>Paid At:</strong> {{ formatDate(order.paidAt) }}</p>
                </div>
              </div>
            </div>
          </div>

          <!-- Shipping Address -->
          <div class="card mb-4">
            <div class="card-body">
              <h5 class="card-title">Shipping Address</h5>
              <p class="mb-0">
                {{ order.shippingAddress.street }}<br>
                {{ order.shippingAddress.city }}, {{ order.shippingAddress.state }} {{ order.shippingAddress.zipCode }}<br>
                {{ order.shippingAddress.country }}
              </p>
            </div>
          </div>

          <!-- Order Items -->
          <div class="card mb-4">
            <div class="card-body">
              <h5 class="card-title">Order Items</h5>
              <div class="table-responsive">
                <table class="table">
                  <thead>
                    <tr>
                      <th>Product</th>
                      <th>Price</th>
                      <th>Quantity</th>
                      <th>Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr v-for="item in order.orderItems" :key="item._id">
                      <td>
                        <div class="d-flex align-items-center">
                          <img :src="item.image" class="img-thumbnail me-2" style="width: 50px; height: 50px; object-fit: cover;">
                          {{ item.name }}
                        </div>
                      </td>
                      <td>${{ item.price.toFixed(2) }}</td>
                      <td>{{ item.quantity }}</td>
                      <td>${{ (item.price * item.quantity).toFixed(2) }}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>

        <div class="col-lg-4">
          <!-- Order Summary -->
          <div class="card mb-4">
            <div class="card-body">
              <h5 class="card-title">Order Summary</h5>
              <hr>
              <div class="d-flex justify-content-between mb-2">
                <span>Subtotal</span>
                <span>${{ subtotal.toFixed(2) }}</span>
              </div>
              <div class="d-flex justify-content-between mb-2">
                <span>Tax</span>
                <span>${{ order.taxPrice.toFixed(2) }}</span>
              </div>
              <div class="d-flex justify-content-between mb-2">
                <span>Shipping</span>
                <span>${{ order.shippingPrice.toFixed(2) }}</span>
              </div>
              <hr>
              <div class="d-flex justify-content-between">
                <strong>Total</strong>
                <strong class="text-primary">${{ order.totalPrice.toFixed(2) }}</strong>
              </div>

              <hr>

              <div v-if="!order.isPaid" class="d-grid">
                <button class="btn btn-success" @click="markAsPaid">
                  Mark as Paid
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div v-else class="text-center py-5">
      <p class="text-muted">Order not found</p>
    </div>
  </div>
</template>

<script>
import { ref, computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { orderAPI } from '../services/api'

export default {
  name: 'OrderDetail',
  setup() {
    const route = useRoute()
    const order = ref(null)
    const loading = ref(true)

    const subtotal = computed(() => {
      if (!order.value) return 0
      return order.value.orderItems.reduce((sum, item) => {
        return sum + (item.price * item.quantity)
      }, 0)
    })

    const formatDate = (dateString) => {
      return new Date(dateString).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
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

    const fetchOrder = async () => {
      try {
        loading.value = true
        const response = await orderAPI.getOrder(route.params.id)
        order.value = response.data.data
      } catch (error) {
        console.error('Error fetching order:', error)
      } finally {
        loading.value = false
      }
    }

    const markAsPaid = async () => {
      try {
        const paymentResult = {
          id: 'PAYMENT_' + Date.now(),
          status: 'COMPLETED',
          update_time: new Date().toISOString(),
          email_address: order.value.user?.email || 'user@example.com'
        }

        await orderAPI.updateOrderToPaid(order.value._id, paymentResult)
        fetchOrder()
        alert('Order marked as paid!')
      } catch (error) {
        console.error('Error updating payment:', error)
        alert('Failed to update payment status')
      }
    }

    onMounted(() => {
      fetchOrder()
    })

    return {
      order,
      loading,
      subtotal,
      formatDate,
      getStatusBadge,
      markAsPaid
    }
  }
}
</script>
