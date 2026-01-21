import type {Device} from "./Device.ts";

export type ApiDeviceResponse = {
    success: boolean;
    device: Device;
}