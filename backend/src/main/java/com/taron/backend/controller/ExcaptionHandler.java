package com.taron.backend.controller;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@ControllerAdvice
public class ExcaptionHandler {

    @ExceptionHandler(Exception.class)
    public ResponseEntity<String> handleGeneralException(Exception ex) {
        return new ResponseEntity<>(
                HttpStatus.BAD_REQUEST.toString() + System.lineSeparator() + ex.getMessage(),
                HttpStatus.BAD_REQUEST);
    }
}
