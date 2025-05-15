package com.taron.backend.repository;

import java.util.Optional;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.lang.NonNull;

import com.taron.backend.model.Location;

public interface LocationRepository extends MongoRepository<Location, String> {
    @NonNull
    Optional<Location> findById(@NonNull String id);
}