import { defineStore } from 'pinia'
import type {ShiftLaboratory} from "../types/ShiftLaboratory.ts";

class ShiftDefectoscopist {
}

export const useShiftStore = defineStore('shift', {
    state: () => ({
        device: {
            id: null as number | null,
            name: null as string | null,
        },
        shiftDefectoscopist: null as ShiftDefectoscopist | null,
        shiftLaboratory: null as ShiftLaboratory | null,
    }),

    actions: {
        setDevice(id: number, name: string) {
            this.device.id = id
            this.device.name = name
        },
    },
})
export default class shiftStore {
}