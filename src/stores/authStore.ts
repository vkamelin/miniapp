import { defineStore } from 'pinia'
import type { User } from '../types/User'

export const useAuthStore = defineStore('auth', {
    state: () => ({
        user: null as User | null,
        isAuthenticated: false,
    }),

    actions: {
        setUser(user: User) {
            this.user = user
        },
        setIsAuthenticated(isAuthenticated: boolean) {
            this.isAuthenticated = isAuthenticated
        },
    },

    getters: {
        getUser: (state) => state.user,
        getIsAuthenticated: (state) => state.isAuthenticated,
    },
})