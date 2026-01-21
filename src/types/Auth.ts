import type {Ref} from "vue";
import type {User} from "./User";

export interface Auth {
    login: () => Promise<void>;
    logout: () => void;
    user: Ref<User | null>;
}