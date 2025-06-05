package com.taron.backend.model;

import org.springframework.http.HttpStatus;

public record ApiError(HttpStatus httpStatus, String message) {
}
