import { create } from "zustand"
import { persist } from "zustand/middleware"
import { api } from "../lib/api"

interface User {
  id: number
  email: string
  username: string
  first_name?: string
  last_name?: string
  age?: number
  sex?: string
  travel_frequency?: string
  travel_reason?: string
  travel_distance?: string
  preferred_transport?: string
  reduce_emissions?: string
  created_at: string
}

interface AuthState {
  user: User | null
  token: string | null
  isAuthenticated: boolean
  isLoading: boolean
  error: string | null
  login: (email: string, password: string) => Promise<boolean>
  register: (data: any) => Promise<boolean>
  logout: () => void
  clearError: () => void
  updateUser: (user: User) => void
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      isAuthenticated: false,
      isLoading: false,
      error: null,

      login: async (email: string, password: string) => {
        set({ isLoading: true, error: null })
        try {
          const response = await api.post("/auth/login", { email, password })
          const { access_token, user } = response.data

          // Set token in API client
          api.defaults.headers.common["Authorization"] = `Bearer ${access_token}`

          set({
            user,
            token: access_token,
            isAuthenticated: true,
            isLoading: false,
            error: null,
          })
          return true
        } catch (error: any) {
          set({
            error: error.response?.data?.detail || "Login failed",
            isLoading: false,
          })
          return false
        }
      },

      register: async (data: any) => {
        set({ isLoading: true, error: null })
        try {
          const response = await api.post("/auth/register", data)
          const { access_token, user } = response.data

          // Set token in API client
          api.defaults.headers.common["Authorization"] = `Bearer ${access_token}`

          set({
            user,
            token: access_token,
            isAuthenticated: true,
            isLoading: false,
            error: null,
          })
          return true
        } catch (error: any) {
          set({
            error: error.response?.data?.detail || "Registration failed",
            isLoading: false,
          })
          return false
        }
      },

      logout: () => {
        delete api.defaults.headers.common["Authorization"]
        set({
          user: null,
          token: null,
          isAuthenticated: false,
          error: null,
        })
      },

      clearError: () => set({ error: null }),

      updateUser: (user: User) => set({ user }),
    }),
    {
      name: "auth-storage",
      partialize: (state) => ({
        user: state.user,
        token: state.token,
        isAuthenticated: state.isAuthenticated,
      }),
    },
  ),
)

// Initialize API with stored token
const storedAuth = localStorage.getItem("auth-storage")
if (storedAuth) {
  try {
    const { state } = JSON.parse(storedAuth)
    if (state.token) {
      api.defaults.headers.common["Authorization"] = `Bearer ${state.token}`
    }
  } catch (error) {
    console.error("Failed to parse stored auth:", error)
  }
}
