<template>
  <div id="forbidden">
    <IconAlertTriangle/>
    <h1>Доступ запрещен</h1>
    <p>Только для авторизованных пользователей</p>
    <a href="tel:{{ phone }}" class="btn">
      <IconPhone/>
      ПОДДЕРЖКА
    </a>
  </div>
</template>

<script setup lang="ts">
import { IconAlertTriangle, IconPhone } from '@tabler/icons-vue';
import {defineComponent} from "vue";

defineComponent({
  name: 'Forbidden',
})
</script>

<style scoped>
@reference "tailwindcss";

#forbidden {
  @apply flex flex-col items-center justify-center;
  height: 100%;
}

#forbidden > svg {
  width: 200px;
  height: 200px;
  color: var(--color-primary);
}

h1 {
  @apply text-3xl text-center;
}

p {
  @apply text-sm font-light mt-2 text-center;
}

a {
  @apply mt-4 flex;
}

a svg {
  @apply mr-2;
}
</style>