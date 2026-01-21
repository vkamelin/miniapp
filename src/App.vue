<template>
  <ExpandedViewport/>
  <header v-if="isAuthenticated === true">
    <div id="app-name">
      <IconAdjustmentsSearch/>
      {{ appName }}
    </div>
    <div id="page-title">{{ title }}</div>
  </header>
  <main>
    <router-view></router-view>
  </main>
  <footer v-if="isAuthenticated === true">
    <BottomNav/>
  </footer>
</template>

<script setup lang="ts">
import {computed, defineComponent} from "vue";
import {useAuthStore} from "./stores/authStore";
import BottomNav from "./components/BottomNav.vue";
import {IconAdjustmentsSearch} from '@tabler/icons-vue';
import {useRoute} from "vue-router";
import {ExpandedViewport} from "vue-tg";

const appName: string = import.meta.env.VITE_APP_NAME

const route = useRoute();
const title = computed(() => route.meta.title || '');
const authStore = useAuthStore();
const isAuthenticated = computed(() => authStore.isAuthenticated);

defineComponent({
  name: 'App',
})
</script>

<style scoped>

</style>
