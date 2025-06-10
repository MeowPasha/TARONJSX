import type { Role } from "./Role.type";

export interface User {
    id: string,
    name: string,
    role: Role
}