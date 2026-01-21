<template>
  <div v-if="role === 'defectoscopist' || role === 'senior_defectoscopist'">
    <ShiftStartDefectoscopistPage />
  </div>

  <div v-if="role === 'laboratory_assistant'">
    <ShiftStartLaboratoryPage />
  </div>
</template>

<script setup lang="ts">
import {useAuthStore} from '../stores/authStore.ts';
import {useShiftStore} from '../stores/shiftStore.ts';
import ShiftStartDefectoscopistPage from "./ShiftStartDefectoscopistPage.vue";
import ShiftStartLaboratoryPage from "./ShiftStartLaboratoryPage.vue";
import {defineComponent} from "vue";

const auth = useAuthStore();
const shift = useShiftStore();

const role = auth.user?.roles[0];

defineComponent({
  name: 'ShiftStartPage',
  components: {
    ShiftStartDefectoscopistPage,
    ShiftStartLaboratoryPage
  },
  setup() {
    return {
      role
    }
  }
})
</script>

<style scoped>

</style>