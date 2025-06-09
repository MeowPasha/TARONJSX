package com.taron.backend.controller;

import org.springframework.web.bind.annotation.RestController;

import com.taron.backend.model.User;
import com.taron.backend.repository.UserDBRecordRepository;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

@RestController()
public class UserController {
    private Logger logger = LoggerFactory.getLogger(UserController.class);

    private UserDBRecordRepository userDBRecordRepository;

    public UserController(UserDBRecordRepository userDBRecordRepository) {
        this.userDBRecordRepository = userDBRecordRepository;
    }

    @GetMapping("api/user/{id}")
    public ResponseEntity<?> getUserById(@PathVariable String id) {
        var optionalUserDBRecord = this.userDBRecordRepository.findById(id);
        User user;
        if (optionalUserDBRecord.isEmpty()) {
            return ResponseEntity.notFound().build();
        } else {
            user = optionalUserDBRecord.get().getUser();
        }
        return ResponseEntity.ok(user);
    }
}
