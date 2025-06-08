package com.taron.backend.repository;

import org.springframework.data.mongodb.repository.MongoRepository;

import com.taron.backend.model.UserDBRecord;

public interface UserDBRecordRepository extends MongoRepository<UserDBRecord, String> {
}
