import type {Assignment} from "./Assignment";

export type User = {
    id: number;
    telegram_user_id: bigint;
    username?: string;
    first_name?: string;
    last_name?: string;
    roles: string[];
    currentAssignment: Assignment;
}