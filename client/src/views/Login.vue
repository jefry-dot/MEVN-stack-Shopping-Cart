<template>
  <div class="row justify-content-center">
    <div class="col-md-6">
      <div class="card">
        <div class="card-body">
          <h2 class="card-title text-center mb-4">Login</h2>

          <form @submit.prevent="handleLogin">
            <div class="mb-3">
              <label class="form-label">Email</label>
              <input
                type="email"
                class="form-control"
                v-model="credentials.email"
                required
              >
            </div>

            <div class="mb-3">
              <label class="form-label">Password</label>
              <input
                type="password"
                class="form-control"
                v-model="credentials.password"
                required
              >
            </div>

            <div v-if="error" class="alert alert-danger">
              {{ error }}
            </div>

            <button type="submit" class="btn btn-primary w-100" :disabled="loading">
              <span v-if="loading" class="spinner-border spinner-border-sm me-2"></span>
              Login
            </button>
          </form>

          <hr>

          <p class="text-center mb-0">
            Don't have an account?
            <router-link to="/register">Register here</router-link>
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
  name: 'Login',
  setup() {
    const router = useRouter()
    const authStore = useAuthStore()

    const loading = ref(false)
    const error = ref('')
    const credentials = ref({
      email: '',
      password: ''
    })

    const handleLogin = async () => {
      try {
        loading.value = true
        error.value = ''

        await authStore.login(credentials.value)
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
      credentials,
      handleLogin
    }
  }
}
</script>
