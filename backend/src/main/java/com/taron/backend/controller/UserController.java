package com.taron.backend.controller;

import org.springframework.web.bind.annotation.RestController;

import com.taron.backend.service.ResponseService;
import com.taron.backend.service.UserService;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

@RestController()
public class UserController {
    private Logger logger = LoggerFactory.getLogger(UserController.class);

    private UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    @GetMapping("api/user/{id}")
    public ResponseEntity<?> getUserById(@PathVariable String id) {
        var optionalUser = this.userService.getUserById(id);
        logger.info("GET api/user/{" + id + "} " + optionalUser);
        return ResponseService.create(optionalUser);
    }
}
