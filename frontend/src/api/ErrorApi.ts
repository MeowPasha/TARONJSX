export interface ApiResponse<T> {
    success: boolean;
    data?: T;
    error?: string;
}

export interface BackendErrorObject {
    code: number,
    message: string,
}