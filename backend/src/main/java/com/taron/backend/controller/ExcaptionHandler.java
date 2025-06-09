package com.taron.backend.controller;

import org.springframework.http.HttpStatusCode;
import org.springframework.http.ProblemDetail;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@ControllerAdvice
public class ExcaptionHandler {

    @ExceptionHandler(Exception.class)
    public ResponseEntity<ProblemDetail> handleGeneralException(Exception ex) {
        return new ResponseEntity<>(ProblemDetail.forStatusAndDetail(HttpStatusCode.valueOf(400), ex.getMessage()),
                HttpStatusCode.valueOf(400));
    }
}
