import { defineStore } from 'pinia'
import { ref, computed, toRaw } from 'vue'
import { useCookie } from '#imports'

export const useAuthStore = defineStore('auth', () => {
  const userCookie = useCookie('auth_user')
  const tokenCookie = useCookie('auth_token')

  const user = ref(null)

  // Safe initialization from cookie
  if (userCookie.value) {
    try {
      user.value = typeof userCookie.value === 'string'
        ? JSON.parse(userCookie.value)
        : userCookie.value
    } catch (e) {
      console.error('Failed to parse user cookie:', e)
      user.value = null
      userCookie.value = null
    }
  }

  const isAuthenticated = computed(() => !!user.value)
  const isAdmin = computed(() => isAuthenticated.value && user.value.user_type === 'admin')

  function setUser(userData, token) {
    const rawUser = toRaw(userData)
    user.value = rawUser
    userCookie.value = JSON.stringify(rawUser)
    if (token) tokenCookie.value = token
  }

  function logout() {
    user.value = null
    userCookie.value = null
    tokenCookie.value = null
  }

  return { user, isAuthenticated, isAdmin, setUser, logout }
})
