import {createApp} from 'vue'
import {createPinia} from 'pinia'
import './style.css'
import App from './App.vue'
import router from './router'
import UIComponents from './components/UI'

const app = createApp(App)

UIComponents.forEach((component) => {
    if (typeof component.name === 'string') {
        app.component(component.name, component)
    }
})

const pinia = createPinia()
app.use(pinia).use(router).mount('#app')
