import type {FunctionalComponent} from "vue";

export type Tab = {
    path: string;
    meta: {
        title: string;
        icon: FunctionalComponent;
    };
}