package com.taron.backend.service;

import java.util.Optional;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;

import com.taron.backend.model.Result;

public class ResponseService {
    public static <T> ResponseEntity<?> create(Result<T> result) {
        if (result.isSucess()) {
            return new ResponseEntity<>(result.getData(), HttpStatus.OK);
        }
        return new ResponseEntity<>(result.getError(), HttpStatus.valueOf(result.getError().code()));
    }

    public static <T> ResponseEntity<?> create(Optional<T> optional) {
        if (optional.isPresent()) {
            return new ResponseEntity<T>(optional.get(), HttpStatus.OK);
        }
        return new ResponseEntity<>(HttpStatus.NOT_FOUND);
    }
}
