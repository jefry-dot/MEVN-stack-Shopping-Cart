<template>
  <div>
    <h1 class="mb-4">Checkout</h1>

    <div class="row">
      <div class="col-lg-8">
        <div class="card mb-4">
          <div class="card-body">
            <h5 class="card-title">Shipping Address</h5>
            <form @submit.prevent="handleSubmit">
              <div class="mb-3">
                <label class="form-label">Street Address</label>
                <input type="text" class="form-control" v-model="shippingAddress.street" required>
              </div>

              <div class="row">
                <div class="col-md-6 mb-3">
                  <label class="form-label">City</label>
                  <input type="text" class="form-control" v-model="shippingAddress.city" required>
                </div>
                <div class="col-md-6 mb-3">
                  <label class="form-label">State</label>
                  <input type="text" class="form-control" v-model="shippingAddress.state" required>
                </div>
              </div>

              <div class="row">
                <div class="col-md-6 mb-3">
                  <label class="form-label">Zip Code</label>
                  <input type="text" class="form-control" v-model="shippingAddress.zipCode" required>
                </div>
                <div class="col-md-6 mb-3">
                  <label class="form-label">Country</label>
                  <input type="text" class="form-control" v-model="shippingAddress.country" required>
                </div>
              </div>

              <h5 class="card-title mt-4">Payment Method</h5>
              <div class="mb-3">
                <div class="form-check">
                  <input class="form-check-input" type="radio" v-model="paymentMethod" value="Credit Card" id="creditCard">
                  <label class="form-check-label" for="creditCard">
                    Credit Card
                  </label>
                </div>
                <div class="form-check">
                  <input class="form-check-input" type="radio" v-model="paymentMethod" value="PayPal" id="paypal">
                  <label class="form-check-label" for="paypal">
                    PayPal
                  </label>
                </div>
                <div class="form-check">
                  <input class="form-check-input" type="radio" v-model="paymentMethod" value="Cash on Delivery" id="cod">
                  <label class="form-check-label" for="cod">
                    Cash on Delivery
                  </label>
                </div>
              </div>

              <button type="submit" class="btn btn-primary btn-lg w-100" :disabled="loading">
                <span v-if="loading" class="spinner-border spinner-border-sm me-2"></span>
                Place Order
              </button>
            </form>
          </div>
        </div>
      </div>

      <div class="col-lg-4">
        <div class="card">
          <div class="card-body">
            <h5 class="card-title">Order Summary</h5>
            <hr>

            <div v-for="item in cartItems" :key="item._id" class="mb-3">
              <div class="d-flex justify-content-between">
                <span>{{ item.name }} x {{ item.quantity }}</span>
                <span>${{ (item.price * item.quantity).toFixed(2) }}</span>
              </div>
            </div>

            <hr>

            <div class="d-flex justify-content-between mb-2">
              <span>Subtotal</span>
              <span>${{ cartTotal.toFixed(2) }}</span>
            </div>
            <div class="d-flex justify-content-between mb-2">
              <span>Tax (10%)</span>
              <span>${{ taxAmount.toFixed(2) }}</span>
            </div>
            <div class="d-flex justify-content-between mb-2">
              <span>Shipping</span>
              <span>${{ shippingCost.toFixed(2) }}</span>
            </div>
            <hr>
            <div class="d-flex justify-content-between">
              <strong>Total</strong>
              <strong class="text-primary">${{ grandTotal.toFixed(2) }}</strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useCartStore } from '../store/cart'
import { orderAPI } from '../services/api'

export default {
  name: 'Checkout',
  setup() {
    const router = useRouter()
    const cartStore = useCartStore()

    const loading = ref(false)
    const paymentMethod = ref('Credit Card')
    const shippingAddress = ref({
      street: '',
      city: '',
      state: '',
      zipCode: '',
      country: ''
    })

    const cartItems = computed(() => cartStore.cartItems)
    const cartTotal = computed(() => cartStore.cartTotal)
    const taxAmount = computed(() => cartStore.taxAmount)
    const shippingCost = computed(() => cartStore.shippingCost)
    const grandTotal = computed(() => cartStore.grandTotal)

    const handleSubmit = async () => {
      try {
        loading.value = true

        const orderData = {
          orderItems: cartItems.value.map(item => ({
            product: item._id,
            name: item.name,
            quantity: item.quantity,
            price: item.price,
            image: item.image
          })),
          shippingAddress: shippingAddress.value,
          paymentMethod: paymentMethod.value,
          taxPrice: taxAmount.value,
          shippingPrice: shippingCost.value,
          totalPrice: grandTotal.value
        }

        const response = await orderAPI.createOrder(orderData)

        // Clear cart
        cartStore.clearCart()

        // Redirect to order detail
        router.push(`/orders/${response.data.data._id}`)
      } catch (error) {
        console.error('Error creating order:', error)
        alert(error.response?.data?.message || 'Failed to create order')
      } finally {
        loading.value = false
      }
    }

    return {
      loading,
      paymentMethod,
      shippingAddress,
      cartItems,
      cartTotal,
      taxAmount,
      shippingCost,
      grandTotal,
      handleSubmit
    }
  }
}
</script>
