<template>
  <div>
    <h1 class="mb-4">Shopping Cart</h1>

    <div v-if="cartItems.length === 0" class="text-center py-5">
      <i class="bi bi-cart-x fs-1 text-muted"></i>
      <p class="mt-3 text-muted">Your cart is empty</p>
      <router-link to="/products" class="btn btn-primary">
        Continue Shopping
      </router-link>
    </div>

    <div v-else class="row">
      <!-- Cart Items -->
      <div class="col-lg-8">
        <div class="card mb-3" v-for="item in cartItems" :key="item._id">
          <div class="card-body">
            <div class="row align-items-center">
              <div class="col-md-2">
                <img :src="item.image" class="img-fluid rounded" :alt="item.name">
              </div>
              <div class="col-md-4">
                <h5>{{ item.name }}</h5>
                <p class="text-muted mb-0">${{ item.price.toFixed(2) }}</p>
              </div>
              <div class="col-md-3">
                <div class="input-group">
                  <button
                    class="btn btn-outline-secondary"
                    @click="cartStore.decrementQuantity(item._id)"
                  >
                    <i class="bi bi-dash"></i>
                  </button>
                  <input
                    type="number"
                    class="form-control text-center"
                    :value="item.quantity"
                    @change="updateQuantity(item._id, $event.target.value)"
                    min="1"
                    :max="item.stock"
                  >
                  <button
                    class="btn btn-outline-secondary"
                    @click="cartStore.incrementQuantity(item._id)"
                    :disabled="item.quantity >= item.stock"
                  >
                    <i class="bi bi-plus"></i>
                  </button>
                </div>
                <small class="text-muted">Max: {{ item.stock }}</small>
              </div>
              <div class="col-md-2">
                <h5 class="mb-0">${{ (item.price * item.quantity).toFixed(2) }}</h5>
              </div>
              <div class="col-md-1">
                <button
                  class="btn btn-danger btn-sm"
                  @click="cartStore.removeFromCart(item._id)"
                >
                  <i class="bi bi-trash"></i>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Order Summary -->
      <div class="col-lg-4">
        <div class="card sticky-top" style="top: 20px;">
          <div class="card-body">
            <h5 class="card-title">Order Summary</h5>
            <hr>
            <div class="d-flex justify-content-between mb-2">
              <span>Subtotal ({{ cartCount }} items)</span>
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
            <div class="d-flex justify-content-between mb-3">
              <strong>Total</strong>
              <strong class="text-primary">${{ grandTotal.toFixed(2) }}</strong>
            </div>
            <router-link
              to="/checkout"
              class="btn btn-primary w-100 mb-2"
            >
              Proceed to Checkout
            </router-link>
            <router-link
              to="/products"
              class="btn btn-outline-secondary w-100"
            >
              Continue Shopping
            </router-link>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { computed } from 'vue'
import { useCartStore } from '../store/cart'

export default {
  name: 'Cart',
  setup() {
    const cartStore = useCartStore()

    const cartItems = computed(() => cartStore.cartItems)
    const cartTotal = computed(() => cartStore.cartTotal)
    const cartCount = computed(() => cartStore.cartCount)
    const taxAmount = computed(() => cartStore.taxAmount)
    const shippingCost = computed(() => cartStore.shippingCost)
    const grandTotal = computed(() => cartStore.grandTotal)

    const updateQuantity = (productId, quantity) => {
      const qty = parseInt(quantity)
      if (qty > 0) {
        cartStore.updateQuantity(productId, qty)
      }
    }

    return {
      cartStore,
      cartItems,
      cartTotal,
      cartCount,
      taxAmount,
      shippingCost,
      grandTotal,
      updateQuantity
    }
  }
}
</script>
