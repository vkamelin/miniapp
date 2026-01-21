<template>
  <div v-if="activeShift">
    <div class="welcome">
      <h5>Привет, {{ user.first_name }}</h5>
      <p>Готов начать рабочую смену?</p>
    </div>

    <p class="mb-0">Роль в компании: ***</p>
    <p>Спасибо, что пришел вовремя.</p>
    <p>Начни смену - и хорошего тебе рабочего дня.</p>

    <div class="start-shift">
      <p>{{ startShiftText }}</p>
      <p>Нажми кнопку ниже как будешь готов.</p>
    </div>

    <UIButton class="btn-block btn-lg" @click="router.push({path: '/device/scan'})">Начать смену</UIButton>
  </div>
  <div v-else>
    <div class="info-block info-block-secondary">
      <p>Активная смена не найдена</p>
      <UIButton class="btn-block">Начать смену</UIButton>
    </div>
    <div class="info-block info-block-primary">
      <p class="font-bold">2026-01-17</p>
      <p>План: 85/33</p>
      <p>Факт: 86/20</p>
      <p>Длительность смены: 08:03:24</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import UIButton from "../components/UI/UIButton.vue";
import {useAuthStore} from "../stores/authStore";
import {computed} from "vue";
import {useRouter} from "vue-router";
import type {User} from "../types/User.ts";

const router = useRouter();
const authStore = useAuthStore(); console.log(authStore.user);
const user = computed(() => authStore.getUser as User);

const role: string = "defectoscopist";
const activeShift: boolean = true;

let startShiftText: string = "Начать смену";

switch (role) {
  case 'defectoscopist':
  case 'senior_defectoscopist':
    startShiftText = 'Чтобы начать смену, отсканируй QR-код своего дефектоскопа.';
    break;
  case 'laboratory_assistant':
    startShiftText = 'Чтобы начать смену, отсканируй QR-код твоей проявочной машинки.';
    break;
  default:
    startShiftText = 'Чтобы начать смену, отсканируй QR-код устройства.';
}

</script>

<style scoped>
@reference "tailwindcss";

.welcome {
  @apply text-center my-4;
}

.welcome h5 {
  @apply text-2xl font-bold;
}

.start-shift {
  @apply border-2 p-4 rounded-lg my-4;
  border-color: var(--color-primary);
}
</style>