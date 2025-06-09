package com.taron.backend.controller;

import org.springframework.web.bind.annotation.RestController;

import com.taron.backend.authentication.UserAuthenticater;
import com.taron.backend.service.ResponseService;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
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
        logger.info("GET auth/login " + result);
        return ResponseService.create(result);
    }

    @PostMapping("auth/register")
    public ResponseEntity<?> tryRegister(@RequestParam String username, @RequestParam String password) {
        var result = this.userAuthenticater.tryRegister(username, password);
        logger.info("GET auth/register " + result);
        return ResponseService.create(result);
    }
}
