package com.taron.backend.service;

import java.util.Optional;

import org.springframework.stereotype.Service;

import com.taron.backend.model.User;
import com.taron.backend.repository.UserDBRecordRepository;

@Service
public class UserService {

    UserDBRecordRepository userDBRecordRepository;

    public UserService(UserDBRecordRepository userDBRecordRepository) {
        this.userDBRecordRepository = userDBRecordRepository;
    }

    public Optional<User> getUserById(String id) {
        var optionalUserDBRecord = this.userDBRecordRepository.findById(id);
        if (optionalUserDBRecord.isPresent()) {
            return Optional.of(optionalUserDBRecord.get().getUser());
        }
        return Optional.empty();
    }
}
