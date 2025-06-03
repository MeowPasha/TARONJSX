package com.taron.backend.controller;

import org.springframework.web.bind.annotation.RestController;

import com.taron.backend.authentication.UserAuthenticater;
import com.taron.backend.model.User;

import java.util.Optional;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;

@RestController()
public class AuthenticationController {
    private UserAuthenticater userAuthenticater;

    public AuthenticationController(UserAuthenticater userAuthenticater) {
        this.userAuthenticater = userAuthenticater;
    }

    @GetMapping("auth/login")
    public ResponseEntity<Optional<User>> trylogin() {
        return new ResponseEntity<Optional<User>>(Optional.of(User.getExampleAdmina()), HttpStatus.OK);
    }
}
