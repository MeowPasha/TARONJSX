package com.taron.backend.controller;

import org.springframework.web.bind.annotation.RestController;

import com.taron.backend.model.Location;
import com.taron.backend.repository.LocationRepository;

import java.util.List;
import java.util.Optional;

import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;

@RestController()
public class LocationController {

    private LocationRepository locationRepository;

    public LocationController(LocationRepository locationRepository) {
        this.locationRepository = locationRepository;
    }

    @GetMapping("/api/location/all")
    public List<Location> getLocationAll() {
        return this.locationRepository.findAll();
    }

    @GetMapping("/api/location")
    public Optional<Location> getLocationById(@RequestParam String id) {
        var optLocation = this.locationRepository.findById(id);
        return optLocation;
    }

    @PostMapping("/api/location")
    public Optional<Location> postLocationById(@RequestParam String id, @RequestBody Location location) {

        return Optional.empty();
    }

    @PatchMapping("/api/location")
    public Optional<Location> patchLocationById(@RequestParam String id) {
        return Optional.empty();
    }

    @DeleteMapping("/api/location")
    public Optional<Location> deleteLocationById(@RequestParam String id) {
        return Optional.empty();
    }
}
