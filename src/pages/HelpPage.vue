<template>
  <div>
    <div class="search-block">
      <input type="text" placeholder="Поиск" />
      <button>
        <IconSearch />
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import {IconSearch} from '@tabler/icons-vue';
</script>

<style scoped>
@reference "tailwindcss";

.search-block {
  @apply flex items-center rounded-tl-lg;
}

.search-block input {
  @apply rounded-tr-none rounded-br-none py-2 px-4 flex-1;
}

.search-block input:focus {
  @apply outline-none;
}

.search-block button {
  @apply rounded-tl-none rounded-bl-none px-3;
}
</style>