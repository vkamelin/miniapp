import type {User} from "./User.ts";

export type ApiAuthResponse = {
    success: true;
    user: User;
}