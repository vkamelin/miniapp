<template>
  <button>
    <slot />
  </button>
</template>

<script setup lang="ts">
const name: string = 'UIButton'

defineOptions({
  name: name
})

defineProps({

});
</script>

<style scoped>

</style>