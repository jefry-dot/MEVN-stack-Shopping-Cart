import { defineStore } from 'pinia'
import { authAPI } from '../services/api'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null,
    token: localStorage.getItem('token') || null,
    isAuthenticated: !!localStorage.getItem('token')
  }),

  getters: {
    isAdmin: (state) => state.user?.role === 'admin',
    currentUser: (state) => state.user
  },

  actions: {
    async register(userData) {
      try {
        const response = await authAPI.register(userData)
        this.setAuth(response.data.data)
        return response.data
      } catch (error) {
        throw error.response?.data?.message || 'Registration failed'
      }
    },

    async login(credentials) {
      try {
        const response = await authAPI.login(credentials)
        this.setAuth(response.data.data)
        return response.data
      } catch (error) {
        throw error.response?.data?.message || 'Login failed'
      }
    },

    async getProfile() {
      try {
        const response = await authAPI.getProfile()
        this.user = response.data.data
        return response.data
      } catch (error) {
        this.logout()
        throw error
      }
    },

    async updateProfile(userData) {
      try {
        const response = await authAPI.updateProfile(userData)
        this.setAuth(response.data.data)
        return response.data
      } catch (error) {
        throw error.response?.data?.message || 'Update failed'
      }
    },

    setAuth(data) {
      this.user = data
      this.token = data.token
      this.isAuthenticated = true
      localStorage.setItem('token', data.token)
      localStorage.setItem('user', JSON.stringify(data))
    },

    logout() {
      this.user = null
      this.token = null
      this.isAuthenticated = false
      localStorage.removeItem('token')
      localStorage.removeItem('user')
    },

    initializeAuth() {
      const token = localStorage.getItem('token')
      const user = localStorage.getItem('user')
      if (token && user) {
        this.token = token
        this.user = JSON.parse(user)
        this.isAuthenticated = true
      }
    }
  }
})
