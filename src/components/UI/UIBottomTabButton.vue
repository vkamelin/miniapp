<template>
  <router-link :to="path" v-if="path !== '/forbidden'">
    <component :is="icon" />
    <div class="title">{{ title }}</div>
  </router-link>
</template>

<script setup lang="ts">
const name: string = 'UIBottomTabButton'

defineOptions({
  name: name
})

defineProps({
  icon: {
    type: Function,
    required: true
  },
  title: {
    type: String,
    required: true
  },
  path: {
    type: String,
    required: true
  }
})
</script>

<style scoped>
footer nav a .title {
  margin-top: 0.25rem;
}
</style>