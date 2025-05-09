package com.taron.backend.service;

import com.taron.backend.model.Location;
import com.taron.backend.repository.LocationRepository;

public class LocationService {

    private LocationRepository locationRepository;

    public LocationService(LocationRepository locationRepository) {
        this.locationRepository = locationRepository;
    }

    public void save(Location location) throws Exception {
        validate(location.id());
        validate(location.name());
        locationRepository.save(location);
    }

    private void validate(String vlaue) throws IllegalArgumentException {
        if (vlaue == null) {
            throw new IllegalArgumentException("value is null");
        }
        if (vlaue.length() == 0) {
            throw new IllegalArgumentException("value length is 0");
        }
    }
}
