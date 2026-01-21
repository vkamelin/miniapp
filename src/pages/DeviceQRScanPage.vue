<template>
  <div class="flex flex-col" style="height: 100%">
    <div class="flex flex-1 justify-center items-center"><UILoader /></div>
    <div>
      <UIButton class="btn-block btn-lg" @click="router.push({path: '/device/scan'})">Выбрать из списка</UIButton>
    </div>
  </div>
</template>

<script setup lang="ts">
import {useQrScanner} from "vue-tg"
import UILoader from "../components/UI/UILoader.vue";
import {useApi} from "../composables/useApi.ts";
import {useShiftStore} from "../stores/shiftStore.ts";
import {useRouter} from "vue-router";
import type {ApiDeviceResponse} from "../types/ApiDeviceResponse.ts";
import type {ApiErrorResponse} from "../types/ApiErrorResponse.ts";
import UIButton from "../components/UI/UIButton.vue";

const qrScanner = useQrScanner();
const api = useApi();
const shiftStore = useShiftStore();
const router = useRouter();

try {
  qrScanner.show?.({
    text: 'Отсканируйте QR-код устройства',
  }, (text: string) => {
    qrScanner.close?.()
    text.trim();
    const path: string = `/devices/qr/${text}`

    api.post(path, {text}).then((response) => {
      const data = response.data as ApiDeviceResponse | ApiErrorResponse;

      if (data.success) {
        // Сохраняем информацию об устройстве в состоянии смены
        shiftStore.setDevice(data.device.id, data.device.name);
        // Редирект на начало смены
        router.push({ path: '/shift/start' });
      } else {
        // Редирект на ручной выбор устройства
        router.push({ path: '/device/select' });
      }
    })
  })

  qrScanner.onClose?.(() => {
    // Редирект на ручной выбор устройства
    router.push({ path: '/device/select' });
  })
} catch (error) {
  router.push({ path: '/device/select' });
}

</script>

<style scoped>

</style>