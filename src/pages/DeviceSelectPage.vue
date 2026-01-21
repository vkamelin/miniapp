<template>
  <div>
    <h1>Выбор устройства из списка</h1>
  </div>
</template>

<script setup lang="ts">
import {useApi} from "../composables/useApi.ts";
import {useShiftStore} from "../stores/shiftStore.ts";

const api = useApi();
const shiftStore = useShiftStore();

api.get('/devices').then(response => {
  //
});
</script>

<style scoped>

</style>