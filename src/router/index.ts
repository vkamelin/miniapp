import {createRouter, createWebHistory} from 'vue-router'
import {IconHome, IconClipboardText, IconHelp} from '@tabler/icons-vue';
import useAuth from '../composables/useAuth'
import { useAuthStore } from "../stores/authStore";
import DashboardPage from '../pages/DashboardPage.vue'
import ReportsPage from "../pages/ReportsPage.vue";
import HelpPage from "../pages/HelpPage.vue";
import ForbiddenPage from "../pages/ForbiddenPage.vue";
import ShiftStartPage from "../pages/ShiftStartPage.vue";
import ShiftEndPage from "../pages/ShiftEndPage.vue";
import DeviceSelectPage from "../pages/DeviceSelectPage.vue";
import DeviceQRScanPage from "../pages/DeviceQRScanPage.vue";

const router = createRouter({
    history: createWebHistory(import.meta.env.VITE_BASE_URL),
    routes: [
        {
            path: '/',
            name: 'dashboard',
            component: DashboardPage,
            meta: {
                title: 'Главная',
                icon: IconHome
            }
        },
        {
            path: '/reports',
            name: 'reports',
            component: ReportsPage,
            meta: {
                title: 'Отчеты',
                icon: IconClipboardText
            }
        },
        {
            path: '/help',
            name: 'help',
            component: HelpPage,
            meta: {
                title: 'Справка',
                icon: IconHelp
            }
        },

        // Shift Pages
        {
            path: '/shift/start',
            name: 'shift-start',
            component: ShiftStartPage,
        },
        {
            path: '/shift/end',
            name: 'shift-end',
            component: ShiftEndPage,
        },
        {
            path: '/shift/report',
            name: 'shift-report',
            component: ShiftEndPage,
        },
        {
            path: '/device/scan',
            name: 'device-scan',
            component: DeviceQRScanPage,
        },
        {
            path: '/device/select',
            name: 'device-select',
            component: DeviceSelectPage,
        },

        // Forbidden page
        {
            path: '/forbidden',
            name: 'forbidden',
            component: ForbiddenPage,
            meta: {
                title: 'Доступ запрещен',
                icon: IconHelp
            }
        }
    ]
})

router.beforeEach(async (to, _from, next) => {
    const { login } = useAuth()
    const authStore = useAuthStore()

    if (to.path !== '/forbidden') {
        if (!authStore.isAuthenticated) {
            await login()

            if (!authStore.isAuthenticated) {
                // return next('/forbidden')
            }
        }
    }

    next()
})

export default router