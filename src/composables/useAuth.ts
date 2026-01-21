import {ref} from "vue";
import {useApi} from "./useApi";
import {useAuthStore} from "../stores/authStore";
import {usePopup} from 'vue-tg/latest'
import type {Auth} from "../types/Auth";
import type {User} from "../types/User";
import type {AxiosError} from "axios";
import type {ApiAuthResponse} from "../types/ApiAuthResponse.ts";
import type {ApiErrorResponse} from "../types/ApiErrorResponse.ts";

class ApiErrorBody {
}

const useAuth = (): Auth => {
    const user = ref<User | null>(null)
    const api = useApi()
    const authStore = useAuthStore()
    const popup = usePopup()

    const login = async () => {
        try {
            const response = await api.post('/auth/login', '');

            if (response.status === 200) {
                const data = response.data as ApiAuthResponse | ApiErrorResponse

                if (data.success) {
                    user.value = data.user as User
                    authStore.setIsAuthenticated(true)
                    authStore.setUser(user.value)
                } else {
                    authStore.setIsAuthenticated(false)
                    popup.showAlert(data.message || 'Ошибка при входе')
                }
            } else {
                popup.showAlert(`Ошибка при входе. Статус ответа:  ${response.status}`)
                authStore.setIsAuthenticated(false)
            }
        } catch (error) {
            const errorMessage = error as AxiosError<ApiErrorBody>
            popup.showAlert(`Ошибка при входе. Сообщение: ${errorMessage.message}`)
            authStore.setIsAuthenticated(false)
        }
    }

    const logout = () => {
        authStore.setIsAuthenticated(false)
    }

    return {
        login,
        logout,
        user
    }
}

export default useAuth;