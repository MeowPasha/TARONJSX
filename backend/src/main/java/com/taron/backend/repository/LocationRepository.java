package com.taron.backend.repository;

import org.springframework.data.mongodb.repository.MongoRepository;

import com.taron.backend.model.Location;

public interface LocationRepository extends MongoRepository<Location, String> {
}