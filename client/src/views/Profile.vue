<template>
  <div class="row justify-content-center">
    <div class="col-md-8">
      <div class="card">
        <div class="card-body">
          <h2 class="card-title mb-4">My Profile</h2>

          <form @submit.prevent="handleUpdate">
            <div class="mb-3">
              <label class="form-label">Name</label>
              <input
                type="text"
                class="form-control"
                v-model="userData.name"
                required
              >
            </div>

            <div class="mb-3">
              <label class="form-label">Email</label>
              <input
                type="email"
                class="form-control"
                v-model="userData.email"
                required
              >
            </div>

            <div class="mb-3">
              <label class="form-label">Phone</label>
              <input
                type="tel"
                class="form-control"
                v-model="userData.phone"
              >
            </div>

            <h5 class="mt-4 mb-3">Address</h5>

            <div class="mb-3">
              <label class="form-label">Street</label>
              <input
                type="text"
                class="form-control"
                v-model="userData.address.street"
              >
            </div>

            <div class="row">
              <div class="col-md-6 mb-3">
                <label class="form-label">City</label>
                <input
                  type="text"
                  class="form-control"
                  v-model="userData.address.city"
                >
              </div>
              <div class="col-md-6 mb-3">
                <label class="form-label">State</label>
                <input
                  type="text"
                  class="form-control"
                  v-model="userData.address.state"
                >
              </div>
            </div>

            <div class="row">
              <div class="col-md-6 mb-3">
                <label class="form-label">Zip Code</label>
                <input
                  type="text"
                  class="form-control"
                  v-model="userData.address.zipCode"
                >
              </div>
              <div class="col-md-6 mb-3">
                <label class="form-label">Country</label>
                <input
                  type="text"
                  class="form-control"
                  v-model="userData.address.country"
                >
              </div>
            </div>

            <h5 class="mt-4 mb-3">Change Password</h5>

            <div class="mb-3">
              <label class="form-label">New Password (leave blank to keep current)</label>
              <input
                type="password"
                class="form-control"
                v-model="userData.password"
                minlength="6"
              >
            </div>

            <div v-if="error" class="alert alert-danger">
              {{ error }}
            </div>

            <div v-if="success" class="alert alert-success">
              {{ success }}
            </div>

            <button type="submit" class="btn btn-primary" :disabled="loading">
              <span v-if="loading" class="spinner-border spinner-border-sm me-2"></span>
              Update Profile
            </button>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, onMounted } from 'vue'
import { useAuthStore } from '../store/auth'

export default {
  name: 'Profile',
  setup() {
    const authStore = useAuthStore()

    const loading = ref(false)
    const error = ref('')
    const success = ref('')
    const userData = ref({
      name: '',
      email: '',
      phone: '',
      password: '',
      address: {
        street: '',
        city: '',
        state: '',
        zipCode: '',
        country: ''
      }
    })

    const loadProfile = () => {
      const user = authStore.currentUser
      if (user) {
        userData.value = {
          name: user.name || '',
          email: user.email || '',
          phone: user.phone || '',
          password: '',
          address: {
            street: user.address?.street || '',
            city: user.address?.city || '',
            state: user.address?.state || '',
            zipCode: user.address?.zipCode || '',
            country: user.address?.country || ''
          }
        }
      }
    }

    const handleUpdate = async () => {
      try {
        loading.value = true
        error.value = ''
        success.value = ''

        const updateData = {
          name: userData.value.name,
          email: userData.value.email,
          phone: userData.value.phone,
          address: userData.value.address
        }

        if (userData.value.password) {
          updateData.password = userData.value.password
        }

        await authStore.updateProfile(updateData)
        success.value = 'Profile updated successfully!'
        userData.value.password = ''
      } catch (err) {
        error.value = err
      } finally {
        loading.value = false
      }
    }

    onMounted(() => {
      loadProfile()
    })

    return {
      loading,
      error,
      success,
      userData,
      handleUpdate
    }
  }
}
</script>
