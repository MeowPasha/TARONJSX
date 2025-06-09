package com.taron.backend.model;

import org.springframework.http.HttpStatusCode;
import org.springframework.http.ProblemDetail;

public class Result<T> {
    private T data;
    private ProblemDetail error;
    private boolean sucess;

    private Result(T data, ProblemDetail error, boolean sucess) {
        this.data = data;
        this.error = error;
        this.sucess = sucess;
    }

    public static <T> Result<T> ok(T data) {
        return new Result<T>(data, null, true);
    }

    public static <T> Result<T> error(int code, String message) {
        return new Result<T>(null, ProblemDetail.forStatusAndDetail(HttpStatusCode.valueOf(code), message), false);
    }

    public T getData() {
        return data;
    }

    public ProblemDetail getError() {
        return error;
    }

    public boolean isSucess() {
        return sucess;
    }

}
