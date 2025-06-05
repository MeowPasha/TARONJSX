package com.taron.backend.repository;

import org.springframework.data.mongodb.repository.MongoRepository;

import com.taron.backend.model.UserAuthenticationRecord;

public interface AuthenticationRepository extends MongoRepository<UserAuthenticationRecord, String> {
}
