package com.taron.backend.controller;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ControllerAdvice;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.servlet.mvc.method.annotation.ResponseEntityExceptionHandler;

import com.taron.backend.model.ErrorDetails;

@ControllerAdvice
public class ExcaptionHandler extends ResponseEntityExceptionHandler {

    private Logger logger = LoggerFactory.getLogger(ExcaptionHandler.class);

    @ExceptionHandler(Exception.class)
    ResponseEntity<?> handleConflict(Exception ex) {
        logger.debug(ex.getMessage());
        return ResponseEntity.status(400).body(new ErrorDetails(400, ex.getMessage()));
    }
}
