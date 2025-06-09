package com.taron.backend.controller;

import org.springframework.web.bind.annotation.RestController;

import com.taron.backend.authentication.UserAuthenticater;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.HttpStatus;
import org.springframework.http.HttpStatusCode;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestParam;

@RestController()
public class AuthenticationController {

    private Logger logger = LoggerFactory.getLogger(AuthenticationController.class);
    private UserAuthenticater userAuthenticater;

    public AuthenticationController(UserAuthenticater userAuthenticater) {
        this.userAuthenticater = userAuthenticater;
    }

    @GetMapping("auth/login")
    public ResponseEntity<?> tryLogin(@RequestParam String username, @RequestParam String password) {
        var result = this.userAuthenticater.tryLogin(username, password);
        if (result.isSucess()) {
            return new ResponseEntity<>(result, HttpStatus.OK);
        }
        return new ResponseEntity<>(result, HttpStatusCode.valueOf(result.getError().getStatus()));
    }

    @PostMapping("auth/register")
    public ResponseEntity<?> tryRegister(@RequestParam String username, @RequestParam String password) {
        var result = this.userAuthenticater.tryRegister(username, password);
        if (result.isSucess()) {
            return new ResponseEntity<>(result, HttpStatus.OK);
        }
        return new ResponseEntity<>(result, HttpStatusCode.valueOf(result.getError().getStatus()));
    }
}
