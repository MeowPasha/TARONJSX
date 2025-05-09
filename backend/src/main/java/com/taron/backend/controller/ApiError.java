package com.taron.backend.controller;

import org.springframework.http.HttpStatus;

public record ApiError(HttpStatus httpStatus, String message) {
}
