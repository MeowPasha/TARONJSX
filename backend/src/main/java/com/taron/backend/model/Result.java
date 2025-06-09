package com.taron.backend.model;

import java.util.Optional;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;

public class Result<T> {
    private T data;
    private ErrorDetails error;
    private boolean sucess;

    private Result(T data, ErrorDetails error, boolean sucess) {
        this.data = data;
        this.error = error;
        this.sucess = sucess;
    }

    public static <T> Result<T> ok(T data) {
        return new Result<T>(data, null, true);
    }

    public static <T> Result<T> error(int code, String message) {
        return new Result<T>(null, new ErrorDetails(code, message), false);
    }

    public static <T> Result<T> fromOptional(Optional<T> optional) {
        if (optional.isEmpty()) {
            HttpStatus httpStatus = HttpStatus.NOT_FOUND;
            return Result.error(httpStatus.value(), httpStatus.getReasonPhrase());
        }
        return Result.ok(optional.get());
    }

    public T getData() {
        return data;
    }

    public ErrorDetails getError() {
        return error;
    }

    public boolean isSucess() {
        return sucess;
    }

    @Override
    public String toString() {
        return "Result [data=" + data + ", error=" + error + ", sucess=" + sucess + "]";
    }

}
