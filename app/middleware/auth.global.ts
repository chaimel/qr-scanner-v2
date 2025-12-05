import { defineNuxtRouteMiddleware, navigateTo, useCookie, useRuntimeConfig } from '#imports'

export default defineNuxtRouteMiddleware((to) => {
  // 1️⃣ Read auth cookies
  const userCookie = useCookie('auth_user')      // stored user data
  const tokenCookie = useCookie('auth_token')    // optional JWT token

  // 2️⃣ Determine authentication status
  const isAuthenticated = !!userCookie.value

  // 3️⃣ Example: Redirect to login if user is not authenticated
  // Only redirect for protected routes
  const publicPages = ['/']  // add public pages here
  const isPublic = publicPages.includes(to.path)

  if (!isAuthenticated && !isPublic) {
    return navigateTo('/')
  }

  // Optional: Admin-only check
  const adminOnlyRoutes = ['/admin']
  const isAdminRoute = adminOnlyRoutes.includes(to.path)
  if (isAdminRoute && userCookie.value && JSON.parse(userCookie.value).user_type !== 'admin') {
    return navigateTo('/')  // redirect non-admins away
  }

  // Otherwise, allow navigation
})
