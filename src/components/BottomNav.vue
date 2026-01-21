<template>
  <nav>
    <UIBottomTabButton
        v-for="route in tabs"
        :key="route.path"
        :icon="route.meta.icon"
        :title="route.meta.title"
        :path="route.path"
    />
  </nav>
</template>

<script setup lang="ts">
import UIBottomTabButton from "./UI/UIBottomTabButton.vue";
import {useRouter} from 'vue-router'
import {defineComponent} from "vue";

const router = useRouter();
const routes = router.getRoutes()

const tabs: any[] = []

routes.forEach(route => {
  if (route.meta.icon && route.meta.title) {
    tabs.push({
      path: route.path,
      meta: {
        icon: route.meta.icon,
        title: route.meta.title
      }
    })
  }
})

defineComponent({
  name: 'BottomNav',
})

</script>

<style scoped>
@reference "tailwindcss";

footer nav {
  @apply flex justify-center;
  width: 100%;
  border-top: 1px solid var(--color-light);
}

footer nav a {
  @apply flex flex-col items-center p-3;
  font-size: 0.75rem;
  text-transform: uppercase;
  flex: 1;
}

footer nav a.router-link-active {
  background-color: var(--color-primary);
}
</style>