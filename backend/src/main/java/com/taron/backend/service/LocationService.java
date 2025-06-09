package com.taron.backend.service;

import org.springframework.stereotype.Service;

import com.taron.backend.model.Location;
import com.taron.backend.model.Result;
import com.taron.backend.repository.LocationRepository;

@Service
public class LocationService {

    private LocationRepository locationRepository;

    public LocationService(LocationRepository locationRepository) {
        this.locationRepository = locationRepository;
    }

    public Result<Boolean> save(Location location) {
        if (location == null) {
            return Result.error(400, "location can not be null");
        }
        if (location.id() == null) {
            return Result.error(400, "location id can not be null");
        }
        if (location.id().length() == 0) {
            return Result.error(400, "location id can not be size 0");
        }
        if (locationRepository.existsById(location.id())) {
            return Result.error(400, "location id allready exists");
        }
        if (location.name() == null) {
            return Result.error(400, "location name can not be null");
        }
        if (location.name().length() == 0) {
            return Result.error(400, "location name can not be size 0");
        }
        locationRepository.save(location);
        return Result.ok(true);
    }

    public Result<Boolean> patch(Location location) {
        if (location == null) {
            return Result.error(400, "location can not be null");
        }
        if (location.id() == null) {
            return Result.error(400, "location id can not be null");
        }
        if (location.id().length() == 0) {
            return Result.error(400, "location id can not be size 0");
        }
        if (!locationRepository.existsById(location.id())) {
            return Result.error(400, "location does not exists");
        }
        if (location.name() == null) {
            return Result.error(400, "location name can not be null");
        }
        if (location.name().length() == 0) {
            return Result.error(400, "location name can not be size 0");
        }
        locationRepository.save(location);
        return Result.ok(true);
    }

    public Result<Boolean> deleteById(String id) {
        if (id == null) {
            return Result.error(400, "id can not be null");
        }
        if (id.length() == 0) {
            return Result.error(400, "id can not be size 0");
        }
        if (!locationRepository.existsById(id)) {
            return Result.error(400, "id does not exists");
        }
        locationRepository.deleteById(id);
        return Result.ok(true);
    }
}
