<template>
  <div class="row justify-content-center">
    <div class="col-md-6">
      <div class="card">
        <div class="card-body">
          <h2 class="card-title text-center mb-4">Register</h2>

          <form @submit.prevent="handleRegister">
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
              <label class="form-label">Password</label>
              <input
                type="password"
                class="form-control"
                v-model="userData.password"
                required
                minlength="6"
              >
            </div>

            <div class="mb-3">
              <label class="form-label">Confirm Password</label>
              <input
                type="password"
                class="form-control"
                v-model="confirmPassword"
                required
              >
            </div>

            <div v-if="error" class="alert alert-danger">
              {{ error }}
            </div>

            <button type="submit" class="btn btn-primary w-100" :disabled="loading">
              <span v-if="loading" class="spinner-border spinner-border-sm me-2"></span>
              Register
            </button>
          </form>

          <hr>

          <p class="text-center mb-0">
            Already have an account?
            <router-link to="/login">Login here</router-link>
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../store/auth'

export default {
  name: 'Register',
  setup() {
    const router = useRouter()
    const authStore = useAuthStore()

    const loading = ref(false)
    const error = ref('')
    const confirmPassword = ref('')
    const userData = ref({
      name: '',
      email: '',
      password: ''
    })

    const handleRegister = async () => {
      try {
        loading.value = true
        error.value = ''

        if (userData.value.password !== confirmPassword.value) {
          error.value = 'Passwords do not match'
          return
        }

        await authStore.register(userData.value)
        router.push('/')
      } catch (err) {
        error.value = err
      } finally {
        loading.value = false
      }
    }

    return {
      loading,
      error,
      userData,
      confirmPassword,
      handleRegister
    }
  }
}
</script>
