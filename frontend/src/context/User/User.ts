export interface User {
    id: string,
    name: string,
    role: Role,
}

export type Role = 'ADMIN' | 'NORMAL';