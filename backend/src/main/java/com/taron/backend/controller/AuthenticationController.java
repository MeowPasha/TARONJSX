package com.taron.backend.controller;

import org.springframework.web.bind.annotation.RestController;

import com.taron.backend.authentication.UserAuthenticater;
import com.taron.backend.model.User;

import java.util.Optional;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.HttpStatus;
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
    public ResponseEntity<Optional<User>> tryLogin(@RequestParam String username, @RequestParam String password) {
        var optionalUser = this.userAuthenticater.tryLogin(username, password);
        var status = optionalUser.isPresent() ? HttpStatus.OK : HttpStatus.UNAUTHORIZED;
        return new ResponseEntity<Optional<User>>(optionalUser, status);
    }

    @PostMapping("auth/register")
    public ResponseEntity<Optional<User>> tryRegister(@RequestParam String username, @RequestParam String password) {
        var optionalUser = this.userAuthenticater.tryRegister(username, password);
        var status = optionalUser.isPresent() ? HttpStatus.OK : HttpStatus.BAD_REQUEST;
        return new ResponseEntity<Optional<User>>(optionalUser, status);
    }
}
