import type { Role } from "./Role.type";

export interface User {
    id: string,
    name: string,
    role: Role
}

export const unknownUser: User = { id: "0", name: "", role: "NORMAL" };